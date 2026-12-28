import { defineConfig } from "@playwright/test";
import base from "./playwright.auth.config";

export default defineConfig({ ...base, testMatch: "**/contacts-live.pw.ts" });
