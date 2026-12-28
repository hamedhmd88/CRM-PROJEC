import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { randomUUID, randomBytes } from "node:crypto";
import { getDb } from "../../src/server/db";
import { loadActor } from "../../src/server/auth/actor";
import { executeContact, listContacts, contactDetail } from "../../src/server/services/contacts";
import { executeContactBulk } from "../../src/server/services/contact-bulk";
import { contactList } from "../../src/shared/contracts/contacts";
import type { Actor } from "../../src/server/authorization";

const enabled = process.env.CRM_INTEGRATION === "1";
if (enabled) Object.assign(process.env, {
  BETTER_AUTH_SECRET: randomBytes(48).toString("base64url"), BETTER_AUTH_URL: "http://localhost:3000",
  APP_URL: "http://localhost:3000", TRUSTED_ORIGINS: "http://localhost:3000",
  SMTP_HOST: "127.0.0.1", SMTP_PORT: "1025", MAIL_FROM: "crm@example.test", LOG_LEVEL: "error",
});
describe.skipIf(!enabled)("Contacts PostgreSQL boundaries", () => {
  const db = () => getDb();
  const suffix = randomUUID();
  const authIds: string[] = [], userIds: string[] = [], roleIds: string[] = [], companyIds: string[] = [];
  let actor: Actor, limited: Actor, sessionId: string, limitedSession: string;
  let contactId: string;
  const keys = ["contacts.view", "contacts.create", "contacts.update", "contacts.archive", "contacts.restore",
    "contacts.assign_owner", "contacts.assign", "contacts.associate_company", "contacts.manage_notes", "contacts.detect_duplicates", "contacts.bulk", "companies.view"];
  async function identity(label: string, scope: "OWN" | "ORGANIZATION") {
    const auth = await db().user.create({ data: { id: randomUUID(), email: label + suffix + "@example.test", name: label, emailVerified: true } });
    authIds.push(auth.id);
    const user = await db().crmUser.create({ data: { authUserId: auth.id, organizationId: "primary", status: "ACTIVE" } });
    userIds.push(user.id);
    const granted = scope === "OWN" ? ["contacts.view", "contacts.update", "contacts.detect_duplicates"] : keys;
    for (const key of granted) await db().permission.upsert({ where: { key }, create: { key }, update: {} });
    const role = await db().role.create({ data: { organizationId: "primary", key: label + suffix, name: label,
      grants: { create: granted.map(permissionKey => ({ permissionKey, scope })) },
      delegations: { create: scope === "ORGANIZATION" ? ["contacts.assign_owner", "contacts.assign"].map(permissionKey => ({ permissionKey, scope })) : [] } } });
    roleIds.push(role.id);
    await db().userRole.create({ data: { userId: user.id, roleId: role.id } });
    const session = await db().session.create({ data: { id: randomUUID(), token: randomUUID(), userId: auth.id, expiresAt: new Date(Date.now() + 3600000) } });
    return { actor: await loadActor(db(), auth.id), sessionId: session.id };
  }
  beforeAll(async () => {
    await db().organization.upsert({ where: { id: "primary" }, create: { id: "primary", name: "Test" }, update: {} });
    const a = await identity("contacts-admin", "ORGANIZATION"); actor = a.actor; sessionId = a.sessionId;
    const b = await identity("contacts-limited", "OWN"); limited = b.actor; limitedSession = b.sessionId;
  }, 30000);
  afterAll(async () => {
    if (!enabled) return;
    try {
      await db().$transaction(async tx => {
        await tx.contactNoteRevision.deleteMany({ where: { note: { authorId: { in: userIds } } } });
        await tx.contactNote.deleteMany({ where: { authorId: { in: userIds } } });
        const contacts = await tx.contact.findMany({ where: { ownerId: { in: userIds } }, select: { id: true } });
        const ids = contacts.map(c => c.id);
        await tx.contactCompanyLink.deleteMany({ where: { contactId: { in: ids } } });
        await tx.contact.deleteMany({ where: { id: { in: ids } } });
        await tx.company.deleteMany({ where: { id: { in: companyIds } } });
        await tx.operation.deleteMany({ where: { actorId: { in: userIds } } });
        await tx.auditEvent.deleteMany({ where: { actorId: { in: userIds } } });
        await tx.userRole.deleteMany({ where: { userId: { in: userIds } } });
        await tx.roleGrant.deleteMany({ where: { roleId: { in: roleIds } } });
        await tx.delegationGrant.deleteMany({ where: { roleId: { in: roleIds } } });
        await tx.role.deleteMany({ where: { id: { in: roleIds } } });
        await tx.crmUser.deleteMany({ where: { id: { in: userIds } } });
        await tx.user.deleteMany({ where: { id: { in: authIds } } });
      });
    } finally { await db().$disconnect(); }
  });
  function context(a = actor, sid = sessionId, key = randomUUID()) { return { actor: a, sessionId: sid, key, requestId: randomUUID() }; }
  it("creates once, rejects key reuse, and hides out-of-scope records", async () => {
    const ctx = context();
    const action = { kind: "create" as const, data: { displayName: "Contact " + suffix, email: suffix + "@example.test" } };
    const result = await executeContact(ctx, action) as { id: string; version: number };
    contactId = result.id;
    expect(await executeContact(ctx, action)).toEqual(result);
    await expect(executeContact(ctx, { ...action, data: { displayName: "Changed" } })).rejects.toMatchObject({ code: "IDEMPOTENCY_CONFLICT" });
    await expect(contactDetail(limited, contactId)).rejects.toMatchObject({ code: "NOT_FOUND" });
    const list = await listContacts(limited, contactList.parse({ search: suffix }));
    expect(list.items).toHaveLength(0);
    await expect(executeContact(context(limited, limitedSession), { kind: "update", id: contactId,
      data: { expectedVersion: 1, displayName: "Forbidden" } })).rejects.toMatchObject({ code: "NOT_FOUND" });
  });
  it("warns about authorized duplicates and records explicit overrides", async () => {
    await expect(executeContact(context(), { kind: "create", data: { displayName: "Contact " + suffix, email: suffix + "@example.test" } }))
      .rejects.toMatchObject({ code: "RULE_VIOLATION", matches: [{ id: contactId }] });
    const result = await executeContact(context(), { kind: "create", data: { displayName: "Contact " + suffix, email: suffix + "@example.test", duplicateReason: "Separate person" } });
    expect(result).toHaveProperty("id");
  });
  it("enforces versions, lifecycle and audit", async () => {
    await executeContact(context(), { kind: "manage-notes", id: contactId, data: { expectedVersion: 1, body: "Synthetic note" } });
    const note = await db().contactNote.findFirstOrThrow({ where: { contactId } });
    await executeContact(context(), { kind: "manage-notes", id: contactId, data: { expectedVersion: 2, noteId: note.id, body: "Edited note" } });
    expect(await db().contactNoteRevision.findFirst({ where: { noteId: note.id } })).toMatchObject({ body: "Synthetic note", editorId: actor.id });
    await expect(executeContact(context(), { kind: "archive", id: contactId, data: { expectedVersion: 1 } }))
      .rejects.toMatchObject({ code: "VERSION_CONFLICT" });
    await executeContact(context(), { kind: "archive", id: contactId, data: { expectedVersion: 3 } });
    await expect(executeContact(context(), { kind: "update", id: contactId, data: { expectedVersion: 4, city: "Test" } }))
      .rejects.toMatchObject({ code: "RULE_VIOLATION" });
    await executeContact(context(), { kind: "restore", id: contactId, data: { expectedVersion: 4 } });
    expect(await db().auditEvent.count({ where: { resourceId: contactId } })).toBeGreaterThanOrEqual(4);
  });
  it("rejects revoked sessions and cursors bound to another actor", async () => {
    const page = await listContacts(actor, contactList.parse({ search: suffix, limit: 1 }));
    expect(page.page.nextCursor).toBeTruthy();
    await expect(listContacts(limited, contactList.parse({ search: suffix, limit: 1, cursor: page.page.nextCursor })))
      .rejects.toMatchObject({ code: "INVALID_INPUT" });
    await expect(executeContact(context(actor, "missing"), { kind: "archive", id: contactId, data: { expectedVersion: 5 } }))
      .rejects.toMatchObject({ code: "AUTH_REQUIRED" });
  });
  it("reconciles independent bulk outcomes without repeating successful changes", async () => {
    const ctx = context();
    const input = { action: "archive" as const, items: [{ id: contactId, expectedVersion: 5 }, { id: "missing", expectedVersion: 1 }] };
    const result = await executeContactBulk(ctx, input);
    expect(result).toMatchObject({ selected: 2, eligible: 1, successful: 1, failed: 1 });
    expect(await executeContactBulk(ctx, input)).toEqual(result);
    await expect(executeContactBulk(ctx, { ...input, items: input.items.slice(0, 1) })).rejects.toMatchObject({ code: "IDEMPOTENCY_CONFLICT" });
    await expect(executeContactBulk(context(limited, limitedSession), input)).rejects.toMatchObject({ code: "ACCESS_DENIED" });
  });
  it("preserves company history and independently checks transfer destinations", async () => {
    const company = await db().company.create({ data: { organizationId: "primary", displayName: "Synthetic " + suffix, ownerId: actor.id } });
    companyIds.push(company.id);
    const created = await executeContact(context(), { kind: "create", data: { displayName: "Transfer " + suffix, companyId: company.id } }) as { id: string };
    await executeContact(context(), { kind: "assign", id: created.id, data: { expectedVersion: 1, assignedUserId: limited.id, reason: "Test assignment" } });
    await executeContact(context(), { kind: "assign-owner", id: created.id, data: { expectedVersion: 2, ownerId: limited.id, teamId: null, reason: "Test transfer" } });
    const transferred = await db().contact.findUniqueOrThrow({ where: { id: created.id } });
    expect(transferred).toMatchObject({ ownerId: limited.id, assignedUserId: limited.id });
    await executeContact(context(), { kind: "associate-company", id: created.id, data: { expectedVersion: 3, companyId: null, reason: "Detach" } });
    expect(await db().contactCompanyLink.findFirst({ where: { contactId: created.id } })).toMatchObject({ companyId: company.id });
    expect((await db().contactCompanyLink.findFirstOrThrow({ where: { contactId: created.id } })).endAt).toBeTruthy();
    await expect(executeContact(context(), { kind: "assign-owner", id: created.id,
      data: { expectedVersion: 4, ownerId: "inactive-or-missing", reason: "Invalid" } })).rejects.toMatchObject({ code: "RULE_VIOLATION" });
  });
  it("does not reveal matching contacts outside the detection and view scopes", async () => {
    const own = await db().contact.create({ data: { organizationId: "primary", ownerId: limited.id,
      displayName: "Own " + suffix, nameKey: "own " + suffix, email: suffix + "@example.test", emailKey: suffix + "@example.test" } });
    const result = await executeContact(context(limited, limitedSession), { kind: "detect-duplicates", id: own.id, data: { expectedVersion: 1 } });
    expect(result).toMatchObject({ matches: [] });
  });
});
