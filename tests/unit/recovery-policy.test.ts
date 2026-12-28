import { describe, expect, it } from "vitest";
import { hasRecoveryAuthority, recoveryPermissions } from "../../src/server/recovery-policy.mjs";
describe("effective recovery authority", () => {
  const grants = recoveryPermissions.map(permissionKey => ({ permissionKey, scope: "ORGANIZATION" }));
  it("requires current organization grants and explicit delegation", () => {
    expect(hasRecoveryAuthority(grants, grants)).toBe(true);
    expect(hasRecoveryAuthority(grants.slice(1), grants)).toBe(false);
    expect(hasRecoveryAuthority(grants, grants.slice(1))).toBe(false);
    expect(hasRecoveryAuthority(grants.map(g => ({ ...g, scope: "TEAM" })), grants)).toBe(false);
  });
});
