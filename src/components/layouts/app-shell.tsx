"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Activity,
  Bell,
  ChartNoAxesCombined,
  ChevronDown,
  Command,
  ContactRound,
  LayoutDashboard,
  LogOut,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  Settings,
  Table2,
  UserRound,
  WandSparkles,
} from "lucide-react";
import { usePreferences } from "@/components/providers";
import { PreferenceControls } from "@/components/preference-controls";
import { DialogFrame } from "@/components/ui/dialog-frame/dialog-frame";
import { Dropdown, MenuItem, MenuLabel } from "@/components/ui/dropdown/dropdown";
import { Hint } from "@/components/ui/hint/hint";
import { Sheet } from "@/components/ui/sheet/sheet";
import { IconButton } from "@/components/ui/icon-button/icon-button";
import { postAuth, type Session } from "@/lib/api-client";
import { DataProviders } from "@/components/data-providers";
import { SessionMonitor } from "@/components/session-monitor";
import { toast } from "sonner";

function Brand() {
  const { t } = usePreferences();
  return (
    <div className="brand">
      <span className="brand-mark" aria-hidden="true">
        <Activity size={21} strokeWidth={2.2} />
      </span>
      <span>{t.brand}</span>
    </div>
  );
}
function Navigation({
  collapsed,
  preview,
  session,
  onNavigate,
}: {
  collapsed: boolean;
  preview: boolean;
  session?: Session;
  onNavigate?: () => void;
}) {
  const { t } = usePreferences();
  const pathname = usePathname();
  const links = preview
    ? [
        { href: "#overview", label: t.overview, icon: LayoutDashboard },
        { href: "#charts", label: t.chart, icon: ChartNoAxesCombined },
        { href: "#records", label: t.records, icon: Table2 },
      ]
    : [
        { href: "/", label: t.overview, icon: LayoutDashboard },
        ...(session?.permissions.includes("contacts.view")
          ? [
              {
                href: "/contacts",
                label: t.contacts,
                icon: ContactRound,
              },
            ]
          : []),
        { href: "/profile", label: t.profile, icon: UserRound },
      ];
  const [active, setActive] = useState("#overview");
  const [accountOpen, setAccountOpen] = useState(true);
  return (
    <nav aria-label={t.navigation} className="side-nav">
      {!collapsed && <div className="nav-heading">{t.navigation}</div>}
      {links.map(({ href, label, icon: Icon }) => {
        const current = preview ? active === href : pathname === href;
        const link = (
          <Link
            key={href}
            href={href}
            className={`nav-link ${current ? "active" : ""} ${!preview && href === "/profile" ? "account-link" : ""}`}
            aria-label={label}
            aria-current={current ? (preview ? "location" : "page") : undefined}
            onClick={() => {
              if (preview) setActive(href);
              onNavigate?.();
            }}
          >
            <Icon size={20} aria-hidden="true" />
            {!collapsed && <span>{label}</span>}
          </Link>
        );
        if (!preview && href === "/profile" && !collapsed) {
          return (
            <div key={href} className="nav-section">
              <button
                className="nav-heading nav-group"
                aria-expanded={accountOpen}
                onClick={() => setAccountOpen(!accountOpen)}
              >
                {t.account}
                <ChevronDown
                  size={16}
                  className={accountOpen ? "" : "chevron-closed"}
                />
              </button>
              {accountOpen && link}
            </div>
          );
        }
        return collapsed ? (
          <Hint key={href} label={label}>
            {link}
          </Hint>
        ) : (
          link
        );
      })}
    </nav>
  );
}
function Header({
  session,
  toggle,
  collapsed,
  preview,
}: {
  session?: Session;
  toggle: () => void;
  collapsed: boolean;
  preview: boolean;
}) {
  const { t } = usePreferences();
  const router = useRouter();
  const [leaving, setLeaving] = useState(false);
  const [previewProfile, setPreviewProfile] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  async function logout() {
    if (leaving || preview) return;
    setLeaving(true);
    try {
      await postAuth("sign-out", {});
      window.location.replace("/sign-in");
    } catch {
      toast.error(t.network);
      setLeaving(false);
    }
  }
  return (
    <header className="app-header">
      <div className="header-start">
        <span className="desktop-toggle">
          <IconButton
            label={collapsed ? t.expand : t.collapse}
            onClick={toggle}
          >
            {collapsed ? (
              <PanelLeftOpen size={19} />
            ) : (
              <PanelLeftClose size={19} />
            )}
          </IconButton>
        </span>
        <span className="mobile-toggle">
          <Sheet
            title={t.navigation}
            closeLabel={t.close}
            open={mobileOpen}
            onOpenChange={setMobileOpen}
            trigger={
              <IconButton label={t.menu}>
                <Menu size={21} />
              </IconButton>
            }
          >
            <Brand />
            <Navigation
              collapsed={false}
              preview={preview}
              session={session}
              onNavigate={() => setMobileOpen(false)}
            />
          </Sheet>
        </span>
        <span className="header-title">
          {preview ? t.preview : t.workspace}
        </span>
      </div>
      <div className="header-tools">
        <div className="unavailable-tools">
          {[
            { icon: Search, label: t.search },
            { icon: Command, label: t.commands },
            { icon: WandSparkles, label: t.create },
            { icon: Bell, label: t.notifications },
          ].map(({ icon: Icon, label }) => (
            <IconButton
              key={label}
              label={`${label} · ${t.unavailable}`}
              disabled
            >
              <Icon size={18} />
            </IconButton>
          ))}
        </div>
        <PreferenceControls />
        <Dropdown
          trigger={
            <button className="profile-trigger" aria-label={t.profile}>
              <span className="avatar">
                {preview ? "C" : session?.user.name.slice(0, 1)}
              </span>
              <ChevronDown size={15} />
            </button>
          }
        >
          <MenuLabel>
            {preview ? t.preview : <bdi>{session?.user.name}</bdi>}
          </MenuLabel>
          {preview && (
            <MenuItem onSelect={() => setPreviewProfile(true)}>
              <UserRound size={16} />
              {t.profile}
            </MenuItem>
          )}
          {!preview && (
            <>
              <MenuItem onSelect={() => router.push("/profile")}>
                <Settings size={16} />
                {t.profile}
              </MenuItem>
              <MenuItem onSelect={() => void logout()}>
                <LogOut size={16} />
                {t.signOut}
              </MenuItem>
            </>
          )}
        </Dropdown>
      </div>
      {preview && (
        <DialogFrame
          title={t.profile}
          open={previewProfile}
          onOpenChange={setPreviewProfile}
        >
          <p>{t.previewNote}</p>
        </DialogFrame>
      )}
    </header>
  );
}
/** Preview navigation stays local to the development surface. Protected pages require a server session. */
export function AppShell({
  session,
  preview = false,
  children,
}: {
  session?: Session;
  preview?: boolean;
  children: ReactNode;
}) {
  const [collapsed, setCollapsed] = useState(false);
  const { t } = usePreferences();
  return (
    <DataProviders>
      {session && !preview && <SessionMonitor initial={session} />}
      <div className={`app-shell ${collapsed ? "shell-collapsed" : ""}`}>
        <aside className="sidebar">
          <Brand />
          <Navigation
            collapsed={collapsed}
            preview={preview}
            session={session}
          />
          <div className="sidebar-bottom">
            <span className="workspace-indicator" aria-hidden="true" />
            {!collapsed && <span>{preview ? t.preview : t.home}</span>}
          </div>
        </aside>
        <div className="workspace">
          <Header
            session={session}
            preview={preview}
            toggle={() => setCollapsed(!collapsed)}
            collapsed={collapsed}
          />
          <main id="main-content" className="workspace-content">
            {children}
          </main>
        </div>
      </div>
    </DataProviders>
  );
}
