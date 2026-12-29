import "dotenv/config";
import { randomBytes } from "node:crypto";
import { spawnSync } from "node:child_process";
import { resolve } from "node:path";
import { validateTestTarget } from "./test-target.mjs";

// Validate the original development and test targets before starting a production test server.
validateTestTarget(process.env);
const env = {
  ...process.env,
  CRM_FRONTEND_AUTH_TEST: "1",
  CRM_FRONTEND_TEST_SECRET: randomBytes(48).toString("base64url"),
};
const config = process.argv.includes("--contacts")
  ? "playwright.contacts.config.ts"
  : "playwright.auth.config.ts";
const result = spawnSync(
  process.execPath,
  [resolve("node_modules/@playwright/test/cli.js"), "test", "--config", config],
  { env, stdio: "inherit" },
);
if (result.error) throw result.error;
process.exit(result.status ?? 1);
