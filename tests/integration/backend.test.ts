import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { randomUUID, randomBytes } from "node:crypto";
import { getDb } from "../../src/server/db";
import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { requireActor } from "../../src/server/auth/actor";
import { POST as authPost, GET as authGet } from "../../src/app/api/auth/[...all]/route";
import { assertRecoveryAuthority } from "../../src/server/services/recovery-authority";
import { changeUserAccess } from "../../src/server/services/user-access";

const enabled = process.env.CRM_INTEGRATION === "1";
const origin = "http://localhost:3000";
if (enabled) {
  Object.assign(process.env, {
    BETTER_AUTH_SECRET: randomBytes(48).toString("base64url"),
    BETTER_AUTH_URL: origin, APP_URL: origin, TRUSTED_ORIGINS: origin,
    SMTP_HOST: "127.0.0.1", SMTP_PORT: "1025", MAIL_FROM: "crm@example.test", LOG_LEVEL: "error",
  });
}
function request(path: string, body: unknown, from = origin, cookie?: string) {
  return new Request(origin + path, { method: "POST", headers: {
    origin: from, "content-type": "application/json", ...(cookie ? { cookie } : {}),
  }, body: JSON.stringify(body) });
}
describe.skipIf(!enabled)("isolated PostgreSQL backend", () => {
  const db = () => getDb();
  const suffix = randomUUID();
  const email = `admin-${suffix}@example.test`;
  const password = "Testing a unique passphrase 82!";
  let adminId: string, authId: string, targetId: string, sessionId: string, cookie: string;
  const userIds: string[] = [], authIds: string[] = [], roleIds: string[] = [];
  let adminRoleId: string;
  beforeAll(async () => {
    await db().$queryRaw`SELECT 1`;
    await db().organization.upsert({ where: { id: "primary" }, create: { id: "primary", name: "Test" }, update: {} });
    const fixtureAuth = betterAuth({ database: prismaAdapter(db(), { provider: "postgresql" }),
      secret: process.env.BETTER_AUTH_SECRET!, baseURL: origin, emailAndPassword: { enabled: true, autoSignIn: false } });
    const identity = await fixtureAuth.api.signUpEmail({ body: { email, password, name: "Test administrator" } });
    authId = identity.user.id;
    authIds.push(authId);
    const admin = await db().crmUser.create({ data: { authUserId: authId, organizationId: "primary", status: "ACTIVE" } });
    adminId = admin.id;
    userIds.push(adminId);
    const keys = ["users.assign_roles", "roles.assign", "users.change_status"];
    for (const key of keys) await db().permission.upsert({ where: { key }, create: { key }, update: {} });
    const role = await db().role.create({ data: { organizationId: "primary", key: suffix, name: "Test role",
      grants: { create: keys.map(permissionKey => ({ permissionKey, scope: "ORGANIZATION" })) },
      delegations: { create: keys.map(permissionKey => ({ permissionKey, scope: "ORGANIZATION" })) } } });
    adminRoleId = role.id; roleIds.push(role.id);
    await db().userRole.create({ data: { userId: adminId, roleId: role.id } });
    const other = await fixtureAuth.api.signUpEmail({ body: { email: `target-${suffix}@example.test`, password, name: "Test target" } });
    authIds.push(other.user.id);
    targetId = (await db().crmUser.create({ data: { authUserId: other.user.id, organizationId: "primary", status: "ACTIVE" } })).id;
    userIds.push(targetId);
    const login = await authPost(request("/api/auth/sign-in/email", { email, password, rememberMe: false }));
    expect(login.status).toBe(200);
    expect(await login.clone().json()).toEqual({ ok: true });
    cookie = login.headers.getSetCookie().map(c => c.split(";")[0]).join("; ");
    const session = await requireActor(new Headers({ cookie }));
    sessionId = session.sessionId;
  });
  afterAll(async () => {
    if (!enabled) return;
    try {
      await db().$transaction(async tx => {
        await tx.operation.deleteMany({ where: { actorId: { in: userIds } } });
        await tx.auditEvent.deleteMany({ where: { actorId: { in: userIds } } });
        await tx.userRole.deleteMany({ where: { userId: { in: userIds } } });
        await tx.teamMember.deleteMany({ where: { userId: { in: userIds } } });
        await tx.crmUser.deleteMany({ where: { id: { in: userIds } } });
        await tx.session.deleteMany({ where: { userId: { in: authIds } } });
        await tx.account.deleteMany({ where: { userId: { in: authIds } } });
        await tx.verification.deleteMany({ where: { value: { in: authIds } } });
        await tx.user.deleteMany({ where: { id: { in: authIds } } });
        await tx.roleGrant.deleteMany({ where: { roleId: { in: roleIds } } });
        await tx.delegationGrant.deleteMany({ where: { roleId: { in: roleIds } } });
        await tx.role.deleteMany({ where: { id: { in: roleIds } } });
      });
    } finally { await db().$disconnect(); }
  });
  it("blocks public registration and cross-origin requests", async () => {
    expect((await authPost(request("/api/auth/sign-up/email", { email, password }))).status).toBe(404);
    expect((await authPost(request("/api/auth/sign-in/email", { email, password }, "https://evil.example"))).status).toBe(403);
  });
  it("rejects invalid credentials", async () => {
    const response = await authPost(request("/api/auth/sign-in/email", { email, password: "incorrect password" }));
    expect(response.status).toBeGreaterThanOrEqual(400);
  });
  it("lists safe session fields and revokes all own sessions", async () => {
    const target = await db().crmUser.findUniqueOrThrow({ where: { id: targetId }, include: { authUser: true } });
    const login = await authPost(request("/api/auth/sign-in/email", { email: target.authUser.email, password }));
    expect(login.status).toBe(200);
    const targetCookie = login.headers.getSetCookie().map(c => c.split(";")[0]).join("; ");
    const response = await authGet(new Request(origin + "/api/auth/list-sessions", { headers: { cookie: targetCookie } }));
    const sessions = await response.json() as Record<string, unknown>[];
    expect(sessions.length).toBeGreaterThan(0);
    expect(sessions[0]).not.toHaveProperty("token");
    expect((await authPost(request("/api/auth/revoke-sessions", {}, origin, targetCookie))).status).toBe(200);
    await expect(requireActor(new Headers({ cookie: targetCookie }))).rejects.toThrow("AUTH_REQUIRED");
  });
  it("loads current permissions and rejects missing sessions", async () => {
    expect((await requireActor(new Headers({ cookie }))).actor.id).toBe(adminId);
    await expect(requireActor(new Headers())).rejects.toThrow();
  });
  it("uses current grants and enforces the absolute session lifetime", async () => {
    const key = { roleId_permissionKey_scope: { roleId: adminRoleId, permissionKey: "roles.assign", scope: "ORGANIZATION" as const } };
    await db().roleGrant.delete({ where: key });
    try {
      expect((await requireActor(new Headers({ cookie }))).actor.grants.some(g => g.permissionKey === "roles.assign")).toBe(false);
    } finally {
      await db().roleGrant.create({ data: key.roleId_permissionKey_scope });
    }
    const session = await db().session.findUniqueOrThrow({ where: { id: sessionId } });
    await db().session.update({ where: { id: sessionId }, data: { createdAt: new Date(Date.now() - 13 * 3600000) } });
    try {
      await expect(requireActor(new Headers({ cookie }))).rejects.toThrow("AUTH_REQUIRED");
    } finally {
      await db().session.update({ where: { id: sessionId }, data: { createdAt: session.createdAt } });
    }
  });
  it("serializes commands, checks versions and replays idempotently", async () => {
    const command = { authUserId: authId, sessionId, targetId, key: randomUUID(), requestId: randomUUID(), expectedVersion: 1 };
    const results = await Promise.all([
      changeUserAccess(command, { kind: "status", status: "SUSPENDED" }),
      changeUserAccess(command, { kind: "status", status: "SUSPENDED" }),
    ]);
    expect(results[0]).toEqual(results[1]);
    expect(results[0]).toMatchObject({ id: targetId, version: 2 });
    await expect(changeUserAccess(command, { kind: "status", status: "DEACTIVATED" })).rejects.toThrow("IDEMPOTENCY_CONFLICT");
    await expect(changeUserAccess({ ...command, key: randomUUID() }, { kind: "status", status: "ACTIVE" })).rejects.toThrow("VERSION_CONFLICT");
  });
  it("prevents self modification and unauthorized role assignment", async () => {
    const command = { authUserId: authId, sessionId, targetId: adminId, key: randomUUID(), requestId: randomUUID(), expectedVersion: 1 };
    await expect(changeUserAccess(command, { kind: "roles", roleIds: [] })).rejects.toThrow("ACCESS_DENIED");
    await expect(changeUserAccess({ ...command, targetId, expectedVersion: 2, key: randomUUID() },
      { kind: "roles", roleIds: ["unknown"] })).rejects.toThrow("ACCESS_DENIED");
  });
  it("preserves effective recovery authority under concurrent status changes", async () => {
    const fixtureAuth = betterAuth({ database: prismaAdapter(db(), { provider: "postgresql" }),
      secret: process.env.BETTER_AUTH_SECRET!, baseURL: origin, emailAndPassword: { enabled: true, autoSignIn: false } });
    const keys = ["users.assign_roles", "roles.assign", "users.change_status"];
    const role = await db().role.create({ data: { organizationId: "primary", key: "recovery-" + suffix,
      name: "Recovery fixture", grants: { create: keys.map(permissionKey => ({ permissionKey, scope: "ORGANIZATION" })) },
      delegations: { create: keys.map(permissionKey => ({ permissionKey, scope: "ORGANIZATION" })) } } });
    roleIds.push(role.id);
    const targets: string[] = [];
    for (const n of [1, 2]) {
      const identity = await fixtureAuth.api.signUpEmail({ body: { email: `recovery-${n}-${suffix}@example.test`, password, name: "Recovery fixture" } });
      authIds.push(identity.user.id);
      const user = await db().crmUser.create({ data: { authUserId: identity.user.id, organizationId: "primary", status: "ACTIVE" } });
      userIds.push(user.id); targets.push(user.id);
      await db().userRole.create({ data: { userId: user.id, roleId: role.id } });
    }
    await db().roleGrant.delete({ where: { roleId_permissionKey_scope: { roleId: adminRoleId, permissionKey: "roles.assign", scope: "ORGANIZATION" } } });
    try {
      const results = await Promise.allSettled(targets.map(targetId => changeUserAccess({
        authUserId: authId, sessionId, targetId, key: randomUUID(), requestId: randomUUID(), expectedVersion: 1,
      }, { kind: "status", status: "SUSPENDED" })));
      expect(results.filter(r => r.status === "fulfilled")).toHaveLength(1);
      expect(results.filter(r => r.status === "rejected")).toHaveLength(1);
      const active = await db().crmUser.findFirstOrThrow({ where: { id: { in: targets }, status: "ACTIVE" } });
      await expect(db().$transaction(async tx => {
        await tx.userRole.delete({ where: { userId_roleId: { userId: active.id, roleId: role.id } } });
        await assertRecoveryAuthority(tx, "primary");
      })).rejects.toThrow("RULE_VIOLATION");
      expect(await db().userRole.count({ where: { userId: active.id, roleId: role.id } })).toBe(1);
      await expect(db().$transaction(async tx => {
        await tx.roleGrant.delete({ where: { roleId_permissionKey_scope: { roleId: role.id, permissionKey: "roles.assign", scope: "ORGANIZATION" } } });
        await assertRecoveryAuthority(tx, "primary");
      })).rejects.toThrow("RULE_VIOLATION");
    } finally {
      await db().roleGrant.create({ data: { roleId: adminRoleId, permissionKey: "roles.assign", scope: "ORGANIZATION" } });
    }
  });
  it("denies inactive accounts and protected administrator changes", async () => {
    const target = await db().crmUser.findUniqueOrThrow({ where: { id: targetId }, include: { authUser: true } });
    const signIn = () => authPost(request("/api/auth/sign-in/email", { email: target.authUser.email, password }));
    expect((await signIn()).status).toBeGreaterThanOrEqual(400);
    await db().crmUser.update({ where: { id: targetId }, data: { status: "DEACTIVATED" } });
    expect((await signIn()).status).toBeGreaterThanOrEqual(400);
    const protectedRole = await db().role.create({ data: { organizationId: "primary", key: "protected-" + suffix, name: "Protected test", protected: true } });
    roleIds.push(protectedRole.id);
    await db().userRole.create({ data: { userId: targetId, roleId: protectedRole.id } });
    const command = { authUserId: authId, sessionId, targetId, key: randomUUID(), requestId: randomUUID(), expectedVersion: 2 };
    await expect(changeUserAccess(command, { kind: "roles", roleIds: [] })).rejects.toThrow("ACCESS_DENIED");
    await expect(changeUserAccess(command, { kind: "status", status: "ACTIVE" })).rejects.toThrow("ACCESS_DENIED");
  });
  it("rolls back failed writes and enforces unique keys", async () => {
    const key = "rollback-" + suffix;
    await expect(db().$transaction(async tx => {
      await tx.role.create({ data: { organizationId: "primary", key, name: "Rollback" } });
      throw Error("rollback");
    })).rejects.toThrow("rollback");
    expect(await db().role.count({ where: { organizationId: "primary", key } })).toBe(0);
    await expect(db().organization.create({ data: { id: "secondary", name: "Forbidden" } })).rejects.toThrow();
  });
  it("rejects expired idle sessions", async () => {
    await db().session.update({ where: { id: sessionId }, data: { lastActiveAt: new Date(Date.now() - 31 * 60000) } });
    await expect(requireActor(new Headers({ cookie }))).rejects.toThrow("AUTH_REQUIRED");
  });
  it.skipIf(process.env.CRM_TEST_SMTP !== "1")("delivers and consumes a recovery token once", async () => {
    const response = await authPost(request("/api/auth/request-password-reset", { email }));
    expect(response.status).toBe(200);
    const messages = await (await fetch("http://127.0.0.1:8025/api/v1/messages")).json() as { messages: { ID: string; To: { Address: string }[] }[] };
    const message = messages.messages.find(m => m.To.some(t => t.Address === email));
    expect(message).toBeDefined();
    const detail = await (await fetch("http://127.0.0.1:8025/api/v1/message/" + message!.ID)).json() as { Text: string };
    const link = detail.Text.match(/https?:\/\/[^\s]+/);
    expect(link).toBeTruthy();
    const token = new URLSearchParams(new URL(link![0]).hash.slice(1)).get("token");
    expect(token).toBeTruthy();
    const body = { token, newPassword: "A different unique testing passphrase 93!" };
    expect((await authPost(request("/api/auth/reset-password", body))).status).toBe(200);
    expect((await authPost(request("/api/auth/reset-password", body))).status).toBeGreaterThanOrEqual(400);
    const expired = randomUUID();
    await db().verification.create({ data: { id: randomUUID(), identifier: "reset-password:" + expired, value: authId, expiresAt: new Date(Date.now() - 60000) } });
    expect((await authPost(request("/api/auth/reset-password", { ...body, token: expired }))).status).toBeGreaterThanOrEqual(400);
    expect(await db().session.count({ where: { userId: authId } })).toBe(0);
    await expect(requireActor(new Headers({ cookie }))).rejects.toThrow("AUTH_REQUIRED");
  });
});
