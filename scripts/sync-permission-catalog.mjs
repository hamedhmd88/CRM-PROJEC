import { localDb } from "./local-db.mjs";
import { permissionCatalog } from "../src/server/permissions/catalog.mjs";

// Insert missing identities only. Existing grants and role assignments are untouched.
const db = localDb();
try {
  const count = await db.$transaction(async (tx) => {
    await tx.$queryRaw`SELECT id FROM "Organization" WHERE id = 'primary' FOR UPDATE`;
    const existing = new Set(
      (await tx.permission.findMany({ select: { key: true } })).map(
        (p) => p.key,
      ),
    );
    const missing = permissionCatalog.filter((p) => !existing.has(p.key));
    if (missing.length)
      await tx.permission.createMany({
        data: missing.map((p) => ({ key: p.key })),
        skipDuplicates: true,
      });
    return missing.length;
  });
  console.log("Permission identities inserted: " + count);
} finally {
  await db.$disconnect();
}
