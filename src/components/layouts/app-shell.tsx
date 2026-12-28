"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Activity, Bell, ChevronDown, Command, LayoutDashboard, LogOut, Menu, PanelLeftClose, PanelLeftOpen, Search, Settings, UserRound, WandSparkles } from "lucide-react";
import { usePreferences } from "@/components/providers";
import { PreferenceControls } from "@/components/preference-controls";
import { Dropdown, MenuItem, MenuLabel, Sheet } from "@/components/ui/overlays";
import { IconButton } from "@/components/ui/primitives";
import { postAuth, type Session } from "@/lib/api-client";
import { DataProviders } from "@/components/data-providers";
import { SessionMonitor } from "@/components/session-monitor";
import { toast } from "sonner";

function Brand() {
  const { t } = usePreferences();
  return <div className="brand"><span className="brand-mark" aria-hidden="true"><Activity size={21} strokeWidth={2.2} /></span><span>{t.brand}</span></div>;
}
function Navigation({ collapsed = false }: { collapsed?: boolean }) {
  const { t } = usePreferences();
  const pathname = usePathname();
  const [accountOpen, setAccountOpen] = useState(true);
  return <nav aria-label={t.navigation} className="side-nav">
    {!collapsed && <div className="nav-heading">{t.navigation}</div>}
    <Link href="/" className={`nav-link ${pathname === "/" ? "active" : ""}`} aria-label={t.overview} aria-current={pathname === "/" ? "page" : undefined} title={t.overview}>
      <LayoutDashboard size={20} aria-hidden="true" />{!collapsed && <span>{t.overview}</span>}</Link>
    {!collapsed && <button className="nav-heading nav-group" aria-expanded={accountOpen} onClick={() => setAccountOpen(!accountOpen)}>
      {t.account}<ChevronDown size={16} className={accountOpen ? "" : "chevron-closed"} /></button>}
    {(collapsed || accountOpen) && <Link href="/profile" className={`nav-link ${pathname === "/profile" ? "active" : ""}`} aria-label={t.profile} aria-current={pathname === "/profile" ? "page" : undefined} title={t.profile}>
      <UserRound size={20} aria-hidden="true" />{!collapsed && <span>{t.profile}</span>}</Link>
    }
  </nav>;
}
function Header({ session, toggle, collapsed }: { session: Session; toggle: () => void; collapsed: boolean }) {
  const { t } = usePreferences();
  const router = useRouter();
  const [leaving, setLeaving] = useState(false);
  async function logout() {
    if (leaving) return;
    setLeaving(true);
    try { await postAuth("sign-out", {}); window.location.replace("/sign-in"); }
    catch { toast.error(t.network); setLeaving(false); }
  }
  return <header className="app-header">
    <div className="header-start">
      <span className="desktop-toggle"><IconButton label={collapsed ? t.expand : t.collapse} onClick={toggle}>
        {collapsed ? <PanelLeftOpen size={19} /> : <PanelLeftClose size={19} />}</IconButton></span>
      <span className="mobile-toggle"><Sheet title={t.navigation} closeLabel={t.close} trigger={<IconButton label={t.menu}><Menu size={21} /></IconButton>}>
        <Brand /><Navigation /></Sheet></span>
      <span className="header-title">{t.workspace}</span>
    </div>
    <div className="header-tools">
      <div className="unavailable-tools">
        {[{ icon: Search, label: t.search }, { icon: Command, label: t.commands }, { icon: WandSparkles, label: t.create }, { icon: Bell, label: t.notifications }].map(({ icon: Icon, label }) =>
          <IconButton key={label} label={`${label} · ${t.unavailable}`} disabled><Icon size={18} /></IconButton>)}
      </div>
      <PreferenceControls />
      <Dropdown trigger={<button className="profile-trigger" aria-label={t.profile}><span className="avatar">{session.user.name.slice(0, 1)}</span><ChevronDown size={15} /></button>}>
        <MenuLabel><bdi>{session.user.name}</bdi></MenuLabel>
        <MenuItem onSelect={() => router.push("/profile")}><Settings size={16} />{t.profile}</MenuItem>
        <MenuItem onSelect={() => void logout()}><LogOut size={16} />{t.signOut}</MenuItem>
      </Dropdown>
    </div>
  </header>;
}
/** Navigation visibility is a presentation aid. Protected pages independently require a server session. */
export function AppShell({ session, children }: { session: Session; children: ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  return <DataProviders><SessionMonitor initial={session} /><div className={`app-shell ${collapsed ? "shell-collapsed" : ""}`}>
    <aside className="sidebar"><Brand /><Navigation collapsed={collapsed} /></aside>
    <div className="workspace"><Header session={session} toggle={() => setCollapsed(!collapsed)} collapsed={collapsed} />
      <main id="main-content" className="workspace-content">{children}</main>
    </div>
  </div></DataProviders>;
}
