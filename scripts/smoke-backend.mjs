import "dotenv/config";
import { randomBytes, randomUUID } from "node:crypto";
import { spawn } from "node:child_process";
import { createServer } from "node:net";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { validateTestTarget } from "./test-target.mjs";

validateTestTarget(process.env);
const db = new PrismaClient({
  adapter: new PrismaPg({ connectionString: process.env.TEST_DATABASE_URL }),
});
const transport = "http://127.0.0.1:3138";
const secureCookie = process.argv.includes("--secure-cookie");
const origin = secureCookie ? "https://127.0.0.1:3138" : transport;
const secret = randomBytes(48).toString("base64url");
const password = randomBytes(32).toString("base64url");
const email = "smoke-" + randomUUID() + "@example.test";
const authIds = [],
  userIds = [],
  roleIds = [];
let child;
function ensure(value, label) {
  if (!value) throw Error("Smoke check failed: " + label);
}
async function request(path, body, cookie, extra = {}) {
  return fetch(transport + path, {
    method: body === undefined ? "GET" : "POST",
    headers: {
      origin,
      ...(body === undefined ? {} : { "content-type": "application/json" }),
      ...(cookie ? { cookie } : {}),
      ...extra,
    },
    ...(body === undefined ? {} : { body: JSON.stringify(body) }),
  });
}
async function status(response, expected, label) {
  ensure(response.status === expected, label + " HTTP " + response.status);
  console.log(label + " " + response.status);
}
try {
  const port = createServer();
  await new Promise((resolve, reject) =>
    port.once("error", reject).listen(3138, "127.0.0.1", resolve),
  );
  await new Promise((resolve) => port.close(resolve));
  const env = {
    ...process.env,
    NODE_ENV: secureCookie ? "production" : "test",
    DATABASE_URL: process.env.TEST_DATABASE_URL,
    BETTER_AUTH_SECRET: secret,
    BETTER_AUTH_URL: origin,
    APP_URL: origin,
    TRUSTED_ORIGINS: origin,
    SMTP_HOST: "127.0.0.1",
    SMTP_PORT: "1025",
    MAIL_FROM: "crm@example.test",
    LOG_LEVEL: "error",
  };
  const fixture = betterAuth({
    database: prismaAdapter(db, { provider: "postgresql" }),
    secret,
    baseURL: origin,
    logger: { disabled: true },
    emailAndPassword: { enabled: true, autoSignIn: false },
  });
  await db.organization.upsert({
    where: { id: "primary" },
    create: { id: "primary", name: "Test" },
    update: {},
  });
  async function createUser(address) {
    const identity = await fixture.api.signUpEmail({
      body: { email: address, password, name: "Smoke fixture" },
    });
    authIds.push(identity.user.id);
    const user = await db.crmUser.create({
      data: {
        authUserId: identity.user.id,
        organizationId: "primary",
        status: "ACTIVE",
      },
    });
    userIds.push(user.id);
    return user.id;
  }
  const actor = await createUser(email);
  const target = await createUser("target-" + randomUUID() + "@example.test");
  const keys = [
    "users.change_status",
    "users.assign_roles",
    "roles.assign",
    "users.revoke_sessions",
  ];
  for (const key of keys)
    await db.permission.upsert({ where: { key }, create: { key }, update: {} });
  const role = await db.role.create({
    data: {
      organizationId: "primary",
      key: "smoke-" + randomUUID(),
      name: "Smoke fixture",
      grants: {
        create: keys.map((permissionKey) => ({
          permissionKey,
          scope: "ORGANIZATION",
        })),
      },
      delegations: {
        create: keys
          .filter((k) => k !== "users.revoke_sessions")
          .map((permissionKey) => ({ permissionKey, scope: "ORGANIZATION" })),
      },
    },
  });
  roleIds.push(role.id);
  await db.userRole.create({ data: { userId: actor, roleId: role.id } });
  child = spawn(
    process.execPath,
    [
      "node_modules/next/dist/bin/next",
      "start",
      "-H",
      "127.0.0.1",
      "-p",
      "3138",
    ],
    { env, stdio: "ignore", windowsHide: true },
  );
  let ready = false;
  for (let i = 0; i < 80; i++) {
    if (child.exitCode !== null) throw Error("Test server exited");
    try {
      if ((await fetch(transport)).ok) {
        ready = true;
        break;
      }
    } catch {}
    await new Promise((resolve) => setTimeout(resolve, 500));
  }
  ensure(ready, "server startup");
  await status(await request("/api/v1/session"), 401, "anonymous session");
  await status(
    await request("/api/auth/sign-up/email", { email, password }),
    404,
    "public signup",
  );
  await status(
    await request("/api/auth/sign-in/email", {}, undefined, {
      origin: "https://invalid.example",
    }),
    403,
    "cross-origin",
  );
  await status(
    await request("/api/auth/sign-in/email", { email, password: "invalid" }),
    401,
    "invalid login",
  );
  const login = await request("/api/auth/sign-in/email", { email, password });
  await status(login, 200, "login");
  const cookieHeaders = login.headers.getSetCookie();
  ensure(
    cookieHeaders.some((c) => /httponly/i.test(c) && /samesite=lax/i.test(c)),
    "cookie attributes",
  );
  if (secureCookie)
    ensure(
      cookieHeaders.some((c) => /secure/i.test(c)),
      "secure cookie",
    );
  const cookie = cookieHeaders.map((c) => c.split(";")[0]).join("; ");
  ensure(
    cookie && JSON.stringify(await login.json()) === '{"ok":true}',
    "safe login response",
  );
  const session = await request("/api/v1/session", undefined, cookie);
  await status(session, 200, "session");
  const projection = await session.json();
  ensure(
    projection.user.id === actor &&
      projection.permissions.includes("users.change_status") &&
      session.headers.get("cache-control")?.includes("no-store"),
    "session projection",
  );
  const command = (id, body, key = randomUUID()) =>
    request("/api/v1/users/" + id + "/actions/change-status", body, cookie, {
      "idempotency-key": key,
    });
  await status(
    await command(actor, { expectedVersion: 1, status: "SUSPENDED" }),
    403,
    "self modification",
  );
  await status(await command(target, {}), 400, "invalid command");
  const key = randomUUID(),
    body = { expectedVersion: 1, status: "SUSPENDED" };
  await status(await command(target, body, key), 200, "status change");
  await status(await command(target, body, key), 200, "idempotent replay");
  await status(
    await command(target, { expectedVersion: 1, status: "ACTIVE" }),
    409,
    "version conflict",
  );
  const adminAction = (action, payload) =>
    request("/api/v1/users/" + target + "/actions/" + action, payload, cookie, {
      "idempotency-key": randomUUID(),
    });
  await status(
    await adminAction("assign-roles", { expectedVersion: 2, roleIds: [] }),
    200,
    "role assignment",
  );
  await status(
    await adminAction("revoke-sessions", {
      expectedVersion: 3,
      selection: "all",
    }),
    200,
    "administrative revocation",
  );
  if (!secureCookie) {
    await status(
      await request("/api/auth/request-password-reset", { email }),
      200,
      "recovery request",
    );
    const search = await fetch(
      "http://127.0.0.1:8025/api/v1/search?query=" +
        encodeURIComponent("to:" + email),
    );
    ensure(search.ok, "Mailpit search");
    const messages = await search.json();
    ensure(messages.messages?.length === 1, "synthetic recovery email");
    const message = await (
      await fetch(
        "http://127.0.0.1:8025/api/v1/message/" + messages.messages[0].ID,
      )
    ).json();
    const link = message.Text.split(/\s+/).find(
      (part) => part.startsWith("http://") || part.startsWith("https://"),
    );
    const token =
      link && new URLSearchParams(new URL(link).hash.slice(1)).get("token");
    ensure(token, "recovery token");
    await status(
      await request("/api/auth/reset-password", {
        token,
        newPassword: randomBytes(32).toString("base64url"),
      }),
      200,
      "password reset",
    );
    await status(
      await request("/api/v1/session", undefined, cookie),
      401,
      "revoked session",
    );
  }
  ensure(
    (await db.auditEvent.count({
      where: { actorId: actor, action: "users.change_status" },
    })) === 1,
    "transactional audit",
  );
} finally {
  if (child && child.exitCode === null) {
    const stopped = new Promise((resolve) => child.once("exit", resolve));
    child.kill();
    await stopped;
  }
  try {
    await db.$transaction(async (tx) => {
      await tx.operation.deleteMany({ where: { actorId: { in: userIds } } });
      await tx.auditEvent.deleteMany({ where: { actorId: { in: userIds } } });
      await tx.userRole.deleteMany({ where: { userId: { in: userIds } } });
      await tx.crmUser.deleteMany({ where: { id: { in: userIds } } });
      await tx.session.deleteMany({ where: { userId: { in: authIds } } });
      await tx.account.deleteMany({ where: { userId: { in: authIds } } });
      await tx.verification.deleteMany({ where: { value: { in: authIds } } });
      await tx.user.deleteMany({ where: { id: { in: authIds } } });
      await tx.roleGrant.deleteMany({ where: { roleId: { in: roleIds } } });
      await tx.delegationGrant.deleteMany({
        where: { roleId: { in: roleIds } },
      });
      await tx.role.deleteMany({ where: { id: { in: roleIds } } });
    });
  } finally {
    await db.$disconnect();
  }
}
