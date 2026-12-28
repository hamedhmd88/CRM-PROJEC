import "dotenv/config";
if (process.env.CRM_INTEGRATION === "1") {
  const value = process.env.TEST_DATABASE_URL;
  if (!value) throw Error("TEST_DATABASE_URL is required");
  const url = new URL(value);
  if (!["localhost", "127.0.0.1", "[::1]"].includes(url.hostname) || !/^crm_(test|phase15_test)$/.test(url.pathname.slice(1))) {
    throw Error("Integration tests require an isolated local test database");
  }
  process.env.DATABASE_URL = value;
}
