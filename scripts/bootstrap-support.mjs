import "dotenv/config";
import { readFile, mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { createInterface, emitKeypressEvents } from "node:readline";
import { createHash } from "node:crypto";
import { localDb } from "./local-db.mjs";
import { validBootstrapEmail } from "../src/server/permissions/bootstrap-service.mjs";
import { approvalMatches } from "../src/server/permissions/bootstrap-profile.mjs";

export function configuration(args = process.argv) {
  const emailArg = args.find((a) => a.startsWith("--email="));
  const email = (emailArg?.slice(8) ?? "admin@crm.local").trim().toLowerCase();
  if (!validBootstrapEmail(email)) throw Error("INVALID_EMAIL");
  if (process.env.NODE_ENV === "production") throw Error("LOCAL_ONLY");
  let db, auth, app;
  try {
    db = new URL(process.env.DATABASE_URL);
    auth = new URL(process.env.BETTER_AUTH_URL);
    app = new URL(process.env.APP_URL);
  } catch {
    throw Error("INVALID_CONFIGURATION");
  }
  const local = (u) => ["localhost", "127.0.0.1", "[::1]"].includes(u.hostname);
  if (
    !local(db) ||
    db.pathname !== "/crm_dev" ||
    !["postgres:", "postgresql:"].includes(db.protocol) ||
    [...db.searchParams].some(([k, v]) => k !== "schema" || v !== "public") ||
    db.hash ||
    !local(auth) ||
    !local(app) ||
    !["http:", "https:"].includes(auth.protocol) ||
    !["http:", "https:"].includes(app.protocol) ||
    auth.origin !== app.origin ||
    !process.env.BETTER_AUTH_SECRET ||
    process.env.BETTER_AUTH_SECRET.length < 32 ||
    !process.env.TRUSTED_ORIGINS?.split(",")
      .map((s) => s.trim())
      .includes(app.origin) ||
    !process.env.SMTP_HOST ||
    !Number.isInteger(Number(process.env.SMTP_PORT)) ||
    Number(process.env.SMTP_PORT) < 1 ||
    Number(process.env.SMTP_PORT) > 65535 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(process.env.MAIL_FROM ?? "")
  )
    throw Error("INVALID_CONFIGURATION");
  const target = createHash("sha256")
    .update(db.hostname + ":" + (db.port || "5432") + db.pathname)
    .digest("hex");
  return { email, target, db: localDb() };
}
const approvalPath = resolve(".local/admin-bootstrap-approval.json");
export async function readApproval() {
  try {
    return JSON.parse(await readFile(approvalPath, "utf8"));
  } catch (error) {
    if (error.code === "ENOENT") return null;
    throw Error("INVALID_APPROVAL_FILE");
  }
}
export async function saveApproval(approval) {
  await mkdir(resolve(".local"), { recursive: true, mode: 0o700 });
  await writeFile(approvalPath, JSON.stringify(approval, null, 2) + "\n", {
    flag: "wx",
    mode: 0o600,
  });
}
export async function question(prompt) {
  if (!process.stdin.isTTY || !process.stdout.isTTY)
    throw Error("INTERACTIVE_TERMINAL_REQUIRED");
  const rl = createInterface({ input: process.stdin, output: process.stdout });
  try {
    return await new Promise((resolve) => rl.question(prompt, resolve));
  } finally {
    rl.close();
  }
}
export async function secretPrompt(prompt) {
  const input = process.stdin;
  if (
    !input.isTTY ||
    !process.stdout.isTTY ||
    typeof input.setRawMode !== "function"
  )
    throw Error("INTERACTIVE_TERMINAL_REQUIRED");
  process.stdout.write(prompt);
  emitKeypressEvents(input);
  const previous = input.isRaw;
  input.setRawMode(true);
  input.resume();
  return await new Promise((resolve, reject) => {
    let value = "";
    const finish = (error) => {
      input.off("keypress", onKey);
      input.setRawMode(!!previous);
      input.pause();
      process.stdout.write("\n");
      if (error) reject(error);
      else resolve(value);
    };
    function onKey(text, key) {
      if (key?.ctrl && key.name === "c") return finish(Error("CANCELLED"));
      if (key?.name === "return" || key?.name === "enter") return finish();
      if (key?.name === "backspace") {
        value = Array.from(value).slice(0, -1).join("");
        return;
      }
      if (text && !key?.ctrl && !key?.meta && !/[\r\n\x00-\x1f]/.test(text))
        value += text;
    }
    input.on("keypress", onKey);
  });
}
export function approved(approval, config) {
  return approvalMatches(approval, config.target, config.email);
}
export function safeFailure(error) {
  const known = [
    "INVALID_EMAIL",
    "LOCAL_ONLY",
    "INVALID_CONFIGURATION",
    "PROTECTED_ROLE_MISSING",
    "BOOTSTRAP_ALREADY_USED",
    "IDENTITY_EXISTS_REVIEW_REQUIRED",
    "PERMISSION_SYNC_REQUIRED",
    "UNKNOWN_DATABASE_PERMISSIONS_REVIEW_REQUIRED",
    "RECOVERY_AUTHORITY_EXISTS",
    "PROFILE_APPROVAL_REQUIRED",
    "PASSWORD_POLICY",
    "INTERACTIVE_TERMINAL_REQUIRED",
    "CANCELLED",
    "INVALID_APPROVAL_FILE",
    "VERIFICATION_FAILED",
  ];
  console.error(
    known.includes(error?.message)
      ? error.message
      : "BOOTSTRAP_OPERATION_FAILED — check local configuration and database availability.",
  );
  process.exitCode = 1;
}
