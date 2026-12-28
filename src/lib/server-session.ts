import "server-only";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { requireActor, accessRevision } from "@/server/auth/actor";
import { AppError } from "@/server/errors";
import { cache } from "react";

/** Revalidate the actor at the server boundary on every protected render. */
export const requireWorkspaceSession = cache(async function requireWorkspaceSession() {
  try {
    const { user, actor, expiresAt } = await requireActor(await headers());
    return { user, expiresAt, accessRevision: accessRevision(actor), permissions: [...new Set(actor.grants.map(g => g.permissionKey))].sort() };
  } catch (error) {
    if (error instanceof AppError && error.code === "AUTH_REQUIRED") redirect("/sign-in");
    throw error;
  }
});
