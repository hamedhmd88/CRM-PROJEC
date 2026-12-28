"use client";

import { Globe, Monitor, Moon, Sun } from "lucide-react";
import { Dropdown, MenuItem, MenuLabel } from "@/components/ui/overlays";
import { IconButton } from "@/components/ui/primitives";
import { usePreferences, type Theme } from "@/components/providers";

export function PreferenceControls() {
  const { t, theme, setTheme, locale, setLocale } = usePreferences();
  const themes: { value: Theme; label: string }[] = [
    { value: "light", label: t.light }, { value: "dark", label: t.dark }, { value: "system", label: t.system },
  ];
  return <div className="preference-controls">
    <Dropdown trigger={<IconButton label={t.language}><Globe size={19} /></IconButton>}>
      <MenuLabel>{t.language}</MenuLabel><MenuItem onSelect={() => setLocale("en")}>English {locale === "en" && "✓"}</MenuItem>
      <MenuItem onSelect={() => setLocale("fa-IR")}>فارسی {locale === "fa-IR" && "✓"}</MenuItem>
    </Dropdown>
    <Dropdown trigger={<IconButton label={t.appearance}>{theme === "light" ? <Sun size={19} /> : theme === "dark" ? <Moon size={19} /> : <Monitor size={19} />}</IconButton>}>
      <MenuLabel>{t.appearance}</MenuLabel>{themes.map(item => <MenuItem key={item.value} onSelect={() => setTheme(item.value)}>{item.label} {theme === item.value && "✓"}</MenuItem>)}
    </Dropdown>
  </div>;
}
