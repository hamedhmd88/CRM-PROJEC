import { randomBytes } from "node:crypto";
import { writeFileSync } from "node:fs";

const password = randomBytes(24).toString("base64url");
const secret = randomBytes(48).toString("base64url");
const content = [
  "POSTGRES_PASSWORD=" + password,
  "DATABASE_URL=postgresql://crm:" + password + "@127.0.0.1:5432/crm_dev?schema=public",
  "BETTER_AUTH_SECRET=" + secret,
  "BETTER_AUTH_URL=http://localhost:3000",
  "APP_URL=http://localhost:3000",
  "TRUSTED_ORIGINS=http://localhost:3000",
  "SMTP_HOST=127.0.0.1",
  "SMTP_PORT=1025",
  "MAIL_FROM=crm@example.test",
  "LOG_LEVEL=info",
  "TEST_DATABASE_URL=postgresql://crm:" + password + "@127.0.0.1:5432/crm_test?schema=public",
  "",
].join("\n");
writeFileSync(".env", content, { flag: "wx", mode: 0o600 });
console.log("Created local .env. Existing files are never overwritten.");
