import "server-only";
import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import type { Contact, Prisma } from "@prisma/client";
import { getEnv } from "@/config/env";
import { contactNameKey, contactPhoneKey, type ContactCreate, type ContactPatch, type ContactList } from "@/shared/contracts/contacts";
import { getDb } from "../db";
import { AppError } from "../errors";
import { loadActor } from "../auth/actor";
import { canAccess, canDelegate, type Actor, type RecordScope } from "../authorization";

type Db = Prisma.TransactionClient;
export type ContactContext = { actor: Actor; sessionId: string; key: string; requestId: string; bulk?: boolean };
export type ContactAction =
  | { kind: "create"; data: ContactCreate }
  | { kind: "update"; id: string; data: ContactPatch }
  | { kind: "archive" | "restore"; id: string; data: { expectedVersion: number } }
  | { kind: "assign-owner"; id: string; data: { expectedVersion: number; ownerId: string; teamId?: string | null; reason: string } }
  | { kind: "assign"; id: string; data: { expectedVersion: number; assignedUserId: string | null; reason: string } }
  | { kind: "associate-company"; id: string; data: { expectedVersion: number; companyId: string | null; reason: string } }
  | { kind: "manage-notes"; id: string; data: { expectedVersion: number; body: string; noteId?: string } }
  | { kind: "detect-duplicates"; id: string; data: { expectedVersion: number } };

