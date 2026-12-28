import "server-only";
import { createHash } from "node:crypto";
import { getDb } from "../db";
import { AppError } from "../errors";
import { loadActor } from "../auth/actor";
import { executeContact, type ContactContext } from "./contacts";
import type { z } from "zod";
import type { contactBulk } from "@/shared/contracts/contacts";

type BulkInput = z.infer<typeof contactBulk>;
const hash = (value: string) => createHash("sha256").update(value).digest("hex");

export async function executeContactBulk(ctx: ContactContext, input: BulkInput) {
  const fingerprint = hash(JSON.stringify(input));
  // Reserve the batch key first. Each record then has its own idempotency key.
  await getDb().$transaction(async db => {
    await db.$queryRaw`SELECT id FROM "Organization" WHERE id = ${ctx.actor.organizationId} FOR UPDATE`;
    const now = new Date();
    const session = await db.session.findFirst({ where: { id: ctx.sessionId, userId: ctx.actor.authUserId, expiresAt: { gt: now },
      createdAt: { gt: new Date(+now - 12 * 3600000) }, lastActiveAt: { gt: new Date(+now - 30 * 60000) } } });
    if (!session) throw new AppError("AUTH_REQUIRED");
    const actor = await loadActor(db, ctx.actor.authUserId);
    if (actor.organizationId !== ctx.actor.organizationId || !actor.grants.some(g =>
      g.permissionKey === "contacts.bulk" && (g.scope === "TEAM" || g.scope === "ORGANIZATION"))) throw new AppError("ACCESS_DENIED");
    const previous = await db.operation.findUnique({ where: { actorId_action_key: { actorId: actor.id, action: "contacts.bulk", key: ctx.key } } });
    if (previous && previous.fingerprint !== fingerprint) throw new AppError("IDEMPOTENCY_CONFLICT");
    if (!previous) {
      await db.operation.create({ data: { actorId: actor.id, action: "contacts.bulk", key: ctx.key, fingerprint, result: { reserved: true } } });
      await db.auditEvent.create({ data: { actorId: actor.id, action: "contacts.bulk", resource: "contacts",
        outcome: "started", requestId: ctx.requestId, metadata: { selected: input.items.length, operation: input.action } } });
    }
  });
  const results: { id: string; outcome: string }[] = [];
  for (const item of input.items) {
    try {
      await executeContact({ ...ctx, bulk: true, key: hash(ctx.key + ":" + item.id) },
        { kind: input.action, id: item.id, data: { expectedVersion: item.expectedVersion } });
      results.push({ id: item.id, outcome: "success" });
    } catch (error) {
      if (!(error instanceof AppError)) throw error;
      if (error.code === "NOT_FOUND" || error.code === "ACCESS_DENIED") results.push({ id: item.id, outcome: "unavailable" });
      else if (error.code === "VERSION_CONFLICT" || error.code === "RULE_VIOLATION") results.push({ id: item.id, outcome: error.code });
      else throw error;
    }
  }
  const successful = results.filter(r => r.outcome === "success").length;
  return { selected: results.length, eligible: results.filter(r => r.outcome !== "unavailable").length,
    successful, failed: results.length - successful, results };
}
