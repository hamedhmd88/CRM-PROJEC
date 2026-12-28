import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { randomBytes, randomUUID } from "node:crypto";
import { getDb } from "../../src/server/db";
import { permissionCatalog } from "../../src/server/permissions/catalog.mjs";
import { makeApproval, bootstrapProfile } from "../../src/server/permissions/bootstrap-profile.mjs";
import { inspectBootstrap, provisionBootstrap } from "../../src/server/permissions/bootstrap-service.mjs";
import { loadActor } from "../../src/server/auth/actor";
import { getAuth } from "../../src/server/auth/provider";
import { contactsGet } from "../../src/server/contact-routes";

const enabled = process.env.CRM_INTEGRATION === "1";
if (enabled) Object.assign(process.env, {
  BETTER_AUTH_SECRET: randomBytes(48).toString("base64url"), BETTER_AUTH_URL: "http://localhost:3000",
  APP_URL: "http://localhost:3000", TRUSTED_ORIGINS: "http://localhost:3000",
  SMTP_HOST: "127.0.0.1", SMTP_PORT: "1025", MAIL_FROM: "crm@example.test", LOG_LEVEL: "error",
});
describe.skipIf(!enabled)("isolated administrator bootstrap", () => {
  const db = () => getDb();
  const suffix = randomUUID();
  const emails = [1, 2, 3].map(n => "bootstrap-" + n + "-" + suffix + "@example.test");
  const password = randomBytes(48).toString("base64url");
  const target = "isolated-test";
  let roleId = "", createdRole = false;
  const input = (email: string) => ({ email, password, target, approval: makeApproval(target, email) });
  beforeAll(async () => {
    // Refuse to touch an existing administrator or any populated protected role.
    await db().organization.upsert({ where: { id: "primary" }, create: { id: "primary", name: "Test" }, update: {} });
    await db().permission.createMany({ data: permissionCatalog.map(p => ({ key: p.key })), skipDuplicates: true });
    const role = await db().role.findUnique({ where: { organizationId_key: { organizationId: "primary", key: "super_admin" } },
      include: { grants: true, delegations: true, users: true } });
    if (role && (!role.protected || role.grants.length || role.delegations.length || role.users.length)) throw Error("Test role is occupied");
    if (await db().auditEvent.count({ where: { action: "bootstrap" } })) throw Error("Test bootstrap already used");
    if (role) roleId = role.id;
    else {
      roleId = (await db().role.create({ data: { organizationId: "primary", key: "super_admin", name: "Test protected", protected: true } })).id;
      createdRole = true;
    }
  }, 30000);
  async function cleanup() {
    const users = await db().user.findMany({ where: { email: { in: emails } }, include: { crmUser: true } });
    const ids = users.flatMap(u => u.crmUser ? [u.crmUser.id] : []);
    if (!roleId) return;
    await db().$transaction(async tx => {
      await tx.auditEvent.deleteMany({ where: { actorId: { in: ids }, action: "bootstrap" } });
      await tx.userRole.deleteMany({ where: { userId: { in: ids } } });
      await tx.crmUser.deleteMany({ where: { id: { in: ids } } });
      await tx.user.deleteMany({ where: { id: { in: users.map(u => u.id) } } });
      // Only remove the exact grants created by this isolated test.
      if (ids.length) {
        await tx.roleGrant.deleteMany({ where: { roleId, permissionKey: { in: bootstrapProfile.grants.map(g => g.permissionKey) }, scope: "ORGANIZATION" } });
        await tx.delegationGrant.deleteMany({ where: { roleId, permissionKey: { in: bootstrapProfile.delegations.map(g => g.permissionKey) }, scope: "ORGANIZATION" } });
      }
    });
  }
  afterAll(async () => {
    try {
      await cleanup();
      if (createdRole) await db().role.delete({ where: { id: roleId } });
    } finally { await db().$disconnect(); }
  });
  it("rejects unapproved and invalid credentials without writes", async () => {
    await expect(provisionBootstrap(db(), { ...input(emails[0]), approval: null as unknown as ReturnType<typeof makeApproval> })).rejects.toThrow("PROFILE_APPROVAL_REQUIRED");
    await expect(provisionBootstrap(db(), { ...input(emails[0]), password: "short" })).rejects.toThrow("PASSWORD_POLICY");
    await expect(inspectBootstrap(db(), "invalid")).rejects.toThrow("INVALID_EMAIL");
    expect(await db().user.count({ where: { email: { in: emails } } })).toBe(0);
  });
  it("rolls back identity, credential and grants on failure", async () => {
    await expect(provisionBootstrap(db(), input(emails[0]), { afterIdentity: () => { throw Error("injected failure"); } }))
      .rejects.toThrow("injected failure");
    expect(await db().user.count({ where: { email: emails[0] } })).toBe(0);
    expect(await db().roleGrant.count({ where: { roleId } })).toBe(0);
  });
  it("serializes concurrent provisioning, protects recovery and supports provider login", async () => {
    const results = await Promise.allSettled(emails.slice(1).map(email => provisionBootstrap(db(), input(email))));
    expect(results.filter(r => r.status === "fulfilled")).toHaveLength(1);
    expect(results.filter(r => r.status === "rejected")).toHaveLength(1);
    const user = await db().user.findFirstOrThrow({ where: { email: { in: emails } } });
    const actor = await loadActor(db(), user.id);
    expect(actor.grants).toHaveLength(bootstrapProfile.grants.length);
    expect(actor.delegations).toHaveLength(bootstrapProfile.delegations.length);
    expect(actor.grants.some(g => g.permissionKey === "contacts.view" && g.scope === "ORGANIZATION")).toBe(true);
    expect(await db().auditEvent.count({ where: { actorId: actor.id, action: "bootstrap" } })).toBe(1);
    await expect(provisionBootstrap(db(), input(emails[0]))).rejects.toThrow("BOOTSTRAP_ALREADY_USED");
    const response = await getAuth().api.signInEmail({ body: { email: user.email, password }, asResponse: true });
    expect(response.status).toBe(200);
    const cookie = response.headers.getSetCookie().map(c => c.split(";")[0]).join("; ");
    const contacts = await contactsGet(new Request("http://localhost:3000/api/v1/contacts?limit=1", { headers: { cookie } }));
    expect(contacts.status).toBe(200);
  }, 30000);
});
