"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState, type ReactNode } from "react";
import { LoginFeedback } from "@/features/auth/components/login-feedback/login-feedback";
import { ApiFailure } from "@/lib/api-client";

/** The client lives only in this browser tree and is discarded on sign-out. */
export function DataProviders({ children }: { children: ReactNode }) {
  const [client] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 30_000,
            retry: (count, error) =>
              count < 1 && error instanceof ApiFailure && error.status >= 500,
          },
          mutations: { retry: false },
        },
      }),
  );
  return (
    <QueryClientProvider client={client}>
      {children}
      <LoginFeedback workspace />
    </QueryClientProvider>
  );
}
export const queryKeys = { session: ["session"] as const };
