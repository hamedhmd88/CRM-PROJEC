"use client";

import { Globe, Monitor, Moon, Sun } from "lucide-react";
import { Dropdown, MenuItem, MenuLabel } from "@/components/ui/dropdown/dropdown";
import { IconButton } from "@/components/ui/icon-button/icon-button";
import { usePreferences, type Theme } from "@/components/providers";

export function PreferenceControls({ direct = false }: { direct?: boolean }) {
  const { t, theme, setTheme, locale, setLocale } = usePreferences();
  const themes: { value: Theme; label: string }[] = [
    { value: "light", label: t.light },
    { value: "dark", label: t.dark },
    { value: "system", label: t.system },
  ];
  if (direct)
    return (
      <div className="preference-controls auth-preferences">
        <IconButton
          label={t.language}
          onClick={() => setLocale(locale === "en" ? "fa-IR" : "en")}
        >
          {locale === "en" ? (
            <svg className="locale-flag" viewBox="0 0 30 20" aria-hidden="true">
              <rect width="30" height="20" rx="2" fill="#173879" />
              <path d="M0 0 30 20M30 0 0 20" stroke="#fff" strokeWidth="5" />
              <path d="M0 0 30 20M30 0 0 20" stroke="#d83350" strokeWidth="2" />
              <path d="M15 0v20M0 10h30" stroke="#fff" strokeWidth="7" />
              <path d="M15 0v20M0 10h30" stroke="#d83350" strokeWidth="3.5" />
            </svg>
          ) : (
            <svg className="locale-flag" viewBox="0 0 30 20" aria-hidden="true">
              <rect width="30" height="20" rx="2" fill="#fff" />
              <path
                d="M0 2a2 2 0 0 1 2-2h26a2 2 0 0 1 2 2v4.7H0Z"
                fill="#239f40"
              />
              <path
                d="M0 13.3h30V18a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2Z"
                fill="#da292f"
              />
              <path
                d="M15 8v4M13 10h4"
                stroke="#da292f"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          )}
        </IconButton>
        <IconButton
          label={t.appearance}
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
        >
          {theme === "dark" ? <Moon size={19} /> : <Sun size={19} />}
        </IconButton>
      </div>
    );
  return (
    <div className="preference-controls">
      <Dropdown
        trigger={
          <IconButton label={t.language}>
            <Globe size={19} />
          </IconButton>
        }
      >
        <MenuLabel>{t.language}</MenuLabel>
        <MenuItem onSelect={() => setLocale("en")}>
          English {locale === "en" && "✓"}
        </MenuItem>
        <MenuItem onSelect={() => setLocale("fa-IR")}>
          فارسی {locale === "fa-IR" && "✓"}
        </MenuItem>
      </Dropdown>
      <Dropdown
        trigger={
          <IconButton label={t.appearance}>
            {theme === "light" ? (
              <Sun size={19} />
            ) : theme === "dark" ? (
              <Moon size={19} />
            ) : (
              <Monitor size={19} />
            )}
          </IconButton>
        }
      >
        <MenuLabel>{t.appearance}</MenuLabel>
        {themes.map((item) => (
          <MenuItem key={item.value} onSelect={() => setTheme(item.value)}>
            {item.label} {theme === item.value && "✓"}
          </MenuItem>
        ))}
      </Dropdown>
    </div>
  );
}
