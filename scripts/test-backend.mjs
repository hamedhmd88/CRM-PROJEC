import "dotenv/config";
import { spawnSync } from "node:child_process";
import { resolve } from "node:path";
import pg from "pg";
const value = process.env.TEST_DATABASE_URL;
if (process.env.NODE_ENV === "production") throw Error("Test commands are disabled in production");
if (!value) throw Error("TEST_DATABASE_URL is required");
const url = new URL(value);
if (!["localhost", "127.0.0.1", "[::1]"].includes(url.hostname) || !/^crm_(test|phase15_test)$/.test(url.pathname.slice(1))) {
  throw Error("An isolated local test database is required");
}
const mode = process.argv[2];
if (!["migrate", "test"].includes(mode)) throw Error("Expected migrate or test");
if (mode === "migrate") {
  const name = url.pathname.slice(1);
  const adminUrl = new URL(value);
  adminUrl.pathname = "/postgres";
  const client = new pg.Client({ connectionString: adminUrl.toString() });
  await client.connect();
  try {
    const found = await client.query("SELECT 1 FROM pg_database WHERE datname = $1", [name]);
    if (!found.rowCount) await client.query('CREATE DATABASE "' + name + '"');
  } finally { await client.end(); }
}
const env = { ...process.env, DATABASE_URL: value, CRM_INTEGRATION: "1" };
const args = mode === "migrate"
  ? [resolve("node_modules/prisma/build/index.js"), "migrate", "deploy"]
  : [resolve("node_modules/vitest/vitest.mjs"), "run", "tests/integration"];
const result = spawnSync(process.execPath, args, { env, stdio: "inherit" });
if (result.error) throw result.error;
process.exit(result.status ?? 1);
