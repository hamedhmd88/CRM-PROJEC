import "dotenv/config";
import { readFile } from "node:fs/promises";
import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { recoveryPermissions, hasRecoveryAuthority } from "../src/server/recovery-policy.mjs";
import { passwordAllowed } from "../src/server/auth/password-policy.mjs";
import { localDb } from "./local-db.mjs";
const email = process.env.CRM_BOOTSTRAP_EMAIL?.trim().toLowerCase();
const password = process.env.CRM_BOOTSTRAP_PASSWORD;
const grants = (process.env.CRM_BOOTSTRAP_GRANTS ?? "").split(",").filter(Boolean);
const delegations = (process.env.CRM_BOOTSTRAP_DELEGATIONS ?? "").split(",").filter(Boolean);
if (!process.argv.includes("--confirm-bootstrap") || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    !password || !passwordAllowed(password, email) || !grants.length || new Set(grants).size !== grants.length ||
    !process.env.BETTER_AUTH_SECRET || process.env.BETTER_AUTH_SECRET.length < 32 || !process.env.BETTER_AUTH_URL) {
  throw Error("Explicit confirmation, local configuration, approved grants and a compliant password are required");
}
const registry = await readFile(new URL("../docs/product/requirements/permission-registry.md", import.meta.url), "utf8");
const assignable = new Set(registry.split(/^### /m).slice(1)
  .filter(section => section.includes("Classification · Role;"))
  .map(section => section.match(/^PERM-\d+ · `([a-z_]+\.[a-z_]+)`/)?.[1]).filter(Boolean));
if (recoveryPermissions.some(key => !grants.includes(key) || !delegations.includes(key))) throw Error("Bootstrap requires explicitly approved recovery grants and delegations");
if (delegations.some(key => !grants.includes(key)) || new Set(delegations).size !== delegations.length) throw Error("Delegation must be explicitly approved and included in grants");
if (grants.some(key => !assignable.has(key))) throw Error("Only explicitly approved role permissions may be bootstrapped");
const db = localDb();
try {
  const role = await db.role.findUnique({ where: { organizationId_key: { organizationId: "primary", key: "super_admin" } } });
  if (!role?.protected || await db.userRole.count({ where: { roleId: role.id } })) throw Error("Bootstrap unavailable");
  const permissions = await db.permission.findMany({ where: { key: { in: grants } } });
  if (permissions.length !== new Set(grants).size) throw Error("Unknown or duplicate permission");
  const auth = betterAuth({ database: prismaAdapter(db, { provider: "postgresql" }),
    logger: { disabled: true }, secret: process.env.BETTER_AUTH_SECRET, baseURL: process.env.BETTER_AUTH_URL,
    emailAndPassword: { enabled: true, minPasswordLength: 15, maxPasswordLength: 128, autoSignIn: false } });
  await db.$transaction(async tx => {
    await tx.$queryRaw`SELECT id FROM "Organization" WHERE id = 'primary' FOR UPDATE`;
    const currentRole = await tx.role.findUnique({ where: { id: role.id }, include: { grants: true, delegations: true } });
    if (!currentRole?.protected || currentRole.organizationId !== "primary" || currentRole.grants.length ||
        currentRole.delegations.length || await tx.userRole.count({ where: { roleId: role.id } }) ||
        await tx.auditEvent.count({ where: { action: "bootstrap" } })) throw Error("Bootstrap unavailable");
    const active = await tx.crmUser.findMany({ where: { organizationId: "primary", status: "ACTIVE",
      authUser: { accounts: { some: { providerId: "credential", password: { not: null } } } } },
      include: { roles: { include: { role: { include: { grants: true, delegations: true } } } } } });
    if (active.some(user => {
      const roles = user.roles.map(r => r.role).filter(r => r.organizationId === "primary");
      return hasRecoveryAuthority(roles.flatMap(r => r.grants), roles.flatMap(r => r.delegations));
    })) throw Error("Recovery authority already exists");
    // Provider owns password hashing. A failure after signup can leave an unlinked, ineligible identity.
    const result = await auth.api.signUpEmail({ body: { email, password, name: "Initial administrator" } });
    if (!result.user?.id) throw Error("Identity creation failed");
    const user = await tx.crmUser.create({ data: { authUserId: result.user.id, organizationId: "primary", status: "ACTIVE" } });
    await tx.roleGrant.createMany({ data: grants.map(permissionKey => ({ roleId: role.id, permissionKey, scope: "ORGANIZATION" })) });
    await tx.delegationGrant.createMany({ data: delegations.map(permissionKey => ({ roleId: role.id, permissionKey, scope: "ORGANIZATION" })) });
    await tx.userRole.create({ data: { userId: user.id, roleId: role.id } });
    await tx.auditEvent.create({ data: { actorId: user.id, action: "bootstrap", resource: "users", resourceId: user.id,
      outcome: "success", requestId: "local-bootstrap", metadata: { grants } } });
  }, { timeout: 30000 });
  console.log("Initial local administrator created.");
} finally { await db.$disconnect(); }
