import { defineConfig } from "@playwright/test";
import { validateTestTarget } from "./scripts/test-target.mjs";

if (process.env.CRM_FRONTEND_AUTH_TEST !== "1" || !process.env.CRM_FRONTEND_TEST_SECRET) {
  throw new Error("Run npm run test:auth-browser to validate the isolated test target");
}
validateTestTarget(process.env);
const origin = "http://127.0.0.1:3101";
export default defineConfig({
  testDir: "./tests/browser", testMatch: "**/auth-live.pw.ts", workers: 1,
  use: { baseURL: origin, browserName: "chromium", channel: "msedge", trace: "off", viewport: { width: 1440, height: 900 } },
  webServer: { command: "npm run start -- --hostname 127.0.0.1 --port 3101",
    url: origin + "/sign-in", reuseExistingServer: false, timeout: 120_000,
    env: { NODE_ENV: "test", DATABASE_URL: process.env.TEST_DATABASE_URL!, BETTER_AUTH_SECRET: process.env.CRM_FRONTEND_TEST_SECRET,
      BETTER_AUTH_URL: origin, APP_URL: origin, TRUSTED_ORIGINS: origin,
      SMTP_HOST: "127.0.0.1", SMTP_PORT: "1025", MAIL_FROM: "crm@example.test", LOG_LEVEL: "error" } },
});
