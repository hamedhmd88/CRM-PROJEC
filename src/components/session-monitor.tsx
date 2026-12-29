"use client";

import { useEffect, useRef } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { ApiFailure, getSession, type Session } from "@/lib/api-client";
import { queryKeys } from "./data-providers";

/** Recheck access on focus and periodically. Clear cached data when permissions change. */
export function SessionMonitor({ initial }: { initial: Session }) {
  const client = useQueryClient();
  const router = useRouter();
  const userId = useRef(initial.user.id);
  const previous = useRef(
    JSON.stringify([initial.permissions, initial.accessRevision]),
  );
  const query = useQuery({
    queryKey: queryKeys.session,
    queryFn: ({ signal }) => getSession(signal),
    initialData: initial,
    refetchInterval: 60_000,
  });
  useEffect(() => {
    if (
      query.error instanceof ApiFailure &&
      [401, 403].includes(query.error.status)
    ) {
      client.clear();
      window.location.replace("/sign-in");
    }
  }, [query.error, client]);
  useEffect(() => {
    if (!query.data) return;
    // Another tab can replace the cookie with a session for a different account.
    if (query.data.user.id !== userId.current) {
      client.clear();
      window.location.replace("/");
      return;
    }
    const current = JSON.stringify([
      query.data.permissions,
      query.data.accessRevision,
    ]);
    if (current !== previous.current) {
      previous.current = current;
      client.removeQueries({ predicate: (q) => q.queryKey[0] !== "session" });
      router.refresh();
    }
  }, [query.data, client, router]);
  return null;
}
