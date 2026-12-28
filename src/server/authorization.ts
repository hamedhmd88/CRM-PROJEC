import type { GrantScope } from "@prisma/client";

export type Grant = { permissionKey: string; scope: GrantScope };
export type Actor = {
  id: string; authUserId: string; organizationId: string; teamIds: string[];
  grants: Grant[]; delegations: Grant[];
};
export type RecordScope = {
  organizationId: string; ownerId?: string | null; assignedUserIds?: readonly string[]; teamId?: string | null;
};
export function canAccess(actor: Actor, permission: string, record: RecordScope) {
  if (actor.organizationId !== record.organizationId) return false;
  return actor.grants.some(g => g.permissionKey === permission && (
    g.scope === "ORGANIZATION" ||
    (g.scope === "OWN" && record.ownerId === actor.id) ||
    (g.scope === "ASSIGNED" && record.assignedUserIds?.includes(actor.id)) ||
    (g.scope === "TEAM" && !!record.teamId && actor.teamIds.includes(record.teamId))
  ));
}
export function canDelegate(actor: Actor, grants: Grant[]) {
  return grants.every(g => actor.delegations.some(d => d.permissionKey === g.permissionKey && d.scope === g.scope));
}
