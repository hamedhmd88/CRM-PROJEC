"use client";

import * as Dialog from "@radix-ui/react-dialog";
import * as Menu from "@radix-ui/react-dropdown-menu";
import * as Tooltip from "@radix-ui/react-tooltip";
import type { ReactNode } from "react";
import { usePreferences } from "@/components/providers";

/** Radix owns focus trapping, escape handling and focus restoration for overlays. */
export function Sheet({ trigger, title, closeLabel, children }: { trigger: ReactNode; title: string; closeLabel: string; children: ReactNode }) {
  return <Dialog.Root><Dialog.Trigger asChild>{trigger}</Dialog.Trigger><Dialog.Portal>
    <Dialog.Overlay className="overlay" /><Dialog.Content className="sheet">
      <Dialog.Title className="sr-only">{title}</Dialog.Title><Dialog.Description className="sr-only">{title}</Dialog.Description>
      <Dialog.Close className="sheet-close" aria-label={closeLabel}>×</Dialog.Close>{children}
    </Dialog.Content>
  </Dialog.Portal></Dialog.Root>;
}
export function Dropdown({ trigger, children }: { trigger: ReactNode; children: ReactNode }) {
  return <Menu.Root><Menu.Trigger asChild>{trigger}</Menu.Trigger><Menu.Portal>
    <Menu.Content className="dropdown" sideOffset={8} align="end">{children}</Menu.Content>
  </Menu.Portal></Menu.Root>;
}
export const MenuItem = ({ children, onSelect }: { children: ReactNode; onSelect: () => void }) =>
  <Menu.Item className="menu-item" onSelect={onSelect}>{children}</Menu.Item>;
export const MenuLabel = ({ children }: { children: ReactNode }) => <Menu.Label className="menu-label">{children}</Menu.Label>;
export function Hint({ children, label }: { children: ReactNode; label: string }) {
  return <Tooltip.Provider><Tooltip.Root><Tooltip.Trigger asChild>{children}</Tooltip.Trigger>
    <Tooltip.Portal><Tooltip.Content className="tooltip" sideOffset={5}>{label}</Tooltip.Content></Tooltip.Portal>
  </Tooltip.Root></Tooltip.Provider>;
}
export function DialogFrame({ trigger, title, children }: { trigger: ReactNode; title: string; children: ReactNode }) {
  const { t } = usePreferences();
  return <Dialog.Root><Dialog.Trigger asChild>{trigger}</Dialog.Trigger><Dialog.Portal>
    <Dialog.Overlay className="overlay" /><Dialog.Content className="dialog">
      <Dialog.Title>{title}</Dialog.Title><Dialog.Description className="sr-only">{title}</Dialog.Description>
      <Dialog.Close className="sheet-close" aria-label={t.close}>×</Dialog.Close>{children}
    </Dialog.Content></Dialog.Portal></Dialog.Root>;
}
