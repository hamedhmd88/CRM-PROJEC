"use client";

import type { ReactNode } from "react";

/** Presentation only. Every protected operation must independently authorize on the server. */
export function PermissionGate({
  permissions,
  require: key,
  children,
}: {
  permissions: readonly string[];
  require: string;
  children: ReactNode;
}) {
  return permissions.includes(key) ? children : null;
}
