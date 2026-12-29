import { randomBytes } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";
import { parse } from "dotenv";
import { setTimeout as delay } from "node:timers/promises";

const required = [
  "POSTGRES_PASSWORD",
  "DATABASE_URL",
  "BETTER_AUTH_SECRET",
  "BETTER_AUTH_URL",
  "APP_URL",
  "TRUSTED_ORIGINS",
  "SMTP_HOST",
  "SMTP_PORT",
  "MAIL_FROM",
  "LOG_LEVEL",
  "TEST_DATABASE_URL",
];
async function inspectExisting() {
  let missing = [];
  for (let attempt = 0; attempt < 6; attempt++) {
    const values = parse(readFileSync(".env"));
    missing = required.filter((key) => !values[key]?.trim());
    if (!missing.length || attempt === 5) break;
    await delay(20);
  }
  if (missing.length) {
    console.error(
      "Existing .env preserved. Missing variables: " + missing.join(", "),
    );
    console.error(
      "Add these variables manually using .env.example as a guide. Existing values were not changed.",
    );
    process.exitCode = 1;
  } else console.log("Existing .env preserved. No changes required.");
}
if (process.env.NODE_ENV === "production") {
  console.error("Local environment setup is disabled in production.");
  process.exitCode = 1;
} else {
  const password = randomBytes(24).toString("base64url");
  const secret = randomBytes(48).toString("base64url");
  const content = [
    "POSTGRES_PASSWORD=" + password,
    "DATABASE_URL=postgresql://crm:" +
      password +
      "@127.0.0.1:5432/crm_dev?schema=public",
    "BETTER_AUTH_SECRET=" + secret,
    "BETTER_AUTH_URL=http://localhost:3000",
    "APP_URL=http://localhost:3000",
    "TRUSTED_ORIGINS=http://localhost:3000",
    "SMTP_HOST=127.0.0.1",
    "SMTP_PORT=1025",
    "MAIL_FROM=crm@example.test",
    "LOG_LEVEL=info",
    "TEST_DATABASE_URL=postgresql://crm:" +
      password +
      "@127.0.0.1:5432/crm_test?schema=public",
    "",
  ].join("\n");
  try {
    writeFileSync(".env", content, { flag: "wx", mode: 0o600 });
    console.log("Created local .env with random secrets.");
  } catch (error) {
    if (error?.code !== "EEXIST") throw error;
    await inspectExisting();
  }
}
