"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { useRouter } from "next/navigation";
import { direction, messages, type Locale } from "@/i18n/messages";

export type Theme = "light" | "dark" | "system";
type Preferences = {
  locale: Locale;
  theme: Theme;
  t: ReturnType<typeof messages>;
  setLocale: (locale: Locale) => void;
  setTheme: (theme: Theme) => void;
};
const Context = createContext<Preferences | null>(null);
export function usePreferences() {
  const value = useContext(Context);
  if (!value) throw new Error("Preferences provider is required");
  return value;
}
function persist(name: string, value: string) {
  document.cookie = `${name}=${value}; Path=/; Max-Age=31536000; SameSite=Lax${location.protocol === "https:" ? "; Secure" : ""}`;
}
/** Preferences are non-sensitive cookies so the server can render the correct language and theme. */
export function PreferencesProvider({
  children,
  initialLocale,
  initialTheme,
}: {
  children: ReactNode;
  initialLocale: Locale;
  initialTheme: Theme;
}) {
  const [locale, updateLocale] = useState(initialLocale);
  const [theme, updateTheme] = useState(initialTheme);
  const router = useRouter();
  useEffect(() => {
    const media = matchMedia("(prefers-color-scheme: dark)");
    const apply = () => {
      document.documentElement.dataset.theme =
        theme === "system" ? (media.matches ? "dark" : "light") : theme;
    };
    apply();
    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, [theme]);
  function setLocale(next: Locale) {
    persist("crm-locale", next);
    document.documentElement.lang = next;
    document.documentElement.dir = direction(next);
    updateLocale(next);
    router.refresh();
  }
  function setTheme(next: Theme) {
    persist("crm-theme", next);
    updateTheme(next);
  }
  return (
    <Context.Provider
      value={{ locale, theme, t: messages(locale), setLocale, setTheme }}
    >
      {children}
    </Context.Provider>
  );
}
