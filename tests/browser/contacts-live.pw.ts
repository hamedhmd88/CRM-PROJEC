import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { randomBytes, randomUUID } from "node:crypto";
import { mkdir } from "node:fs/promises";
import { validateTestTarget } from "../../scripts/test-target.mjs";

const enabled = process.env.CRM_FRONTEND_AUTH_TEST === "1";
test.use({ actionTimeout: 10_000 });
const org = "primary";
const email = "reviewer-" + randomUUID() + "@example.test";
const password = randomBytes(32).toString("base64url");
let db: PrismaClient;
let authId: string | undefined;
let crmId: string | undefined;
let roleId: string | undefined;

test.describe("Contacts real PostgreSQL workflow", () => {
  test.skip(!enabled, "Use the validated isolated test runner");
  test.beforeAll(async () => {
    validateTestTarget(process.env);
    db = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.TEST_DATABASE_URL! }) });
    await db.organization.upsert({ where: { id: org }, create: { id: org, name: "Synthetic review" }, update: {} });
    const provider = betterAuth({ database: prismaAdapter(db, { provider: "postgresql" }),
      secret: process.env.CRM_FRONTEND_TEST_SECRET!, baseURL: "http://127.0.0.1:3101",
      logger: { disabled: true }, emailAndPassword: { enabled: true, autoSignIn: false } });
    const identity = await provider.api.signUpEmail({ body: { email, password, name: "CRM reviewer" } });
    authId = identity.user.id;
    crmId = (await db.crmUser.create({ data: { authUserId: authId, organizationId: org, status: "ACTIVE" } })).id;
    const keys = ["contacts.view", "contacts.create", "contacts.update", "contacts.archive", "contacts.restore", "contacts.manage_notes", "contacts.detect_duplicates"];
    for (const key of keys) await db.permission.upsert({ where: { key }, create: { key }, update: {} });
    roleId = (await db.role.create({ data: { organizationId: org, key: "review", name: "Reviewer",
      grants: { create: keys.map(permissionKey => ({ permissionKey, scope: permissionKey === "contacts.view" ? "OWN" : "ORGANIZATION" })) } } })).id;
    await db.userRole.create({ data: { userId: crmId, roleId } });
  });
  test.afterAll(async () => {
    if (!db) return;
    try {
      await db.$transaction(async tx => {
        if (crmId) {
          await tx.contactNoteRevision.deleteMany({ where: { note: { contact: { ownerId: crmId } } } });
          await tx.contactNote.deleteMany({ where: { contact: { ownerId: crmId } } });
          await tx.contactCompanyLink.deleteMany({ where: { contact: { ownerId: crmId } } });
          await tx.contact.deleteMany({ where: { ownerId: crmId } });
        }
        if (crmId) {
          await tx.operation.deleteMany({ where: { actorId: crmId } });
          await tx.auditEvent.deleteMany({ where: { actorId: crmId } });
          await tx.userRole.deleteMany({ where: { userId: crmId } });
          await tx.crmUser.deleteMany({ where: { id: crmId } });
        }
        if (roleId) {
          await tx.roleGrant.deleteMany({ where: { roleId } });
          await tx.role.deleteMany({ where: { id: roleId } });
        }
        if (authId) await tx.user.deleteMany({ where: { id: authId } });
      });
    } finally { await db.$disconnect(); }
  });
  test("create, inspect, edit, search, archive, restore and review accessible layouts", async ({ page, context }) => {
    test.setTimeout(240_000);
    await page.goto("/contacts");
    await expect(page).toHaveURL(/sign-in/);
    await page.getByLabel("Email address").fill(email);
    await page.getByLabel("Password", { exact: true }).fill(password);
    await page.getByRole("button", { name: "Sign in" }).click();
    await page.getByRole("link", { name: "Contacts" }).click();
    await page.getByRole("button", { name: "New contact" }).click();
    await page.getByLabel("Full name").fill("Sara Ahmadi");
    await page.getByLabel("Email", { exact: true }).fill("sara@example.test");
    await page.getByRole("button", { name: "Save" }).click();
    await page.getByRole("button", { name: "Sara Ahmadi", exact: true }).click();
    await expect(page.getByRole("dialog")).toContainText("sara@example.test");
    await page.getByRole("button", { name: "Edit contact" }).click();
    await page.getByLabel("City").fill("Tehran");
    await page.getByRole("button", { name: "Save" }).click();
    await expect(page.getByRole("dialog")).toHaveCount(0);
    await page.getByLabel("Search contacts").fill("Sara");
    await expect(page.getByRole("button", { name: "Sara Ahmadi", exact: true })).toBeVisible();
    await page.getByRole("button", { name: "Actions Sara Ahmadi" }).click();
    await page.getByRole("menuitem", { name: "Archive" }).click();
    await page.getByRole("button", { name: "Confirm" }).click();
    await expect(page.getByRole("dialog")).toHaveCount(0);
    await page.getByLabel("Status").selectOption("ARCHIVED");
    await page.getByRole("button", { name: "Actions Sara Ahmadi" }).click();
    await page.getByRole("menuitem", { name: "Restore" }).click();
    await page.getByRole("button", { name: "Confirm" }).click();
    await expect(page.getByRole("dialog")).toHaveCount(0);
    await page.getByLabel("Status").selectOption("ACTIVE");
    // Screenshots are restricted to this fixture's own synthetic records.
    const names = ["Alex Morgan", "نیما رضایی", "Jordan Lee", "مریم محمدی", "Taylor Noor", "Sam Rivera"];
    await db.contact.createMany({ data: names.map((displayName, i) => ({
      organizationId: org, ownerId: crmId!, displayName, nameKey: displayName.toLowerCase(),
      email: "sample" + i + "@example.test", emailKey: "sample" + i + "@example.test",
      phone: "+1 202 555 01" + String(i).padStart(2, "0"), phoneKey: "120255501" + String(i).padStart(2, "0"),
    })) });
    for (const locale of ["en", "fa-IR"]) for (const theme of ["dark", "light"]) {
      await context.addCookies([{ name: "crm-locale", value: locale, url: "http://127.0.0.1:3101" },
        { name: "crm-theme", value: theme, url: "http://127.0.0.1:3101" }]);
      for (const width of [1440, 768, 390]) {
        await page.setViewportSize({ width, height: 900 });
        await page.goto("/contacts");
        await expect(page.locator("html")).toHaveAttribute("dir", locale === "en" ? "ltr" : "rtl");
        await expect(page.locator("html")).toHaveAttribute("data-theme", theme);
        await expect(page.getByRole("button", { name: "Sara Ahmadi", exact: true })).toBeVisible();
        await page.evaluate(() => document.fonts.ready);
        expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
        const scan = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
        expect(scan.violations).toEqual([]);
        if (process.env.CAPTURE_PHASE_17 === "1") {
          await mkdir("design/reviews/phase-17", { recursive: true });
          await page.screenshot({ path: `design/reviews/phase-17/contacts-${locale}-${theme}-${width}.png`, fullPage: true });
        }
      }
    }
    await context.addCookies([{ name: "crm-locale", value: "en", url: "http://127.0.0.1:3101" },
      { name: "crm-theme", value: "system", url: "http://127.0.0.1:3101" }]);
    await page.emulateMedia({ colorScheme: "dark", reducedMotion: "reduce" });
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/contacts");
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
    await page.route("**/api/v1/contacts", route => route.abort());
    await page.getByRole("button", { name: "New contact" }).click();
    await page.getByLabel("Full name").fill("Recovery example");
    await page.getByRole("button", { name: "Save" }).click();
    await expect(page.getByRole("dialog")).toContainText("outcome is unknown");
    await page.unroute("**/api/v1/contacts");
    await page.getByRole("button", { name: "Cancel" }).click();
    await db.roleGrant.deleteMany({ where: { roleId: roleId!, permissionKey: { not: "contacts.view" } } });
    await page.reload();
    await expect(page.getByRole("button", { name: "New contact" })).toHaveCount(0);
    const denied = await page.request.post("/api/v1/contacts", { headers: {
      origin: "http://127.0.0.1:3101", "idempotency-key": randomUUID(),
    }, data: { displayName: "Denied example" } });
    expect(denied.status()).toBe(403);
  });
});
