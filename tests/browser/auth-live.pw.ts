import { test, expect } from "@playwright/test";
import { randomBytes, randomUUID } from "node:crypto";
import { mkdir } from "node:fs/promises";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { validateTestTarget } from "../../scripts/test-target.mjs";

const enabled = process.env.CRM_FRONTEND_AUTH_TEST === "1";
const email = "browser-" + randomUUID() + "@example.test";
const password = randomBytes(32).toString("base64url");
let db: PrismaClient;
let authId: string | undefined;
let crmId: string | undefined;

test.describe("real isolated authentication", () => {
  test.skip(!enabled, "Use the validated isolated test runner");
  test.beforeAll(async () => {
    validateTestTarget(process.env);
    db = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.TEST_DATABASE_URL! }) });
    await db.organization.upsert({ where: { id: "primary" }, create: { id: "primary", name: "Test" }, update: {} });
    const provider = betterAuth({ database: prismaAdapter(db, { provider: "postgresql" }),
      secret: process.env.CRM_FRONTEND_TEST_SECRET!, baseURL: "http://127.0.0.1:3101",
      logger: { disabled: true }, emailAndPassword: { enabled: true, autoSignIn: false } });
    const identity = await provider.api.signUpEmail({ body: { email, password, name: "Browser fixture" } });
    authId = identity.user.id;
    const user = await db.crmUser.create({ data: { authUserId: authId, organizationId: "primary", status: "ACTIVE" } });
    crmId = user.id;
  });
  test.afterAll(async () => {
    if (!db) return;
    try {
      if (authId) await db.$transaction(async tx => {
        if (crmId) await tx.crmUser.deleteMany({ where: { id: crmId } });
        await tx.session.deleteMany({ where: { userId: authId! } });
        await tx.account.deleteMany({ where: { userId: authId! } });
        await tx.user.deleteMany({ where: { id: authId! } });
      });
    } finally { await db.$disconnect(); }
  });
  test("protected workspace requires login and logout revokes access", async ({ page }) => {
    expect((await page.request.get("/dev/foundations")).status()).toBe(404);
    await page.goto("/");
    await expect(page).toHaveURL(/\/sign-in$/);
    await page.getByLabel("Email address").fill(email);
    await page.getByLabel("Password", { exact: true }).fill(password);
    await page.getByRole("button", { name: "Sign in" }).click();
    await expect(page).toHaveURL(/\/$/);
    await expect(page.getByText(email)).toBeVisible();
    if (process.env.CAPTURE_REVIEW === "1") {
      await mkdir("design/reviews/phase-16", { recursive: true });
      await page.screenshot({ path: "design/reviews/phase-16/workspace-en-dark.png", fullPage: true });
    }
    await page.getByRole("button", { name: "Appearance" }).click();
    await page.getByRole("menuitem", { name: "Light" }).click();
    await page.getByRole("button", { name: "Language" }).click();
    await page.getByRole("menuitem", { name: "فارسی" }).click();
    await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
    if (process.env.CAPTURE_REVIEW === "1") {
      await page.evaluate(() => document.fonts.ready);
      await page.screenshot({ path: "design/reviews/phase-16/workspace-fa-light.png", fullPage: true });
    }
    await page.setViewportSize({ width: 390, height: 844 });
    await page.getByRole("button", { name: "باز کردن ناوبری" }).click();
    await expect(page.getByRole("dialog")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog")).toHaveCount(0);
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.getByRole("button", { name: "نمایه" }).click();
    await page.getByRole("menuitem", { name: "خروج" }).click();
    await expect(page).toHaveURL(/\/sign-in$/);
    await page.goto("/");
    await expect(page).toHaveURL(/\/sign-in$/);
  });
});
