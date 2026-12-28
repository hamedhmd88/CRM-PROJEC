import "server-only";
import type { Prisma } from "@prisma/client";
import { getDb } from "../db";
import { AppError } from "../errors";
import { getAuth } from "./provider";
import type { Actor } from "../authorization";
import { createHash } from "node:crypto";
import { permissionEligible } from "../permissions/catalog.mjs";

/** Changes when effective scope changes, including changes to team membership. */
export function accessRevision(actor: Actor) {
  const grants = actor.grants.map(g => g.permissionKey + ":" + g.scope).sort();
  return createHash("sha256").update(JSON.stringify([actor.id, actor.organizationId, grants, [...actor.teamIds].sort()])).digest("hex");
}

type Database = Prisma.TransactionClient;
export async function loadActor(db: Database, authUserId: string): Promise<Actor> {
  const user = await db.crmUser.findUnique({
    where: { authUserId },
    include: { memberships: { include: { team: true } }, roles: { include: { role: {
      include: { grants: true, delegations: true },
    } } } },
  });
  if (!user || user.status !== "ACTIVE") throw new AppError("AUTH_REQUIRED");
  const roles = user.roles.map(r => r.role).filter(r => r.organizationId === user.organizationId);
  const grants = roles.flatMap(r => r.grants).filter(g => permissionEligible(g.permissionKey, g.scope));
  // Delegation is independently granted and does not imply execution authority.
  const delegations = roles.flatMap(r => r.delegations).filter(g => permissionEligible(g.permissionKey, g.scope, true));
  return {
    id: user.id, authUserId, organizationId: user.organizationId,
    teamIds: user.memberships.filter(m => m.team.active && m.team.organizationId === user.organizationId).map(m => m.teamId),
    grants, delegations,
  };
}
export async function requireActor(headers: Headers) {
  const session = await getAuth().api.getSession({ headers, query: { disableCookieCache: true, disableRefresh: true } });
  if (!session) throw new AppError("AUTH_REQUIRED");
  const db = getDb();
  const now = new Date();
  const valid = {
    id: session.session.id, userId: session.user.id, expiresAt: { gt: now },
    createdAt: { gt: new Date(now.getTime() - 12 * 3600000) },
    lastActiveAt: { gt: new Date(now.getTime() - 30 * 60000) },
  };
  const touched = await db.session.updateMany({ where: valid, data: { lastActiveAt: now } });
  if (touched.count !== 1) throw new AppError("AUTH_REQUIRED");
  const actor = await loadActor(db, session.user.id);
  return { actor, sessionId: session.session.id, user: { id: actor.id, name: session.user.name, email: session.user.email },
    expiresAt: session.session.expiresAt.toISOString() };
}
