import { defineConfig } from "@playwright/test";

/** Use the installed Edge browser. The preview server contains no production data. */
export default defineConfig({
  testDir: "./tests/browser", testMatch: "**/foundations.pw.ts", fullyParallel: false,
  use: { baseURL: "http://127.0.0.1:3100", browserName: "chromium", channel: "msedge",
    viewport: { width: 1440, height: 900 }, trace: "retain-on-failure" },
  webServer: { command: "npm run dev -- --hostname 127.0.0.1 --port 3100",
    url: "http://127.0.0.1:3100/dev/foundations", reuseExistingServer: false, timeout: 120_000 },
});
