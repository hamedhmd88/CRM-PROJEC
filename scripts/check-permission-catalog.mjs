import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { resolve } from "node:path";

const registryPath = new URL(
  "../docs/product/requirements/permission-registry.md",
  import.meta.url,
);
const catalogPath = new URL(
  "../src/server/permissions/catalog.json",
  import.meta.url,
);
// This one-time import preserves the existing registry identities. Runtime never reads Markdown.
const implemented = new Set([
  "users.change_status",
  "users.assign_roles",
  "users.revoke_sessions",
  "roles.assign",
  "contacts.view",
  "contacts.create",
  "contacts.update",
  "contacts.archive",
  "contacts.restore",
  "contacts.assign_owner",
  "contacts.assign",
  "contacts.associate_company",
  "contacts.manage_notes",
  "contacts.detect_duplicates",
  "contacts.bulk",
  "companies.view",
]);
const blocked = new Set([
  "contacts.delete",
  "contacts.manage_attachments",
  "auth.remember_session",
]);
const delegationCandidates = new Set([
  "users.change_status",
  "users.assign_roles",
  "roles.assign",
  "contacts.assign_owner",
  "contacts.assign",
]);
const scopeMap = {
  Own: "OWN",
  Assigned: "ASSIGNED",
  Team: "TEAM",
  Organization: "ORGANIZATION",
};

export function parseRegistry(source) {
  return source
    .split(/^### /m)
    .slice(1)
    .map((section) => {
      const header = section.match(/^PERM-(\d{3}) · `([a-z_]+\.[a-z_]+)`/);
      if (!header) throw Error("Invalid permission heading");
      const field = (name) =>
        section
          .match(new RegExp("^- " + name + " · (.+)$", "m"))?.[1]
          ?.trim() ?? "";
      const key = header[2];
      const classification =
        field("Classification").split(";")[0] ||
        (field("Actors").includes("role holders") ? "Role" : "");
      const scopeText = field("Applicable Data Scope").replace(/\.$/, "");
      const scopes = scopeText
        .split(", ")
        .map((s) => scopeMap[s])
        .filter(Boolean);
      const sensitivity =
        field("Sensitivity").replace(/\.$/, "") ||
        (field("Classification").split("; ")[1] ?? "").replace(/\.$/, "");
      const clean = (value) => value.replaceAll("`", "").replace(/\.$/, "");
      return {
        id: "PERM-" + header[1],
        key,
        resource: clean(field("Resource")),
        action: clean(field("Action")),
        classification: classification.replace(/\.$/, ""),
        sensitivity,
        scopes: classification === "Role" ? scopes : [],
        roleAssignable:
          classification === "Role" && scopes.length > 0 && !blocked.has(key),
        delegationEligible:
          classification === "Role" &&
          scopes.length > 0 &&
          !blocked.has(key) &&
          delegationCandidates.has(key),
        approvalStatus: "proposed",
        implementationStatus: blocked.has(key)
          ? "blocked"
          : implemented.has(key)
            ? key === "companies.view"
              ? "partial"
              : "implemented"
            : "defined",
        restrictions: blocked.has(key)
          ? ["policy-blocked"]
          : classification !== "Role"
            ? ["not-role-grant"]
            : [],
        source: {
          classification: field("Classification"),
          scope: scopeText,
          status: field("Status"),
          feature: field("Source feature"),
          requirements: field("Requirements"),
          rules: field("Rules"),
          dependencies: field("Dependencies"),
          decisions: field("Decision history") || field("Policy decisions"),
        },
      };
    });
}
async function main() {
  const rows = parseRegistry(await readFile(registryPath, "utf8"));
  if (process.argv.includes("--initialize")) {
    await writeFile(catalogPath, JSON.stringify(rows, null, 2) + "\n", {
      flag: "wx",
    });
    console.log("Initialized permission catalog for review.");
    return;
  }
  const catalog = JSON.parse(await readFile(catalogPath, "utf8"));
  if (rows.length !== 188 || catalog.length !== rows.length)
    throw Error("Permission count mismatch");
  for (let i = 0; i < rows.length; i++) {
    // Governance decisions may evolve in the catalog. Registry evidence must remain synchronized.
    for (const key of [
      "id",
      "key",
      "resource",
      "action",
      "classification",
      "sensitivity",
      "scopes",
      "source",
    ]) {
      if (JSON.stringify(rows[i][key]) !== JSON.stringify(catalog[i][key]))
        throw Error("Registry mismatch at " + rows[i].id + " " + key);
    }
  }
  const { validateCatalog } =
    await import("../src/server/permissions/catalog.mjs");
  validateCatalog(catalog);
  console.log("Permission catalog verified: " + catalog.length + " records.");
}
if (
  process.argv[1] &&
  resolve(process.argv[1]) === fileURLToPath(import.meta.url)
)
  await main();
