import { describe, expect, it } from "vitest";
import { formatCurrency, formatDate, formatNumber, formatRelative } from "../../src/i18n/format";
import { direction, messages } from "../../src/i18n/messages";

describe("localized display", () => {
  it("uses Persian digits and the Persian calendar for fa-IR", () => {
    expect(formatNumber(123, "fa-IR")).toBe("۱۲۳");
    expect(formatDate("2024-03-20T12:00:00Z", "fa-IR")).toContain("۱۴۰۳");
    expect(formatDate("2024-03-20T12:00:00Z", "en")).toContain("2024");
  });
  it("preserves currency and supports relative time", () => {
    expect(formatCurrency(12, "USD", "en")).toContain("12");
    expect(formatRelative(-1, "day", "en")).toBe("yesterday");
  });
  it("provides matching message keys and direction", () => {
    expect(Object.keys(messages("fa-IR"))).toEqual(Object.keys(messages("en")));
    expect(direction("fa-IR")).toBe("rtl");
    expect(direction("en")).toBe("ltr");
  });
});