const permissions = {
  create: "contacts.create", update: "contacts.update", archive: "contacts.archive", restore: "contacts.restore",
  "assign-owner": "contacts.assign_owner", assign: "contacts.assign", "associate-company": "contacts.associate_company",
  "manage-notes": "contacts.manage_notes", "detect-duplicates": "contacts.detect_duplicates",
} as const;
function scope(c: Contact) {
  return { organizationId: c.organizationId, ownerId: c.ownerId, assignedUserIds: c.assignedUserId ? [c.assignedUserId] : [], teamId: c.teamId };
}
function requireAccess(actor: Actor, permission: string, c: Contact) {
  if (!canAccess(actor, permission, scope(c))) throw new AppError("NOT_FOUND");
}
// Each permission gets its own database predicate. Filtering happens before pagination.
export function scopedWhere(actor: Actor, permission: string): Prisma.ContactWhereInput {
  const scopes = actor.grants.filter(g => g.permissionKey === permission).map(g => {
    switch (g.scope) {
      case "ORGANIZATION": return {};
      case "OWN": return { ownerId: actor.id };
      case "ASSIGNED": return { assignedUserId: actor.id };
      case "TEAM": return { teamId: { in: actor.teamIds } };
    }
  });
  return { organizationId: actor.organizationId, OR: scopes.length ? scopes : [{ id: { in: [] } }] };
}
function publicContact(c: Contact) {
  const { nameKey: _name, emailKey: _email, phoneKey: _phone, ...rest } = c;
  void _name; void _email; void _phone;
  return rest;
}
async function findContact(db: Db, actor: Actor, id: string) {
  const c = await db.contact.findFirst({ where: { id, organizationId: actor.organizationId } });
  if (!c) throw new AppError("NOT_FOUND");
  return c;
}
export async function contactDetail(actor: Actor, id: string) {
  const db = getDb();
  const c = await findContact(db, actor, id);
  requireAccess(actor, "contacts.view", c);
  const links = await db.contactCompanyLink.findMany({ where: { organizationId: actor.organizationId, contactId: id, endAt: null, primary: true }, include: { company: true } });
  const company = links[0]?.company;
  const visibleCompany = company && canAccess(actor, "companies.view", { organizationId: company.organizationId, ownerId: company.ownerId,
    assignedUserIds: company.assignedUserId ? [company.assignedUserId] : [], teamId: company.teamId });
  const notes = canAccess(actor, "contacts.manage_notes", scope(c))
    ? await db.contactNote.findMany({ where: { organizationId: actor.organizationId, contactId: id }, include: { revisions: { orderBy: { version: "desc" } } }, orderBy: [{ createdAt: "desc" }, { id: "desc" }], take: 100 }) : [];
  return { ...publicContact(c), company: visibleCompany ? { id: company.id, displayName: company.displayName } : null, notes };
}
function sign(value: string) { return createHmac("sha256", getEnv().BETTER_AUTH_SECRET).update(value).digest("base64url"); }
function encodeCursor(value: object) {
  const body = Buffer.from(JSON.stringify(value)).toString("base64url");
  return body + "." + sign(body);
}
function decodeCursor(cursor: string, binding: string): { id: string; value: string } {
  try {
    const [body, mac, extra] = cursor.split(".");
    const expected = sign(body);
    if (extra || !mac || mac.length !== expected.length || !timingSafeEqual(Buffer.from(mac), Buffer.from(expected))) throw Error();
    const data = JSON.parse(Buffer.from(body, "base64url").toString("utf8"));
    if (data.binding !== binding || typeof data.id !== "string" || typeof data.value !== "string") throw Error();
    return data;
  } catch { throw new AppError("INVALID_INPUT"); }
}
export async function listContacts(actor: Actor, query: ContactList) {
  if (!actor.grants.some(g => g.permissionKey === "contacts.view")) throw new AppError("ACCESS_DENIED");
  const { cursor, limit, sort, search, state, ownerId, assignedUserId, teamId, country } = query;
  const binding = createHash("sha256").update(JSON.stringify([actor.id, actor.organizationId, actor.grants, [...actor.teamIds].sort(), sort, search, state, ownerId, assignedUserId, teamId, country])).digest("hex");
  const desc = sort.startsWith("-");
  const field = sort.replace(/^-/, "") === "name" ? "nameKey" : sort.replace(/^-/, "") as "createdAt" | "updatedAt";
  const direction = desc ? "desc" : "asc";
  const clauses: Prisma.ContactWhereInput[] = [scopedWhere(actor, "contacts.view")];
  if (state !== "ALL") clauses.push({ state });
  if (ownerId) clauses.push({ ownerId });
  if (assignedUserId) clauses.push({ assignedUserId });
  if (teamId) clauses.push({ teamId });
  if (country) clauses.push({ country: { equals: country, mode: "insensitive" } });
  if (search) {
    const phone = contactPhoneKey(search);
    clauses.push({ OR: [{ nameKey: { contains: contactNameKey(search) } }, { emailKey: { contains: search.toLowerCase() } },
      ...(phone && phone.length >= 3 ? [{ phoneKey: { contains: phone } }] : [])] });
  }
  if (cursor) {
    const c = decodeCursor(cursor, binding);
    const value = field === "nameKey" ? c.value : new Date(c.value);
    if (value instanceof Date && Number.isNaN(+value)) throw new AppError("INVALID_INPUT");
    const op = desc ? "lt" : "gt";
    clauses.push({ OR: [{ [field]: { [op]: value } }, { [field]: value, id: { [op]: c.id } }] });
  }
  const rows = await getDb().contact.findMany({ where: { AND: clauses }, orderBy: [{ [field]: direction }, { id: direction }], take: limit + 1 });
  const hasMore = rows.length > limit;
  const items = rows.slice(0, limit);
  const last = items.at(-1);
  const value = last && (field === "nameKey" ? last.nameKey : last[field].toISOString());
  return { items: items.map(publicContact), page: { hasMore, nextCursor: hasMore && last && value ? encodeCursor({ binding, id: last.id, value }) : null } };
}
async function validateDestination(db: Db, actor: Actor, ownerId: string, assignedUserId: string | null, teamId: string | null) {
  const ids = [...new Set([ownerId, ...(assignedUserId ? [assignedUserId] : [])])];
  const users = await db.crmUser.findMany({ where: { id: { in: ids }, organizationId: actor.organizationId, status: "ACTIVE" } });
  if (users.length !== ids.length) throw new AppError("RULE_VIOLATION");
  if (teamId) {
    const team = await db.team.findFirst({ where: { id: teamId, organizationId: actor.organizationId, active: true } });
    const member = await db.teamMember.findUnique({ where: { userId_teamId: { userId: ownerId, teamId } } });
    if (!team || !member) throw new AppError("RULE_VIOLATION");
  }
}
function requireDelegation(actor: Actor, permission: string, record: RecordScope) {
  // Delegation must cover the same scope as an applicable action grant.
  const allowed = actor.grants.some(g => g.permissionKey === permission && canDelegate(actor, [g]) &&
    canAccess({ ...actor, grants: [g] }, permission, record));
  if (!allowed) throw new AppError("ACCESS_DENIED");
}
async function duplicates(db: Db, actor: Actor, c: { displayName: string; email?: string | null; phone?: string | null }, exclude?: string, companyId?: string | null) {
  if (!actor.grants.some(g => g.permissionKey === "contacts.detect_duplicates")) return [];
  const emailKey = c.email?.trim().toLowerCase();
  const phoneKey = contactPhoneKey(c.phone);
  const signals: Prisma.ContactWhereInput[] = [
    ...(emailKey ? [{ emailKey }] : []), ...(phoneKey ? [{ phoneKey }] : []),
    ...(companyId ? [{ nameKey: contactNameKey(c.displayName), links: { some: { companyId, primary: true, endAt: null } } }] : []),
  ];
  if (!signals.length) return [];
  const rows = await db.contact.findMany({ where: { AND: [scopedWhere(actor, "contacts.detect_duplicates"), scopedWhere(actor, "contacts.view"),
    ...(exclude ? [{ id: { not: exclude } }] : []),
    { OR: signals }] },
    select: { id: true, displayName: true, emailKey: true, phoneKey: true, nameKey: true, state: true }, orderBy: { id: "asc" }, take: 20 });
  return rows.map(r => ({ id: r.id, displayName: r.displayName, state: r.state,
    match: (emailKey && r.emailKey === emailKey) || (phoneKey && r.phoneKey === phoneKey) ? "exact" : "name" }));
}
async function linkCompany(db: Db, actor: Actor, id: string, companyId: string | null) {
  if (companyId) {
    const company = await db.company.findFirst({ where: { id: companyId, organizationId: actor.organizationId, state: "ACTIVE" } });
    if (!company || !canAccess(actor, "companies.view", { organizationId: company.organizationId, ownerId: company.ownerId,
      assignedUserIds: company.assignedUserId ? [company.assignedUserId] : [], teamId: company.teamId })) throw new AppError("NOT_FOUND");
  }
  const now = new Date();
  await db.contactCompanyLink.updateMany({ where: { organizationId: actor.organizationId, contactId: id, primary: true, endAt: null }, data: { endAt: now } });
  if (companyId) await db.contactCompanyLink.create({ data: { organizationId: actor.organizationId, contactId: id, companyId, startAt: now } });
}
async function visibleCompanyId(db: Db, actor: Actor, contactId: string) {
  const link = await db.contactCompanyLink.findFirst({ where: { organizationId: actor.organizationId, contactId, primary: true, endAt: null }, include: { company: true } });
  if (!link) return null;
  const c = link.company;
  return canAccess(actor, "companies.view", { organizationId: c.organizationId, ownerId: c.ownerId,
    assignedUserIds: c.assignedUserId ? [c.assignedUserId] : [], teamId: c.teamId }) ? c.id : null;
}
export async function executeContact(ctx: ContactContext, action: ContactAction) {
  const permission = permissions[action.kind];
  const fingerprint = createHash("sha256").update(JSON.stringify(action)).digest("hex");
  return getDb().$transaction(async db => {
    // Serialize writes with access changes and revalidate the session under the same lock.
    await db.$queryRaw`SELECT id FROM "Organization" WHERE id = ${ctx.actor.organizationId} FOR UPDATE`;
    const now = new Date();
    const session = await db.session.findFirst({ where: { id: ctx.sessionId, userId: ctx.actor.authUserId, expiresAt: { gt: now },
      createdAt: { gt: new Date(+now - 12 * 3600000) }, lastActiveAt: { gt: new Date(+now - 30 * 60000) } } });
    if (!session) throw new AppError("AUTH_REQUIRED");
    const actor = await loadActor(db, ctx.actor.authUserId);
    if (actor.organizationId !== ctx.actor.organizationId) throw new AppError("ACCESS_DENIED");
    let existing: Contact | null = null;
    if (action.kind !== "create") {
      existing = await findContact(db, actor, action.id);
      requireAccess(actor, permission, existing);
      if (action.kind === "manage-notes" || action.kind === "detect-duplicates") requireAccess(actor, "contacts.view", existing);
      if (ctx.bulk && !canAccess({ ...actor, grants: actor.grants.filter(g => g.scope === "TEAM" || g.scope === "ORGANIZATION") },
        "contacts.bulk", scope(existing))) throw new AppError("NOT_FOUND");
    } else if (!actor.grants.some(g => g.permissionKey === permission && (g.scope === "ORGANIZATION" || g.scope === "TEAM"))) {
      throw new AppError("ACCESS_DENIED");
    }
    const previous = await db.operation.findUnique({ where: { actorId_action_key: { actorId: actor.id, action: permission, key: ctx.key } } });
    if (previous) {
      if (previous.fingerprint !== fingerprint) throw new AppError("IDEMPOTENCY_CONFLICT");
      return previous.result;
    }
    if (existing && action.kind !== "create" && existing.version !== action.data.expectedVersion) throw new AppError("VERSION_CONFLICT");
    if (existing?.state === "ARCHIVED" && action.kind !== "restore" && action.kind !== "detect-duplicates") throw new AppError("RULE_VIOLATION");
    let id = existing?.id;
    let version = existing?.version ?? 0;
    let metadata: Prisma.InputJsonObject = {};
    if (action.kind === "create" || action.kind === "update") {
      const data = action.data;
      const name = data.displayName ?? existing!.displayName;
      const email = data.email === undefined ? existing?.email : data.email;
      const phone = data.phone === undefined ? existing?.phone : data.phone;
      const companyId = action.kind === "create" ? action.data.companyId : await visibleCompanyId(db, actor, existing!.id);
      if (action.kind === "create" && companyId) {
        const company = await db.company.findFirst({ where: { id: companyId, organizationId: actor.organizationId, state: "ACTIVE" } });
        if (!company || !canAccess(actor, "companies.view", { organizationId: company.organizationId, ownerId: company.ownerId,
          assignedUserIds: company.assignedUserId ? [company.assignedUserId] : [], teamId: company.teamId })) throw new AppError("NOT_FOUND");
        // The association grant is checked on the new contact before the link is written.
      }
      const matches = await duplicates(db, actor, { displayName: name, email, phone }, existing?.id, companyId);
      if (matches.length && !data.duplicateReason) throw new AppError("RULE_VIOLATION", [{ path: "duplicateReason", code: "DUPLICATE_REVIEW" }], matches);
      if (data.duplicateReason && !actor.grants.some(g => g.permissionKey === "contacts.detect_duplicates")) throw new AppError("ACCESS_DENIED");
      metadata = data.duplicateReason ? { duplicateOverride: true, reason: data.duplicateReason } : {};
      const fields = { displayName: name, nameKey: contactNameKey(name), email: email ?? null, emailKey: email?.toLowerCase() ?? null,
        phone: phone ?? null, phoneKey: contactPhoneKey(phone),
        country: data.country === undefined ? existing?.country ?? null : data.country,
        city: data.city === undefined ? existing?.city ?? null : data.city };
      if (action.kind === "create") {
        const ownerId = action.data.ownerId ?? actor.id;
        const assignedUserId = action.data.assignedUserId ?? null;
        const teamId = action.data.teamId ?? (await db.teamMember.findFirst({ where: { userId: ownerId, isPrimary: true,
          team: { organizationId: actor.organizationId, active: true } } }))?.teamId ?? null;
        const destination = { organizationId: actor.organizationId, ownerId, teamId, assignedUserIds: assignedUserId ? [assignedUserId] : [] };
        if (ownerId !== actor.id) requireDelegation(actor, "contacts.assign_owner", destination);
        if (assignedUserId) requireDelegation(actor, "contacts.assign", destination);
        await validateDestination(db, actor, ownerId, assignedUserId, teamId);
        if (!canAccess(actor, permission, { organizationId: actor.organizationId, ownerId, teamId })) throw new AppError("ACCESS_DENIED");
        const created = await db.contact.create({ data: { ...fields, organizationId: actor.organizationId, ownerId, assignedUserId, teamId } });
        id = created.id; version = created.version;
        if (action.data.companyId) {
          requireAccess(actor, "contacts.associate_company", created);
          await linkCompany(db, actor, id, action.data.companyId);
        }
      } else {
        const updated = await db.contact.update({ where: { id: existing!.id }, data: { ...fields, version: { increment: 1 } } });
        version = updated.version;
      }
    } else if (action.kind === "detect-duplicates") {
      const companyId = await visibleCompanyId(db, actor, existing!.id);
      const matches = await duplicates(db, actor, existing!, existing!.id, companyId);
      await db.auditEvent.create({ data: { actorId: actor.id, action: permission, resource: "contacts", resourceId: id, outcome: "success",
        requestId: ctx.requestId, metadata: { count: matches.length } } });
      const result = { id, version, matches };
      await db.operation.create({ data: { actorId: actor.id, action: permission, key: ctx.key, fingerprint, result } });
      return result;
    } else {
      const c = existing!;
      let changes: Prisma.ContactUpdateInput = {};
      if (action.kind === "archive" || action.kind === "restore") {
        const target = action.kind === "archive" ? "ARCHIVED" : "ACTIVE";
        if (c.state === target) throw new AppError("RULE_VIOLATION");
        changes = { state: target };
      } else if (action.kind === "assign-owner") {
        requireDelegation(actor, permission, scope(c));
        const teamId = action.data.teamId === undefined ? c.teamId : action.data.teamId;
        await validateDestination(db, actor, action.data.ownerId, c.assignedUserId, teamId);
        requireDelegation(actor, permission, { organizationId: actor.organizationId, ownerId: action.data.ownerId, teamId,
          assignedUserIds: c.assignedUserId ? [c.assignedUserId] : [] });
        changes = { ownerId: action.data.ownerId, teamId };
      } else if (action.kind === "assign") {
        requireDelegation(actor, permission, scope(c));
        await validateDestination(db, actor, c.ownerId, action.data.assignedUserId, c.teamId);
        changes = { assignedUserId: action.data.assignedUserId };
      } else if (action.kind === "associate-company") {
        await linkCompany(db, actor, c.id, action.data.companyId);
      } else if (action.kind === "manage-notes") {
        if (action.data.noteId) {
          const note = await db.contactNote.findFirst({ where: { id: action.data.noteId, organizationId: actor.organizationId, contactId: c.id } });
          if (!note || note.authorId !== actor.id) throw new AppError("NOT_FOUND");
          // Keep the previous body and attribution before changing the current version.
          await db.contactNoteRevision.create({ data: { noteId: note.id, version: note.version, body: note.body, editorId: actor.id } });
          await db.contactNote.update({ where: { id: note.id }, data: { body: action.data.body, version: { increment: 1 } } });
        } else {
          await db.contactNote.create({ data: { organizationId: actor.organizationId, contactId: c.id, authorId: actor.id, body: action.data.body } });
        }
      }
      const updated = await db.contact.update({ where: { id: c.id }, data: { ...changes, version: { increment: 1 } } });
      version = updated.version;
      if ("reason" in action.data) metadata = { reason: action.data.reason, previousOwnerId: c.ownerId,
        previousAssignedUserId: c.assignedUserId, previousTeamId: c.teamId };
    }
    const result = { id: id!, version };
    await db.auditEvent.create({ data: { actorId: actor.id, action: permission, resource: "contacts", resourceId: id,
      outcome: "success", requestId: ctx.requestId, metadata: { ...metadata, version } } });
    await db.operation.create({ data: { actorId: actor.id, action: permission, key: ctx.key, fingerprint, result } });
    return result;
  }, { timeout: 10000 });
}
