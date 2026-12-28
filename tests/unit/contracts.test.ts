import { describe, it, expect } from "vitest";
import { roleAssignmentInput, pageQuery } from "../../src/shared/contracts/base";
import { checkPassword } from "../../src/server/auth/password";
import { problem, AppError } from "../../src/server/errors";
describe("contracts and security", () => {
  it("bounds and validates inputs", () => {
    expect(pageQuery.parse({}).limit).toBe(25);
    expect(pageQuery.safeParse({ limit: 101 }).success).toBe(false);
    expect(roleAssignmentInput.safeParse({ expectedVersion: 0, roleIds: ["x"] }).success).toBe(false);
  });
  it("rejects short and blocked passwords", () => {
    expect(() => checkPassword("short")).toThrow();
    expect(() => checkPassword("passwordpassword")).toThrow();
    expect(() => checkPassword("a long unique phrase for testing")).not.toThrow();
  });
  it("returns safe problem details", async () => {
    const response = problem(new Error("secret"), "request");
    expect(response.status).toBe(500);
    expect(JSON.stringify(await response.json())).not.toContain("secret");
    expect(problem(new AppError("ACCESS_DENIED"), "request").status).toBe(403);
  });
});
