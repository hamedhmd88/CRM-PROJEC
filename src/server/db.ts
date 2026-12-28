import "server-only";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { getEnv } from "../config/env";

const globalDb = globalThis as typeof globalThis & { crmDb?: PrismaClient };
let productionDb: PrismaClient | undefined;
export function getDb() {
  const env = getEnv();
  if (env.NODE_ENV === "production") {
    productionDb ??= new PrismaClient({ adapter: new PrismaPg({ connectionString: env.DATABASE_URL, max: 10 }) });
    return productionDb;
  }
  globalDb.crmDb ??= new PrismaClient({ adapter: new PrismaPg({ connectionString: env.DATABASE_URL, max: 5 }) });
  return globalDb.crmDb;
}
