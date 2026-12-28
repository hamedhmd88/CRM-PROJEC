import { describe, it, expect } from "vitest";
import { canAccess, canDelegate, type Actor } from "../../src/server/authorization";
const actor: Actor = { id: "a", authUserId: "auth", organizationId: "primary", teamIds: ["t"], grants: [], delegations: [] };
describe("record authorization", () => {
  it("denies by default and across organizations", () => {
    expect(canAccess(actor, "x", { organizationId: "primary" })).toBe(false);
    expect(canAccess({ ...actor, grants: [{ permissionKey: "x", scope: "ORGANIZATION" }] }, "x", { organizationId: "other" })).toBe(false);
  });
  it("keeps ownership, assignment and teams independent", () => {
    for (const [scope, match] of [
      ["OWN", { ownerId: "a" }], ["ASSIGNED", { assignedUserIds: ["a"] }], ["TEAM", { teamId: "t" }],
    ] as const) {
      const current = { ...actor, grants: [{ permissionKey: "x", scope }] };
      expect(canAccess(current, "x", { organizationId: "primary", ...match })).toBe(true);
      expect(canAccess(current, "y", { organizationId: "primary", ...match })).toBe(false);
      expect(canAccess(current, "x", { organizationId: "primary" })).toBe(false);
    }
  });
  it("unions positive grants and requires exact delegation", () => {
    const current: Actor = { ...actor, grants: [{ permissionKey: "x", scope: "OWN" }, { permissionKey: "x", scope: "TEAM" }],
      delegations: [{ permissionKey: "x", scope: "OWN" }] };
    expect(canAccess(current, "x", { organizationId: "primary", teamId: "t" })).toBe(true);
    expect(canDelegate(current, [{ permissionKey: "x", scope: "TEAM" }])).toBe(false);
    expect(canDelegate(current, [{ permissionKey: "x", scope: "OWN" }])).toBe(true);
  });
});
