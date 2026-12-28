import type { Metadata } from "next";
import { cookies } from "next/headers";
import "@fontsource-variable/geist";
import "@fontsource-variable/vazirmatn";
import "./globals.css";
import { PreferencesProvider, type Theme } from "@/components/providers";
import { direction, type Locale } from "@/i18n/messages";

export const metadata: Metadata = { title: "CRM Project", description: "CRM workspace" };
// The document language and theme depend on request cookies before first paint.
export const instant = false;

/** Read non-sensitive preferences on the server to avoid a theme or direction flash. */
export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const jar = await cookies();
  const locale: Locale = jar.get("crm-locale")?.value === "fa-IR" ? "fa-IR" : "en";
  const rawTheme = jar.get("crm-theme")?.value;
  const theme: Theme = rawTheme === "light" || rawTheme === "system" ? rawTheme : "dark";
  return <html lang={locale} dir={direction(locale)} data-theme={theme === "system" ? undefined : theme} data-appearance={theme} suppressHydrationWarning>
    <head><script dangerouslySetInnerHTML={{ __html: `if(document.documentElement.dataset.appearance==="system"){document.documentElement.dataset.theme=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}` }} /></head>
    <body><PreferencesProvider initialLocale={locale} initialTheme={theme}>{children}</PreferencesProvider></body>
  </html>;
}
