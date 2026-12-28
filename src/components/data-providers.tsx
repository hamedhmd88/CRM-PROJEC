"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState, type ReactNode } from "react";
import { Toaster } from "sonner";
import { ApiFailure } from "@/lib/api-client";
import { usePreferences } from "./providers";

/** The client lives only in this browser tree and is discarded on sign-out. */
export function DataProviders({ children }: { children: ReactNode }) {
  const [client] = useState(() => new QueryClient({ defaultOptions: { queries: {
    staleTime: 30_000, retry: (count, error) => count < 1 && error instanceof ApiFailure && error.status >= 500,
  }, mutations: { retry: false } } }));
  const { theme, locale, t } = usePreferences();
  return <QueryClientProvider client={client}>{children}<Toaster theme={theme} dir={locale === "fa-IR" ? "rtl" : "ltr"}
    closeButton position={locale === "fa-IR" ? "bottom-left" : "bottom-right"} toastOptions={{ className: "crm-toast", closeButtonAriaLabel: t.dismiss }} /></QueryClientProvider>;
}
export const queryKeys = { session: ["session"] as const };
