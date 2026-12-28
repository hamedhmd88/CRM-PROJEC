import { describe, expect, it } from "vitest";
import { permissionCatalog, permissionEligible, roleAssignmentEligible, validateCatalog } from "../../src/server/permissions/catalog.mjs";
import { approvalMatches, bootstrapProfile, makeApproval, profileDigest, validateProfile } from "../../src/server/permissions/bootstrap-profile.mjs";
import { validBootstrapEmail } from "../../src/server/permissions/bootstrap-service.mjs";
import { passwordAllowed } from "../../src/server/auth/password-policy.mjs";

describe("permission governance", () => {
  it("preserves unique identities and rejects invalid metadata", () => {
    expect(permissionCatalog).toHaveLength(188);
    expect(validateCatalog(permissionCatalog)).toBe(true);
    expect(() => validateCatalog([...permissionCatalog, permissionCatalog[0]])).toThrow();
    expect(() => validateCatalog([{ ...permissionCatalog[0], scopes: ["ALL"] }])).toThrow();
    expect(() => validateCatalog([{ ...permissionCatalog[0], roleAssignable: true }])).toThrow();
  });
  it("separates implemented, proposed, blocked and non-role permissions", () => {
    expect(permissionEligible("contacts.view", "ORGANIZATION")).toBe(true);
    expect(permissionEligible("contacts.create", "OWN")).toBe(false);
    expect(permissionEligible("contacts.delete", "ORGANIZATION")).toBe(false);
    expect(permissionEligible("contacts.manage_tags", "TEAM")).toBe(false);
    expect(permissionEligible("auth.login", "ORGANIZATION")).toBe(false);
    expect(permissionEligible("unknown.permission", "ORGANIZATION")).toBe(false);
    expect(roleAssignmentEligible("contacts.view", "ORGANIZATION")).toBe(false);
  });
  it("binds explicit approval to the exact profile, target and email", () => {
    expect(validateProfile()).toBe(true);
    expect(bootstrapProfile.delegations).toHaveLength(5);
    expect(profileDigest()).toMatch(/^[a-f0-9]{64}$/);
    const approval = makeApproval("local-test", "admin@crm.local");
    expect(approvalMatches(approval, "local-test", "admin@crm.local")).toBe(true);
    expect(approvalMatches(approval, "another", "admin@crm.local")).toBe(false);
    expect(approvalMatches({ ...approval, digest: "wrong" }, "local-test", "admin@crm.local")).toBe(false);
    expect(() => validateProfile({ ...bootstrapProfile, delegations: [] })).toThrow();
    expect(() => validateProfile({ ...bootstrapProfile, grants: [...bootstrapProfile.grants, { permissionKey: "contacts.delete", scope: "ORGANIZATION" }] })).toThrow();
  });
  it("validates email and password without accepting weak credentials", () => {
    expect(validBootstrapEmail("admin@crm.local")).toBe(true);
    expect(validBootstrapEmail("invalid")).toBe(false);
    expect(passwordAllowed("short", "admin@crm.local")).toBe(false);
    expect(passwordAllowed("password123456789", "admin@crm.local")).toBe(false);
  });
});
