import { readFile } from "node:fs/promises";
import { localDb } from "./local-db.mjs";
import { seedContacts } from "./seed-contacts.mjs";
const db = localDb();
try {
  const registry = await readFile(new URL("../docs/product/requirements/permission-registry.md", import.meta.url), "utf8");
  const keys = [...registry.matchAll(/^### PERM-\d+ · `([a-z_]+\.[a-z_]+)`/gm)].map(m => m[1]);
  if (!keys.length) throw Error("Permission registry could not be read");
  await db.$transaction(async tx => {
    await tx.organization.upsert({ where: { id: "primary" }, create: { id: "primary", name: "CRM" }, update: {} });
    for (const key of keys) await tx.permission.upsert({ where: { key }, create: { key }, update: {} });
    for (const name of ["Super Admin", "Administrator", "Sales Manager", "Sales Representative", "Account Manager", "Analyst", "Viewer"]) {
      const key = name.toLowerCase().replaceAll(" ", "_");
      await tx.role.upsert({ where: { organizationId_key: { organizationId: "primary", key } },
        create: { organizationId: "primary", key, name, protected: key === "super_admin" }, update: {} });
    }

    const team = await tx.team.upsert({ where: { organizationId_name: { organizationId: "primary", name: "نمونه / Sample" } },
      create: { organizationId: "primary", name: "نمونه / Sample" }, update: {} });
    const viewer = await tx.role.findUniqueOrThrow({ where: { organizationId_key: { organizationId: "primary", key: "viewer" } } });
    for (const [label, status] of [["نمونه فعال", "ACTIVE"], ["Sample pending", "PENDING"], ["Sample suspended", "SUSPENDED"]]) {
      const index = ["ACTIVE", "PENDING", "SUSPENDED"].indexOf(status);
      const id = "seed-phase15-" + index;
      const email = id + "@example.test";
      const existing = await tx.user.findUnique({ where: { id } });
      if (existing && existing.email !== email) throw Error("Seed identifier collision");
      await tx.user.upsert({ where: { id }, create: { id, email, name: label, emailVerified: false }, update: {} });
      const user = await tx.crmUser.upsert({ where: { authUserId: id }, create: { authUserId: id, organizationId: "primary", status }, update: {} });
      if (user.organizationId !== "primary") throw Error("Seed organization mismatch");
      await tx.teamMember.upsert({ where: { userId_teamId: { userId: user.id, teamId: team.id } },
        create: { userId: user.id, teamId: team.id, isPrimary: true }, update: {} });
      await tx.userRole.upsert({ where: { userId_roleId: { userId: user.id, roleId: viewer.id } },
        create: { userId: user.id, roleId: viewer.id }, update: {} });
    }
  }, { timeout: 60000 });
  const profile = process.argv.find(arg => arg.startsWith("--contacts-profile="))?.split("=")[1] ?? "development";
  await seedContacts(db, profile);
  console.log("Catalog, fixed roles and synthetic profiles seeded. No passwords or permission grants created.");
} finally { await db.$disconnect(); }
