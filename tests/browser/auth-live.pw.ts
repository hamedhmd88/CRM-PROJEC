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
    test.setTimeout(120000);
    expect((await page.request.get("/dev/foundations")).status()).toBe(404);
    await page.goto("/");
    await expect(page).toHaveURL(/\/sign-in$/);
    await expect(page.getByRole("heading", { name: "Welcome back!" })).toBeVisible();
    const formBox = await page.locator(".auth-entry").boundingBox();
    const mapBox = await page.locator(".auth-map").boundingBox();
    expect(formBox!.x).toBeLessThan(mapBox!.x);
    expect(Math.abs(formBox!.y + formBox!.height / 2 - mapBox!.y - mapBox!.height / 2)).toBeLessThan(3);
    const firstX = await page.locator(".map-packet").getAttribute("cx");
    expect(firstX).not.toBeNull();
    await expect.poll(() => page.locator(".map-packet").getAttribute("cx")).not.toBe(firstX);
    await expect.poll(() => page.locator(".map-route-active").evaluate(el => (el as SVGPathElement).style.strokeDashoffset)).not.toBe("1");
    await expect(page.locator(".map-tooltip")).toBeVisible({ timeout: 5000 });
    await expect(page.getByRole("button", { name: "Show password" })).toHaveCount(0);
    if (process.env.CAPTURE_AUTH_REVIEW === "1") {
      await mkdir("design/reviews/auth-refresh", { recursive: true });
      await page.screenshot({ path: "design/reviews/auth-refresh/v6-en-dark-desktop.png", fullPage: true });
    }
    await page.getByRole("button", { name: "Sign in" }).click();
    await expect(page.getByText("Enter a valid email address.")).toBeVisible();
    await expect(page.getByText("Enter your password.")).toBeVisible();
    await page.getByText("Email address", { exact: true }).click();
    await expect(page.getByLabel("Email address")).toBeFocused();
    await page.getByLabel("Email address").fill(email);
    await page.getByLabel("Password", { exact: true }).fill(password);
    await page.getByRole("button", { name: "Show password" }).click();
    await expect(page.getByLabel("Password", { exact: true })).toHaveAttribute("type", "text");
    await page.getByRole("button", { name: "Hide password" }).click();
    const loginResponse = page.waitForResponse(response => response.url().endsWith("/api/auth/sign-in/email"), { timeout: 60000 });
    await page.getByRole("button", { name: "Sign in" }).click();
    expect((await loginResponse).status()).toBe(200);
    await expect(page).toHaveURL(/\/$/, { timeout: 20000 });
    await expect(page.getByText("Welcome back. You are signed in.", { exact: true })).toBeVisible();
    await expect(page.getByText(email)).toBeVisible();
    if (process.env.CAPTURE_PHASE_16_1 === "1") {
      await mkdir("design/reviews/phase-16.1", { recursive: true });
      await page.screenshot({ path: "design/reviews/phase-16.1/after-workspace-en-dark.png", fullPage: true });
    }
    await page.getByRole("button", { name: "Appearance" }).click();
    await page.getByRole("menuitem", { name: "Light" }).click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
    await page.getByRole("button", { name: "Language" }).click();
    await page.getByRole("menuitem", { name: "فارسی" }).click();
    await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
    if (process.env.CAPTURE_PHASE_16_1 === "1") {
      await page.evaluate(() => document.fonts.ready);
      await page.screenshot({ path: "design/reviews/phase-16.1/after-workspace-fa-light.png", fullPage: true });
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
    const faForm = await page.locator(".auth-entry").boundingBox();
    const faMap = await page.locator(".auth-map").boundingBox();
    expect(faForm!.x).toBeGreaterThan(faMap!.x);
    if (process.env.CAPTURE_AUTH_REVIEW === "1") {
      await page.screenshot({ path: "design/reviews/auth-refresh/v6-fa-light-desktop.png", fullPage: true });
    }
    await page.getByRole("link", { name: "گذرواژه را فراموش کرده‌اید؟" }).click();
    await expect(page).toHaveURL(/\/forgot-password$/);
    await expect(page.getByRole("heading", { name: "بازیابی گذرواژه" })).toBeVisible();
    await expect(page.locator(".auth-heading p")).toHaveCount(0);
    await expect(page.getByRole("button", { name: "ارسال پیوند بازنشانی" }).locator(".auth-submit-arrow")).toBeVisible();
    if (process.env.CAPTURE_AUTH_REVIEW === "1") {
      await page.screenshot({ path: "design/reviews/auth-refresh/v6-recovery-fa.png", fullPage: true });
    }
    await page.getByRole("link", { name: "بازگشت به ورود" }).click();
    await expect(page).toHaveURL(/\/sign-in$/);
    await page.getByRole("button", { name: "زبان" }).click();
    await expect(page.locator("html")).toHaveAttribute("dir", "ltr");
    if (process.env.CAPTURE_AUTH_REVIEW === "1") {
      await page.screenshot({ path: "design/reviews/auth-refresh/v6-en-light-desktop.png", fullPage: true });
      await page.getByRole("button", { name: "Appearance" }).click();
      await page.setViewportSize({ width: 390, height: 844 });
      await page.screenshot({ path: "design/reviews/auth-refresh/v6-en-dark-mobile.png", fullPage: true });
      await page.getByRole("button", { name: "Language" }).click();
      await page.screenshot({ path: "design/reviews/auth-refresh/v6-fa-dark-mobile.png", fullPage: true });
      await page.getByRole("button", { name: "زبان" }).click();
      await page.setViewportSize({ width: 1440, height: 900 });
    }
    await page.getByRole("link", { name: "Forgot your password?" }).click();
    await expect(page).toHaveURL(/\/forgot-password$/);
    if (process.env.CAPTURE_AUTH_REVIEW === "1") {
      await page.screenshot({ path: "design/reviews/auth-refresh/v6-recovery-en.png", fullPage: true });
    }
    await page.getByLabel("Email address").and(page.locator(":visible")).fill(email);
    await page.getByRole("button", { name: "Send reset link" }).click();
    await expect(page.getByRole("status")).toBeVisible();
    const search = await fetch("http://127.0.0.1:8025/api/v1/search?query=" + encodeURIComponent("to:" + email));
    const messages = await search.json() as { messages: { ID: string }[] };
    expect(messages.messages.length).toBeGreaterThan(0);
    const mail = await (await fetch("http://127.0.0.1:8025/api/v1/message/" + messages.messages[0].ID)).json() as { Text: string };
    const link = mail.Text.split(/\s+/).find(part => part.startsWith("http://127.0.0.1:3101/"));
    if (!link || new URL(link).origin !== "http://127.0.0.1:3101") throw new Error("Missing local recovery link");
    await page.goto(link);
    const replacement = randomBytes(32).toString("base64url");
    await page.getByLabel("New password").fill(replacement);
    await page.getByRole("button", { name: "Reset password" }).click();
    await expect(page.getByRole("status")).toBeVisible();
    await page.getByRole("link", { name: "Back to sign in" }).click();
    await expect(page).toHaveURL(/\/sign-in$/);
    await page.getByLabel("Email address").and(page.locator(":visible")).fill(email);
    await page.getByLabel("Password", { exact: true }).fill(replacement);
    await page.getByRole("button", { name: "Sign in" }).click();
    await expect(page).toHaveURL(/\/$/);
    await page.getByRole("button", { name: "Profile" }).click();
    await page.getByRole("menuitem", { name: "Sign out" }).click();
    await expect(page).toHaveURL(/\/sign-in$/);
  });
});
