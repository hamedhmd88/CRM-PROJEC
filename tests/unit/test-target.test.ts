import { describe, expect, it } from "vitest";
import { validateTestTarget } from "../../scripts/test-target.mjs";
const dev = "postgresql://test@127.0.0.1:5432/crm_dev?schema=public";
const test = "postgresql://test@127.0.0.1:5432/crm_test?schema=public";
describe("test database isolation", () => {
  it("accepts distinct approved local databases", () => {
    expect(validateTestTarget({ DATABASE_URL: dev, TEST_DATABASE_URL: test }).pathname).toBe("/crm_test");
  });
  it.each([
    { DATABASE_URL: dev, TEST_DATABASE_URL: dev },
    { DATABASE_URL: test, TEST_DATABASE_URL: test.replace("127.0.0.1", "localhost") },
    { DATABASE_URL: dev, TEST_DATABASE_URL: test.replace("127.0.0.1", "example.com") },
    { DATABASE_URL: dev, TEST_DATABASE_URL: test + "&host=example.com" },
    { DATABASE_URL: dev, TEST_DATABASE_URL: test, NODE_ENV: "production" },
    { DATABASE_URL: "", TEST_DATABASE_URL: test },
  ])("rejects unsafe targets", env => {
    expect(() => validateTestTarget(env)).toThrow();
  });
});
