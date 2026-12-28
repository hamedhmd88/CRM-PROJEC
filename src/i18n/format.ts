import type { Locale } from "./messages";

/** Format canonical values for display. Pass a time zone to keep server and client output consistent. */
export function formatNumber(value: number, locale: Locale, options: Intl.NumberFormatOptions = {}) {
  return new Intl.NumberFormat(locale, options).format(value);
}
export function formatDate(value: string | Date, locale: Locale, options: Intl.DateTimeFormatOptions = { dateStyle: "medium" }) {
  return new Intl.DateTimeFormat(locale, { timeZone: "UTC", ...options }).format(new Date(value));
}
export function formatRelative(value: number, unit: Intl.RelativeTimeFormatUnit, locale: Locale) {
  return new Intl.RelativeTimeFormat(locale, { numeric: "auto" }).format(value, unit);
}
export function formatCurrency(value: number, currency: string, locale: Locale) {
  return formatNumber(value, locale, { style: "currency", currency });
}
export function formatPercent(value: number, locale: Locale) {
  return formatNumber(value, locale, { style: "percent", maximumFractionDigits: 1 });
}
