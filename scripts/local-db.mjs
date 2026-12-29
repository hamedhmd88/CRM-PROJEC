import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
export function localDb(test = false) {
  const value = test ? process.env.TEST_DATABASE_URL : process.env.DATABASE_URL;
  if (!value || process.env.NODE_ENV === "production")
    throw new Error("Local database configuration required");
  const url = new URL(value);
  const name = url.pathname.slice(1);
  if (
    !["localhost", "127.0.0.1", "[::1]"].includes(url.hostname) ||
    !(test
      ? /^crm_(test|phase15_test)$/.test(name)
      : /^crm_(dev|test|phase15_test)$/.test(name))
  ) {
    throw new Error("Refusing non-local or unexpected database");
  }
  return new PrismaClient({
    adapter: new PrismaPg({ connectionString: value, max: 3 }),
  });
}
