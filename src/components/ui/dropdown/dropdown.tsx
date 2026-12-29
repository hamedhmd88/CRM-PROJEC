"use client";

import * as Menu from "@radix-ui/react-dropdown-menu";
import type { ReactNode } from "react";

export function Dropdown({
  trigger,
  children,
}: {
  trigger: ReactNode;
  children: ReactNode;
}) {
  return (
    <Menu.Root>
      <Menu.Trigger asChild>{trigger}</Menu.Trigger>
      <Menu.Portal>
        <Menu.Content className="dropdown" sideOffset={8} align="end">
          {children}
        </Menu.Content>
      </Menu.Portal>
    </Menu.Root>
  );
}

export const MenuItem = ({
  children,
  onSelect,
}: {
  children: ReactNode;
  onSelect: () => void;
}) => (
  <Menu.Item className="menu-item" onSelect={onSelect}>
    {children}
  </Menu.Item>
);

export const MenuLabel = ({ children }: { children: ReactNode }) => (
  <Menu.Label className="menu-label">{children}</Menu.Label>
);
