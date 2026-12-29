import "dotenv/config";
import { performance } from "node:perf_hooks";
import { validateTestTarget } from "./test-target.mjs";
import { localDb } from "./local-db.mjs";

validateTestTarget(process.env);
const db = localDb(true);
try {
  const samples = [];
  for (let i = 0; i < 30; i++) {
    const start = performance.now();
    await db.contact.findMany({
      where: { organizationId: "primary", state: "ACTIVE" },
      orderBy: [{ nameKey: "asc" }, { id: "asc" }],
      take: 26,
      select: { id: true, nameKey: true },
    });
    samples.push(performance.now() - start);
  }
  samples.sort((a, b) => a - b);
  console.log(
    JSON.stringify({
      records: await db.contact.count(),
      samples: samples.length,
      medianMs: Math.round(samples[14]),
      p95Ms: Math.round(samples[28]),
      scope: "local database first-page query only",
    }),
  );
} finally {
  await db.$disconnect();
}
