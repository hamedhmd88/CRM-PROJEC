import { randomUUID } from "node:crypto";
import { hashPassword } from "better-auth/crypto";
import { passwordAllowed } from "../auth/password-policy.mjs";
import { hasRecoveryAuthority } from "../recovery-policy.mjs";
import { permissionCatalog } from "./catalog.mjs";
import { approvalMatches, bootstrapProfile, validateProfile } from "./bootstrap-profile.mjs";

export function validBootstrapEmail(email) {
  return typeof email === "string" && email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && email === email.trim().toLowerCase();
}
export async function inspectBootstrap(db, email) {
  if (!validBootstrapEmail(email)) throw Error("INVALID_EMAIL");
  validateProfile();
  const [role, permissions, existing, auditCount] = await Promise.all([
    db.role.findUnique({ where: { organizationId_key: { organizationId: "primary", key: "super_admin" } },
      include: { grants: true, delegations: true, users: true } }),
    db.permission.findMany({ select: { key: true } }),
    db.user.findUnique({ where: { email }, select: { id: true } }),
    db.auditEvent.count({ where: { action: "bootstrap" } }),
  ]);
  if (!role?.protected) throw Error("PROTECTED_ROLE_MISSING");
  if (role.grants.length || role.delegations.length || role.users.length || auditCount) throw Error("BOOTSTRAP_ALREADY_USED");
  if (existing) throw Error("IDENTITY_EXISTS_REVIEW_REQUIRED");
  const keys = new Set(permissions.map(p => p.key));
  if (permissionCatalog.some(p => !keys.has(p.key))) throw Error("PERMISSION_SYNC_REQUIRED");
  if (keys.size !== permissionCatalog.length) throw Error("UNKNOWN_DATABASE_PERMISSIONS_REVIEW_REQUIRED");
  const users = await db.crmUser.findMany({ where: { organizationId: "primary", status: "ACTIVE",
    authUser: { accounts: { some: { providerId: "credential", password: { not: null } } } } },
    include: { roles: { include: { role: { include: { grants: true, delegations: true } } } } } });
  if (users.some(u => {
    const roles = u.roles.map(r => r.role).filter(r => r.organizationId === "primary");
    return hasRecoveryAuthority(roles.flatMap(r => r.grants), roles.flatMap(r => r.delegations));
  })) throw Error("RECOVERY_AUTHORITY_EXISTS");
  return role.id;
}
export async function provisionBootstrap(db, { email, password, target, approval }, options = {}) {
  if (!approvalMatches(approval, target, email)) throw Error("PROFILE_APPROVAL_REQUIRED");
  if (!password || !passwordAllowed(password, email)) throw Error("PASSWORD_POLICY");
  await inspectBootstrap(db, email);
  // Use the provider's hash format while inserting identity and CRM records in one transaction.
  const hash = await hashPassword(password);
  return db.$transaction(async tx => {
    await tx.$queryRaw`SELECT id FROM "Organization" WHERE id = 'primary' FOR UPDATE`;
    const roleId = await inspectBootstrap(tx, email);
    const authId = randomUUID();
    await tx.user.create({ data: { id: authId, email, name: "Initial administrator", emailVerified: false } });
    await tx.account.create({ data: { id: randomUUID(), accountId: authId, providerId: "credential", userId: authId, password: hash } });
    if (options.afterIdentity) await options.afterIdentity();
    const user = await tx.crmUser.create({ data: { authUserId: authId, organizationId: "primary", status: "ACTIVE" } });
    await tx.roleGrant.createMany({ data: bootstrapProfile.grants.map(g => ({ roleId, ...g })) });
    await tx.delegationGrant.createMany({ data: bootstrapProfile.delegations.map(g => ({ roleId, ...g })) });
    await tx.userRole.create({ data: { userId: user.id, roleId } });
    await tx.auditEvent.create({ data: { actorId: user.id, action: "bootstrap", resource: "users", resourceId: user.id,
      outcome: "success", requestId: "local-bootstrap", metadata: { profile: approval.profile, digest: approval.digest,
        approvedAt: approval.approvedAt, grants: bootstrapProfile.grants.map(g => g.permissionKey),
        delegations: bootstrapProfile.delegations.map(g => g.permissionKey) } } });
    return { id: user.id };
  }, { timeout: 30000 });
}
