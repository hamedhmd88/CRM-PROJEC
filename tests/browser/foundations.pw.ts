import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { mkdir } from "node:fs/promises";

for (const locale of ["en", "fa-IR"] as const) {
  for (const theme of ["dark", "light"] as const) {
    test(`${locale} ${theme} foundation review`, async ({ page, context }) => {
      await context.addCookies([
        { name: "crm-locale", value: locale, url: "http://127.0.0.1:3100" },
        { name: "crm-theme", value: theme, url: "http://127.0.0.1:3100" },
      ]);
      await page.goto("/dev/foundations");
      await expect(page.locator("html")).toHaveAttribute("dir", locale === "en" ? "ltr" : "rtl");
      await expect(page.locator("html")).toHaveAttribute("data-theme", theme);
      await page.locator(".chart-canvas").first().waitFor();
      await page.evaluate(() => document.fonts.ready);
      const fonts = await page.evaluate(async () => {
        const geist = await document.fonts.load('16px "Geist Variable"', "CRM");
        const vazirmatn = await document.fonts.load('16px "Vazirmatn Variable"', "فارسی");
        return geist.length > 0 && vazirmatn.length > 0 && document.fonts.check('16px "Geist Variable"', "CRM") &&
          document.fonts.check('16px "Vazirmatn Variable"', "فارسی");
      });
      expect(fonts).toBe(true);
      const scan = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
      expect(scan.violations).toEqual([]);
      if (process.env.CAPTURE_REVIEW === "1") {
        await mkdir("design/reviews/phase-16", { recursive: true });
        await page.screenshot({ path: `design/reviews/phase-16/${locale}-${theme}.png`, fullPage: true });
      }
    });
  }
}
test("responsive preview has no document overflow", async ({ page }) => {
  for (const width of [320, 390, 600, 768, 820, 1024, 1280, 1440, 1920, 2560]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/dev/foundations");
    if (width <= 820) {
      await expect(page.locator(".sidebar")).toBeHidden();
      await expect(page.locator(".mobile-toggle")).toBeVisible();
    } else {
      await expect(page.locator(".sidebar")).toBeVisible();
      await expect(page.locator(".mobile-toggle")).toBeHidden();
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  }
  await page.setViewportSize({ width: 390, height: 844 });
  if (process.env.CAPTURE_REVIEW === "1") {
    await mkdir("design/reviews/phase-16", { recursive: true });
    await page.screenshot({ path: "design/reviews/phase-16/mobile-en-dark.png", fullPage: true });
  }
});
test("appearance, language and dialog support keyboard interaction", async ({ page }) => {
  await page.goto("/dev/foundations");
  await page.getByRole("button", { name: "Appearance" }).click();
  await page.getByRole("menuitem", { name: "System" }).click();
  await page.emulateMedia({ colorScheme: "light" });
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.getByRole("button", { name: "Language" }).click();
  await page.getByRole("menuitem", { name: "فارسی" }).click();
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
  await page.emulateMedia({ reducedMotion: "reduce" });
  const duration = await page.locator(".nav-link").first().evaluate(el => getComputedStyle(el).transitionDuration);
  expect(parseFloat(duration)).toBeLessThan(0.1);
  await page.getByRole("button", { name: "باز کردن پنجره" }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await expect(page.getByRole("button", { name: "بستن" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
});
test("sign-in validates locally and handles a rejected response", async ({ page }) => {
  await page.route("**/api/auth/sign-in/email", route => route.fulfill({ status: 401,
    contentType: "application/problem+json", body: JSON.stringify({ type: "about:blank", title: "AUTH_REQUIRED",
      status: 401, code: "AUTH_REQUIRED", requestId: "test" }) }));
  await page.goto("/sign-in");
  await page.getByRole("button", { name: "Sign in" }).click();
  await expect(page.getByRole("alert").first()).toBeVisible();
  await page.getByLabel("Email address").fill("test@example.invalid");
  await page.getByLabel("Password", { exact: true }).fill("test-password");
  await page.getByRole("button", { name: "Sign in" }).click();
  await expect(page.getByText("Check your details and try again.")).toBeVisible();
});


test("filters, sorting, selection, column visibility and details stay local", async ({ page }) => {
  await page.goto("/dev/foundations");
  await page.getByRole("button", { name: "Filters" }).click();
  const dialog = page.getByRole("dialog");
  await dialog.getByLabel("Stage").selectOption("proposal");
  await dialog.getByLabel("From").fill("2026-03-19");
  await dialog.getByLabel("To").fill("2026-03-01");
  await dialog.getByRole("button", { name: "Apply" }).click();
  await expect(dialog.getByRole("alert")).toBeVisible();
  await dialog.getByLabel("From").fill("2026-03-01");
  await dialog.getByLabel("To").fill("2026-03-31");
  await dialog.getByRole("button", { name: "Apply" }).click();
  await expect(page.getByRole("cell", { name: /Northline Labs/ })).toBeVisible();
  await expect(page.getByRole("cell", { name: /Atlas Studio/ })).toHaveCount(0);
  await page.getByRole("button", { name: "Reset filters" }).click();
  await page.getByRole("button", { name: "Amount" }).click();
  await expect(page.getByRole("columnheader", { name: "Amount" })).toHaveAttribute("aria-sort", "ascending");
  await page.getByRole("button", { name: "Columns" }).click();
  await page.getByRole("menuitem", { name: /Amount/ }).click();
  await expect(page.getByRole("columnheader", { name: /Amount/ })).toHaveCount(0);
  await page.getByRole("checkbox", { name: "Select visible rows" }).check();
  await expect(page.getByRole("status").filter({ hasText: "Selected" })).toHaveText(/3/);
  await page.getByRole("button", { name: "Details" }).first().click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
});

test("feedback, collapsed navigation and resized charts remain usable", async ({ page }) => {
  await page.goto("/dev/foundations");
  await page.getByRole("combobox", { name: "Period" }).selectOption("7");
  await expect(page.getByText("64", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Collapse sidebar" }).click();
  await expect(page.locator(".app-shell")).toHaveClass(/shell-collapsed/);
  await page.getByRole("button", { name: "Expand sidebar" }).click();
  await page.getByRole("button", { name: "Success", exact: true }).click();
  await expect(page.locator("[data-sonner-toast]")).toBeVisible();
  await page.locator("[data-close-button]").click();
  await expect(page.locator("[data-sonner-toast]")).toHaveCount(0);
  for (const width of [320, 360, 390, 600, 768, 834, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  }
  await expect(page.locator(".chart-canvas canvas").first()).toBeVisible();
});
