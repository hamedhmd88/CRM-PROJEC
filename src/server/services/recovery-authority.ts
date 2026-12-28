import "server-only";
import type { Prisma } from "@prisma/client";
import { hasRecoveryAuthority } from "../recovery-policy.mjs";
import { AppError } from "../errors";

export async function assertRecoveryAuthority(tx: Prisma.TransactionClient, organizationId: string) {
  const users = await tx.crmUser.findMany({
    where: { organizationId, status: "ACTIVE",
      authUser: { accounts: { some: { providerId: "credential", password: { not: null } } } } },
    select: { roles: { select: { role: { select: {
      organizationId: true, grants: true, delegations: true,
    } } } } },
  });
  const found = users.some(user => {
    const roles = user.roles.map(r => r.role).filter(r => r.organizationId === organizationId);
    return hasRecoveryAuthority(roles.flatMap(r => r.grants), roles.flatMap(r => r.delegations));
  });
  if (!found) throw new AppError("RULE_VIOLATION");
}
