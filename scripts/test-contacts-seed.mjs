import "dotenv/config";
import { spawnSync } from "node:child_process";
import { validateTestTarget } from "./test-target.mjs";
import { localDb } from "./local-db.mjs";

validateTestTarget(process.env);
const profile = process.argv[2] ?? "development";
const sizes = { development: 40, demo: 250, stress: 10000 };
if (!Object.hasOwn(sizes, profile)) throw Error("Unknown profile");
const env = { ...process.env, DATABASE_URL: process.env.TEST_DATABASE_URL };
for (let run = 0; run < 2; run++) {
  const result = spawnSync(
    process.execPath,
    ["scripts/seed.mjs", "--contacts-profile=" + profile],
    { env, stdio: "inherit" },
  );
  if (result.status !== 0) throw Error("Seed execution failed");
}
const db = localDb(true);
try {
  const count = await db.contact.count({
    where: { id: { startsWith: "seed-phase17-contact-" } },
  });
  if (count < sizes[profile]) throw Error("Unexpected synthetic contact count");
  console.log(
    "Repeated " + profile + " seed verified: " + count + " synthetic contacts.",
  );
} finally {
  await db.$disconnect();
}
