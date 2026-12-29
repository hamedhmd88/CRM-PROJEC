import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";

const directory = "design/reviews/phase-16.1";
await mkdir(directory, { recursive: true });
const browser = await chromium.launch({ channel: "msedge" });
try {
  for (const locale of ["en", "fa-IR"]) {
    for (const theme of ["dark", "light"]) {
      const context = await browser.newContext({
        viewport: { width: 1440, height: 900 },
      });
      await context.addCookies([
        { name: "crm-locale", value: locale, url: "http://127.0.0.1:3100" },
        { name: "crm-theme", value: theme, url: "http://127.0.0.1:3100" },
      ]);
      const page = await context.newPage();
      await page.goto("http://127.0.0.1:3100/dev/foundations");
      await page.locator("canvas").first().waitFor();
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(500);
      await page.screenshot({
        path: `${directory}/after-${locale}-${theme}.png`,
        fullPage: true,
      });
      if (locale === "en" && theme === "dark") {
        for (const [width, height, name] of [
          [768, 1024, "tablet"],
          [390, 844, "mobile"],
        ]) {
          await page.setViewportSize({ width, height });
          await page.waitForTimeout(250);
          await page.screenshot({
            path: `${directory}/after-${name}.png`,
            fullPage: true,
          });
        }
        await page.setViewportSize({ width: 1440, height: 900 });
        for (const [label, name] of [
          ["Collapse sidebar", "collapsed"],
          ["Appearance", "theme-menu"],
          ["Language", "language-menu"],
          ["Profile", "profile-menu"],
        ]) {
          await page.getByRole("button", { name: label, exact: true }).click();
          await page.waitForTimeout(250);
          await page.screenshot({ path: `${directory}/after-${name}.png` });
          if (name === "collapsed")
            await page.getByRole("button", { name: "Expand sidebar" }).click();
          else await page.keyboard.press("Escape");
        }
        await page.getByRole("button", { name: "Filters" }).click();
        await page.waitForTimeout(250);
        await page.screenshot({ path: `${directory}/after-filter-drawer.png` });
        await page.keyboard.press("Escape");
        await page.locator("#records").scrollIntoViewIfNeeded();
        await page.screenshot({ path: `${directory}/after-records.png` });
        for (const [label, name] of [
          ["Success", "success"],
          ["Error", "error"],
          ["Warning", "warning"],
          ["Action required", "action-required"],
        ]) {
          await page.getByRole("button", { name: label, exact: true }).click();
          const toast = page.locator(`[data-sonner-toast].crm-toast--${name}`);
          await toast.waitFor();
          await page.waitForTimeout(650);
          await page.screenshot({
            path: `${directory}/after-toast-${name}.png`,
          });
          await page
            .getByRole("button", { name: "Dismiss", exact: true })
            .first()
            .click();
          await toast.waitFor({ state: "hidden" });
        }
        await page.getByRole("button", { name: "Open dialog" }).click();
        await page.waitForTimeout(250);
        await page.screenshot({ path: `${directory}/after-dialog.png` });
        await page.keyboard.press("Escape");
        await page
          .locator(".chart-canvas")
          .first()
          .hover({ position: { x: 220, y: 80 } });
        await page.waitForTimeout(300);
        await page.screenshot({ path: `${directory}/after-chart-tooltip.png` });
        await page.goto("http://127.0.0.1:3100/sign-in");
        await page.waitForLoadState("networkidle");
        await page.screenshot({
          path: `${directory}/after-sign-in.png`,
          caret: "initial",
        });
      }
      await context.close();
    }
  }
} finally {
  await browser.close();
}
