/* eslint-disable @typescript-eslint/no-require-imports -- This offline utility uses Node CommonJS. */
// Offline checks for the repository's design and agent governance.
const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");
const { execFileSync } = require("node:child_process");
const root = path.resolve(__dirname, "..");
process.chdir(root);
const errors = [];
const hash = (file) =>
  crypto.createHash("sha256").update(fs.readFileSync(file)).digest("hex");
const reference =
  "design/references/approved/vr-03-application-shell/VR-03-primary-application-shell.webp";
if (
  !fs.existsSync(reference) ||
  hash(reference) !==
    "96dbe7c18a7abc419eb4f54f3985c3ec9ea78f37bd862fd2040cb7011ef49271"
)
  errors.push("VR-03 checksum mismatch");
const plugin = "design/CRM Design Generator";
const manifest = JSON.parse(
  fs.readFileSync(path.join(plugin, "manifest.json"), "utf8"),
);
if (
  manifest.id !== "1719141011020941554" ||
  !fs.existsSync(path.join(plugin, manifest.main))
)
  errors.push("Plugin identity or entry point mismatch");
const skills = ".agents/skills";
const names = new Set();
for (const dir of fs.readdirSync(skills, { withFileTypes: true })) {
  if (!dir.isDirectory()) continue;
  const file = path.join(skills, dir.name, "SKILL.md");
  if (!fs.existsSync(file)) {
    errors.push("Missing " + file);
    continue;
  }
  const content = fs.readFileSync(file, "utf8").replace(/\r\n/g, "\n");
  const front = content.match(/^---\n([\s\S]*?)\n---\n/);
  const name = front?.[1].match(/^name:\s*(.+)$/m)?.[1]?.trim();
  const description = front?.[1].match(/^description:\s*(.+)$/m)?.[1]?.trim();
  if (!name || name !== dir.name || !description || names.has(name))
    errors.push("Invalid or duplicate skill: " + file);
  names.add(name);
}
const files = execFileSync(
  "git",
  ["ls-files", "--cached", "--others", "--exclude-standard", "-z"],
  { encoding: "utf8" },
)
  .split("\0")
  .filter(Boolean);
let links = 0;
for (const file of files.filter((f) => f.endsWith(".md") && fs.existsSync(f))) {
  const content = fs.readFileSync(file, "utf8");
  for (const match of content.matchAll(/\[[^\]\n]*\]\(([^)\n]+)\)/g)) {
    const target = match[1].split("#")[0].split("?")[0];
    if (!target || /^(?:[a-z][a-z\d+.-]*:|\/)/i.test(target)) continue;
    let decoded;
    try {
      decoded = decodeURIComponent(target);
    } catch {
      errors.push(file + ": invalid URL " + target);
      continue;
    }
    links++;
    if (!fs.existsSync(path.resolve(path.dirname(file), decoded)))
      errors.push(file + ": missing " + target);
  }
}
for (const file of [
  reference,
  plugin + "/code.js",
  ".agents/skills/crm-design-review/SKILL.md",
]) {
  try {
    execFileSync("git", ["check-ignore", "--no-index", "-q", "--", file]);
    errors.push("Required file ignored: " + file);
  } catch (e) {
    if (e.status !== 1) throw e;
  }
}
for (const file of [
  ".design-backups/references-before-visual-reset.zip",
  plugin + "/.build/src/main.js",
  plugin + "/qa/r42-preview/review.html",
]) {
  try {
    execFileSync("git", ["check-ignore", "--no-index", "-q", "--", file]);
  } catch {
    errors.push("Local artifact not ignored: " + file);
  }
}
console.log(
  "Skills: " +
    names.size +
    ", local Markdown links: " +
    links +
    ", errors: " +
    errors.length,
);
if (errors.length) {
  console.error(errors.join("\n"));
  process.exitCode = 1;
}
