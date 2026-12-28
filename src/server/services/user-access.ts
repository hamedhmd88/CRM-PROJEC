import "server-only";
import { createHash } from "node:crypto";
import type { Prisma } from "@prisma/client";
import { getDb } from "../db";
import { AppError } from "../errors";
import { assertRecoveryAuthority } from "./recovery-authority";
import { loadActor } from "../auth/actor";
import { canAccess, canDelegate } from "../authorization";
import { roleAssignmentEligible } from "../permissions/catalog.mjs";

type Command = {
  authUserId: string; sessionId: string; targetId: string; key: string; requestId: string; expectedVersion: number;
};
type Change = { kind: "roles"; roleIds: string[] } | { kind: "status"; status: "ACTIVE" | "SUSPENDED" | "DEACTIVATED" } | { kind: "revoke" };
export async function changeUserAccess(input: Command, change: Change) {
  const action = change.kind === "roles" ? "users.assign_roles" : change.kind === "revoke" ? "users.revoke_sessions" : "users.change_status";
  const fingerprint = createHash("sha256").update(JSON.stringify({
    targetId: input.targetId, expectedVersion: input.expectedVersion,
    change: change.kind === "roles" ? { ...change, roleIds: [...change.roleIds].sort() } : change,
  })).digest("hex");
  return getDb().$transaction(async tx => {
    // All access mutations acquire the same organization lock.
    await tx.$queryRaw`SELECT id FROM "Organization" WHERE id = 'primary' FOR UPDATE`;
    const now = new Date();
    const session = await tx.session.findFirst({ where: {
      id: input.sessionId, userId: input.authUserId, expiresAt: { gt: now },
      createdAt: { gt: new Date(+now - 12 * 3600000) }, lastActiveAt: { gt: new Date(+now - 30 * 60000) },
    } });
    if (!session) throw new AppError("AUTH_REQUIRED");
    const actor = await loadActor(tx, input.authUserId);
    if (!canAccess(actor, action, { organizationId: actor.organizationId }) ||
        (change.kind === "roles" && !canAccess(actor, "roles.assign", { organizationId: actor.organizationId }))) {
      throw new AppError("ACCESS_DENIED");
    }
    const previous = await tx.operation.findUnique({ where: { actorId_action_key: { actorId: actor.id, action, key: input.key } } });
    if (previous) {
      if (previous.fingerprint !== fingerprint) throw new AppError("IDEMPOTENCY_CONFLICT");
      return previous.result;
    }
    const target = await tx.crmUser.findFirst({ where: { id: input.targetId, organizationId: actor.organizationId },
      include: { roles: { include: { role: true } } } });
    if (!target) throw new AppError("NOT_FOUND");
    if (target.id === actor.id || target.roles.some(r => r.role.protected)) throw new AppError("ACCESS_DENIED");
    if (target.version !== input.expectedVersion) throw new AppError("VERSION_CONFLICT");
    if (change.kind === "roles") {
      const roles = await tx.role.findMany({ where: { id: { in: change.roleIds }, organizationId: actor.organizationId }, include: { grants: true, delegations: true } });
      if (roles.length !== change.roleIds.length || roles.some(r => r.protected ||
          r.grants.some(g => !roleAssignmentEligible(g.permissionKey, g.scope)) ||
          r.delegations.some(g => !roleAssignmentEligible(g.permissionKey, g.scope, true) ||
            !r.grants.some(a => a.permissionKey === g.permissionKey && a.scope === g.scope))) ||
          !canDelegate(actor, roles.flatMap(r => [...r.grants, ...r.delegations])) ||
          !canDelegate(actor, target.roles.length ? await currentRoleGrants(tx, target.roles.map(r => r.roleId)) : [])) {
        throw new AppError("ACCESS_DENIED");
      }
      await tx.userRole.deleteMany({ where: { userId: target.id } });
      if (roles.length) await tx.userRole.createMany({ data: roles.map(r => ({ userId: target.id, roleId: r.id })) });
    } else if (change.kind === "revoke") {
      if (!canDelegate(actor, await currentRoleGrants(tx, target.roles.map(r => r.roleId)))) throw new AppError("ACCESS_DENIED");
      await tx.session.deleteMany({ where: { userId: target.authUserId } });
    } else {
      if (!canDelegate(actor, await currentRoleGrants(tx, target.roles.map(r => r.roleId)))) throw new AppError("ACCESS_DENIED");
      const allowed = (target.status === "ACTIVE" && change.status !== "ACTIVE") ||
        (target.status === "SUSPENDED" && (change.status === "ACTIVE" || change.status === "DEACTIVATED"));
      if (!allowed) throw new AppError("RULE_VIOLATION");
      if (change.status !== "ACTIVE") await tx.session.deleteMany({ where: { userId: target.authUserId } });
    }
    const updated = await tx.crmUser.update({ where: { id: target.id }, data: {
      version: { increment: 1 }, ...(change.kind === "status" ? { status: change.status } : {}),
    } });
    await assertRecoveryAuthority(tx, actor.organizationId);
    const result = { id: updated.id, version: updated.version };
    await tx.auditEvent.create({ data: { actorId: actor.id, action, resource: "users", resourceId: target.id,
      outcome: "success", requestId: input.requestId, metadata: { version: updated.version } } });
    await tx.operation.create({ data: { actorId: actor.id, action, key: input.key, fingerprint, result } });
    return result;
  }, { timeout: 10000 });
}
async function currentRoleGrants(tx: Prisma.TransactionClient, ids: string[]) {
  const roles = await tx.role.findMany({ where: { id: { in: ids } }, include: { grants: true, delegations: true } });
  return roles.flatMap(r => [...r.grants, ...r.delegations]);
}
