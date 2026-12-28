import { createHash } from "node:crypto";
import { permissionCatalog, permissionEligible } from "./catalog.mjs";
import { recoveryPermissions, hasRecoveryAuthority } from "../recovery-policy.mjs";

// This is a proposal for a local development administrator. Each grant requires
// explicit owner approval of the complete profile digest before provisioning.
const keys = [
  ...recoveryPermissions, "users.revoke_sessions",
  "contacts.view", "contacts.create", "contacts.update", "contacts.archive", "contacts.restore",
  "contacts.assign_owner", "contacts.assign", "contacts.associate_company", "contacts.manage_notes",
  "contacts.detect_duplicates", "contacts.bulk", "companies.view",
].sort();
const delegationKeys = [...recoveryPermissions, "contacts.assign_owner", "contacts.assign"].sort();
export const bootstrapProfile = {
  name: "local-contacts-review-v1",
  grants: keys.map(permissionKey => ({ permissionKey, scope: "ORGANIZATION" })),
  delegations: delegationKeys.map(permissionKey => ({ permissionKey, scope: "ORGANIZATION" })),
};
export function validateProfile(profile = bootstrapProfile) {
  const valid = (g, delegation) => permissionEligible(g.permissionKey, g.scope, delegation);
  const unique = list => new Set(list.map(g => g.permissionKey + ":" + g.scope)).size === list.length;
  if (!unique(profile.grants) || !unique(profile.delegations) ||
    !profile.grants.every(g => valid(g, false)) || !profile.delegations.every(g => valid(g, true) &&
      profile.grants.some(p => p.permissionKey === g.permissionKey && p.scope === g.scope)) ||
    !hasRecoveryAuthority(profile.grants, profile.delegations)) throw Error("Invalid bootstrap profile");
  return true;
}
export function profileDigest() {
  validateProfile();
  const keys = new Set(bootstrapProfile.grants.map(g => g.permissionKey));
  const policy = permissionCatalog.filter(p => keys.has(p.key)).map(({ id, key, scopes, roleAssignable,
    delegationEligible, approvalStatus, implementationStatus, restrictions }) =>
    ({ id, key, scopes, roleAssignable, delegationEligible, approvalStatus, implementationStatus, restrictions }));
  return createHash("sha256").update(JSON.stringify([bootstrapProfile, policy])).digest("hex");
}
export function makeApproval(target, email) {
  return { version: 1, profile: bootstrapProfile.name, digest: profileDigest(), target, email, approvedAt: new Date().toISOString() };
}
export function approvalMatches(approval, target, email) {
  return !!approval && approval.version === 1 && approval.profile === bootstrapProfile.name &&
    approval.digest === profileDigest() && approval.target === target && approval.email === email &&
    typeof approval.approvedAt === "string" && !Number.isNaN(Date.parse(approval.approvedAt));
}
