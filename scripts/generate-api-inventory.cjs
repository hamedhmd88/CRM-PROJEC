/* eslint-disable @typescript-eslint/no-require-imports -- Offline documentation generator. */
const fs = require("node:fs");
const path = require("node:path");
const root = path.resolve(__dirname, "..");
process.chdir(root);
const permissions = fs
  .readFileSync("docs/product/requirements/permission-registry.md", "utf8")
  .split(/(?=^### PERM-)/m)
  .slice(1)
  .map((block) => ({
    id: block.match(/^### (PERM-\d+)/)?.[1],
    key: block.match(/^### PERM-\d+ · `([^`]+)`/m)?.[1],
    feature: block.match(/^- Source feature · (F-\d\d-\d\d)/m)?.[1],
    scope: block
      .match(/^- Applicable Data Scope · (.+)/m)?.[1]
      ?.replace(/\r$/, ""),
    requirements: block
      .match(/^- Requirements · (.+)/m)?.[1]
      ?.replace(/\r$/, ""),
    rules: block.match(/^- Rules · (.+)/m)?.[1]?.replace(/\r$/, ""),
  }))
  .filter((p) => p.id && p.key);
const matrix = fs.readFileSync(
  "docs/product/requirements/traceability-matrix.md",
  "utf8",
);
const features = [...matrix.matchAll(/^\| (F-\d\d-\d\d) \| ([^|]+) \|/gm)];
const internal = new Set([
  "auth.remember",
  "auth.enforce_lockout",
  "access.evaluate",
  "roles.protect",
  "contacts.delete",
  "companies.delete",
]);
const publicAuth = new Set([
  "auth.login",
  "auth.logout",
  "invitations.accept",
  "passwords.request_reset",
  "passwords.reset",
  "passwords.change",
  "sessions.view",
  "sessions.revoke",
]);
const collection = new Set([
  "view",
  "create",
  "manage",
  "configure_scope",
  "manage_scoring",
  "manage_sources",
  "manage_stages",
  "reorder_stages",
  "manage_probability",
  "manage_validation",
  "manage_categories",
  "manage_pricing",
  "override",
  "build",
  "execute",
  "use",
  "update_preferences",
  "manage_layout",
  "manage_currency",
  "manage_notifications",
  "manage_security",
]);
const aliases = {
  price_lists: "price-lists",
  custom_fields: "custom-fields",
  auth: "auth",
  calendar: "calendar",
  dashboard: "dashboard",
  analytics: "analytics",
  audit: "audit",
  profile: "profile",
  settings: "settings",
  search: "search",
  favorites: "favorites",
};
const action = (a) => a.replaceAll("_", "-");
function transport(p) {
  const [resource, verb] = p.key.split(".");
  if (internal.has(p.key))
    return {
      route: ["contacts.delete", "companies.delete"].includes(p.key)
        ? "Disabled pending OQ-042"
        : "Internal policy",
      method: "",
      profile: "policy",
    };
  if (publicAuth.has(p.key))
    return {
      route: "Provider / CRM auth boundary",
      method: "",
      profile: "identity",
    };
  const base = "/api/v1/" + (aliases[resource] || resource);
  if (p.key === "search.use")
    return { method: "GET", route: "/api/v1/search", profile: "search" };
  if (p.key === "profile.update")
    return { method: "PATCH", route: "/api/v1/profile", profile: "update" };
  if (p.key === "profile.update_preferences")
    return {
      method: "PATCH",
      route: "/api/v1/profile/preferences",
      profile: "update",
    };
  if (p.key === "notifications.preferences")
    return {
      method: "PATCH",
      route: "/api/v1/notifications/preferences",
      profile: "update",
    };
  if (
    verb === "view" &&
    ["dashboard", "analytics", "settings", "profile", "calendar"].includes(
      resource,
    )
  )
    return { method: "GET", route: base, profile: "read" };
  if (verb === "view")
    return { method: "GET", route: base, profile: "collection" };
  if (verb === "view_details")
    return { method: "GET", route: base + "/{id}", profile: "detail" };
  if (verb === "create")
    return { method: "POST", route: base, profile: "create" };
  if (verb === "update" && ["profile", "settings"].includes(resource))
    return { method: "PATCH", route: base, profile: "update" };
  if (verb === "update")
    return { method: "PATCH", route: base + "/{id}", profile: "update" };
  if (verb.startsWith("view_"))
    return {
      method: "GET",
      route:
        base +
        (["permissions", "imports", "audit"].includes(resource)
          ? ""
          : "/{id}") +
        "/" +
        action(verb.slice(5)),
      profile: "read",
    };
  const globalActions = new Set([
    "users.invite",
    "users.create",
    "roles.clone",
    "teams.transfer",
    "orders.create_from_quote",
    "orders.export",
    "contacts.bulk",
    "contacts.import",
    "contacts.export",
    "companies.bulk",
    "reports.export",
    "notifications.mark_read",
    "imports.execute",
    "exports.execute",
    "profile.update",
    "settings.manage",
    "favorites.manage",
  ]);
  const target =
    collection.has(verb) || globalActions.has(p.key) ? "" : "/{id}";
  return {
    method: "POST",
    route: base + target + "/actions/" + action(verb),
    profile: "command",
  };
}
// Shared projections and UI interactions linked to an existing permission.
const shared = {
  "01-09": "access.evaluate",
  "02-02": "analytics.view",
  "02-05": "analytics.view_financial",
  "02-06": "analytics.view",
  "02-07": "activities.view",
  "02-08": "teams.view_performance",
  "02-10": "dashboard.manage_layout",
  "02-11": "dashboard.manage_layout",
  "02-12": "dashboard.manage_layout",
  "02-13": "dashboard.view",
  "03-02": "contacts.view",
  "03-05": "contacts.view",
  "04-02": "companies.view",
  "04-05": "companies.classify",
  "04-06": "companies.update",
  "05-04": "leads.view",
  "05-11": "leads.assign",
  "06-04": "deals.update",
  "06-06": "deals.update",
  "06-07": "deals.view",
  "06-10": "activities.view",
  "06-12": "deals.close_lost",
  "06-14": "deals.close_won,deals.close_lost,deals.move_stage",
  "07-03": "deals.view",
  "07-09": "pipelines.manage_stages",
  "07-10": "deals.view",
  "07-11": "pipelines.view",
  "07-12": "deals.view_history",
  "07-13": "deals.move_stage",
  "08-02": "products.view",
  "08-05": "products.update",
  "08-08": "products.manage_pricing",
  "09-03": "quotes.view",
  "09-04": "quotes.update",
  "09-07": "quotes.view",
  "09-09": "quotes.update",
  "10-02": "orders.view",
  "10-04": "orders.view",
  "10-06": "orders.view",
  "10-08": "orders.view",
  "10-09": "analytics.view_financial",
  "11-02": "tasks.view",
  "11-03": "tasks.view",
  "11-04": "tasks.view",
  "11-05": "tasks.update",
  "11-06": "tasks.update",
  "11-12": "calendar.view",
  "11-14": "activities.view",
  "12-02": "calendar.view",
  "12-03": "calendar.view",
  "12-04": "calendar.view",
  "12-05": "calendar.view",
  "12-06": "calendar.view",
  "12-08": "calendar.manage",
  "12-09": "calendar.manage",
  "12-11": "calendar.view",
  "12-12": "calendar.view",
  "13-02": "analytics.view_financial",
  "13-03": "analytics.view",
  "13-04": "analytics.view",
  "13-05": "analytics.view",
  "13-06": "analytics.view",
  "13-07": "teams.view_performance",
  "13-08": "analytics.view",
  "13-09": "reports.view",
  "13-10": "reports.view",
  "15-06": "permissions.view",
  "17-02": "notifications.view",
  "17-03": "notifications.view",
  "17-05": "notifications.mark_read",
  "17-06": "notifications.view",
  "17-08": "notifications.view",
  "17-09": "notifications.view",
  "18-02": "audit.view",
  "18-03": "audit.view",
  "18-04": "audit.view",
  "18-05": "audit.view",
  "18-06": "audit.view",
  "18-07": "audit.view",
  "18-09": "audit.view",
  "18-11": "audit.view",
  "19-03": "profile.update_preferences",
  "19-04": "profile.update_preferences",
  "19-05": "settings.manage",
  "19-07": "settings.manage",
  "19-08": "pipelines.update",
  "20-02": "profile.update",
  "20-03": "passwords.change",
  "20-05": "profile.update_preferences",
  "20-06": "profile.update_preferences",
  "20-07": "dashboard.manage_layout",
  "20-08": "sessions.view",
  "20-09": "notifications.preferences",
  "21-02": "search.use",
  "21-03": "access.evaluate",
  "21-05": "favorites.manage",
  "21-06": "access.evaluate",
  "21-07": "access.evaluate",
  "21-08": "search.use",
  "21-09": "access.evaluate",
  "22-02": "imports.execute",
  "22-03": "imports.execute",
  "22-04": "imports.execute",
  "22-05": "imports.execute",
  "22-06": "imports.execute",
  "22-09": "exports.execute",
  "22-10": "exports.execute",
  "22-11": "exports.execute",
  "22-12": "imports.view_history",
};
const byKey = new Map(permissions.map((p) => [p.key, p]));
const issues = [];
const rows = features.map(([, id, name]) => {
  const direct = permissions.filter((p) => p.feature === id).map((p) => p.key);
  const key = shared[id.slice(2)];
  const sharedKeys = key ? key.split(",") : [];
  for (const k of sharedKeys) if (!byKey.has(k)) issues.push("Unknown " + k);
  const keys = [...new Set([...direct, ...sharedKeys])];
  if (!keys.length) issues.push("Unmapped " + id);
  return [
    id,
    name.trim(),
    keys
      .map((k) => byKey.get(k))
      .filter(Boolean)
      .map((p) => p.id)
      .join(", "),
    key ? "Shared projection or interaction" : "Source permission",
  ];
});
let out =
  "# API and internal operation inventory\n\nGenerated from the permission registry and requirements matrix by `node scripts/generate-api-inventory.cjs`. These are proposed transport contracts, not approved grants or implemented routes. Each row inherits the [API conventions](api-contracts.md) and [backend profiles](backend-specifications.md). Permission scope and FR/BR references remain owned by the source registry.\n\n";
out +=
  "## Operations\n\n| ID | Permission or policy | Transport | Profile | Source feature | Scope | Requirements | Rules |\n| --- | --- | --- | --- | --- | --- | --- | --- |\n";
for (const p of permissions) {
  const t = transport(p);
  out +=
    "| " +
    p.id.replace("PERM-", t.method ? "API-" : "INT-") +
    " | " +
    p.key +
    " | " +
    (t.method ? t.method + " " + t.route : t.route) +
    " | " +
    t.profile +
    " | " +
    (p.feature || "—") +
    " | " +
    p.scope +
    " | " +
    p.requirements +
    " | " +
    p.rules +
    " |\n";
}
const detailResources = new Set([
  "contacts",
  "companies",
  "leads",
  "deals",
  "pipelines",
  "products",
  "quotes",
  "orders",
  "tasks",
  "activities",
  "reports",
  "notifications",
]);
const details = permissions.filter(
  (p) => p.key.endsWith(".view") && detailResources.has(p.key.split(".")[0]),
);
for (const p of details) {
  const resource = p.key.split(".")[0];
  out +=
    "| " +
    p.id.replace("PERM-", "API-") +
    "-detail | " +
    p.key +
    " | GET /api/v1/" +
    resource +
    "/{id} | detail | " +
    p.feature +
    " | " +
    p.scope +
    " | " +
    p.requirements +
    " | " +
    p.rules +
    " |\n";
}
const sharedRoutes = [
  ["API-S01", "access.evaluate", "GET /api/v1/session", "session"],
  [
    "API-S02",
    "notifications.view",
    "GET /api/v1/notifications/stream",
    "stream",
  ],
  [
    "API-S03",
    "imports.view_history",
    "GET /api/v1/operations/{id}",
    "operation-status",
  ],
  [
    "API-S04",
    "contacts.manage_attachments",
    "POST /api/v1/files",
    "private-upload",
  ],
  [
    "API-S05",
    "contacts.manage_attachments",
    "GET /api/v1/files/{id}/content",
    "private-download",
  ],
  [
    "API-S06",
    "invitations.accept",
    "POST /api/v1/invitations/actions/accept",
    "invitation-acceptance",
  ],
];
for (const [id, key, route, profile] of sharedRoutes) {
  const p = byKey.get(key);
  if (!p) throw Error("Unknown shared policy " + key);
  out +=
    "| " +
    id +
    " | " +
    key +
    " | " +
    route +
    " | " +
    profile +
    " | " +
    p.feature +
    " | " +
    p.scope +
    " | " +
    p.requirements +
    " | " +
    p.rules +
    " |\n";
}
out +=
  "\n## Feature traceability\n\nShared mappings identify a supporting policy or projection. UI-only behavior remains client-side and does not create a new endpoint. Feature-specific requirements and acceptance criteria remain in the [requirements matrix](../product/requirements/traceability-matrix.md).\n\n| Feature | Name | Operation source IDs | Mapping |\n| --- | --- | --- | --- |\n";
for (const row of rows) out += "| " + row.join(" | ") + " |\n";
const coverage = fs.readFileSync("docs/architecture/coverage.md", "utf8");
const modules = coverage
  .split(/\r?\n/)
  .filter((line) => /^\| MOD-\d\d F-/.test(line))
  .map((line) => line.split("|").map((x) => x.trim()));
out +=
  "\n## Module ownership\n\nResolve each module's feature, FR, BR, AC, ENT and INV references in the linked source matrix. All operations inherit the security, transaction and test profiles. Module ownership and ADRs below come from [architecture coverage](coverage.md).\n\n| Module | Owner | ADR | Validation phases |\n| --- | --- | --- | --- |\n";
for (const m of modules) {
  const id = m[1].match(/MOD-\d\d/)[0];
  out += "| " + id + " | " + m[2] + " | " + m[3] + " | " + m[5] + " |\n";
}
const inputs = {
  revoke: "authorized session ID or all own sessions",
  login: "identifier, password, remember",
  logout: "current session",
  accept: "single-use invitation token, password",
  request_reset: "identifier",
  reset: "single-use reset token, new password",
  change: "current password, new password",
  remember: "remember preference",
  enforce_lockout: "trusted attempt context",
  evaluate: "actor, action, resource and scope",
  view: "normalized collection query or singleton context",
  view_details: "path id",
  create: "strict domain create DTO",
  update: "expectedVersion and editable domain fields",
  invite: "eligible identity and permitted initial grants",
  change_status: "expectedVersion, target status and reason",
  assign_roles: "expectedVersion, role IDs",
  assign_teams: "expectedVersion, team IDs",
  view_activity: "path id and cursor",
  revoke_sessions: "path id and session selection",
  manage: "expectedVersion and resource-specific management DTO",
  configure_scope: "expectedVersion, scope rules",
  assign: "expectedVersion, authorized target IDs",
  view_effective: "authorized subject reference",
  protect: "trusted recovery administrator state",
  view_audit: "scoped audit query",
  assign_manager: "expectedVersion, manager ID",
  manage_members: "expectedVersion, member changes",
  view_performance: "path id and date range",
  archive: "expectedVersion and reason when required",
  restore: "expectedVersion",
  delete: "expectedVersion and policy gate",
  clone: "source ID and new role key",
  transfer: "expectedVersion, source and destination IDs",
  assign_owner: "expectedVersion, owner ID",
  associate_company: "expectedVersion, company ID or explicit unlink",
  manage_tags: "expectedVersion, tag IDs",
  manage_segments: "expectedVersion, segment IDs",
  manage_notes: "parent ID, note text and version",
  manage_attachments:
    "parent ID, private upload reference and approved metadata",
  view_timeline: "path id and cursor",
  view_deals: "path id and collection query",
  detect_duplicates: "scoped matching fields",
  bulk: "bounded IDs, versions, action and action inputs",
  import: "upload ID, mapping, preview and duplicate policy",
  export: "allowed fields, filters and dataset",
  classify: "expectedVersion, classification inputs",
  view_contacts: "path id and collection query",
  view_revenue: "path id, period and currency",
  qualify: "expectedVersion and qualification decision",
  convert: "expectedVersion, authorized target references or creation inputs",
  review_duplicates: "scoped candidate references",
  override_duplicate: "expectedVersion and reason",
  view_conversion_history: "path id and cursor",
  manage_sources: "expectedVersion and source configuration",
  manage_scoring: "expectedVersion and versioned scoring configuration",
  view_analytics: "authorized period, dimensions and currency",
  manage_products: "expectedVersion and product references",
  override_probability: "expectedVersion, probability and reason",
  move_stage: "expectedVersion, pipelineId and stageId",
  transfer_pipeline: "expectedVersion, target pipeline and stage",
  close_won: "expectedVersion and closure inputs",
  close_lost: "expectedVersion and lost reason",
  reopen: "expectedVersion and reason",
  view_history: "scoped cursor and target where applicable",
  manage_stages: "expectedVersion and stage definitions",
  reorder_stages: "expectedVersion and ordered stage IDs",
  manage_probability: "expectedVersion and stage defaults",
  manage_validation: "expectedVersion and approved rule configuration",
  deactivate: "expectedVersion",
  reactivate: "expectedVersion",
  manage_categories: "expectedVersion and category IDs",
  manage_pricing: "expectedVersion and effective price inputs",
  override: "expectedVersion, authorized override and reason",
  issue: "expectedVersion and validated quote lines",
  revise: "expectedVersion and source quote version",
  record_acceptance: "expectedVersion and acceptance evidence",
  record_rejection: "expectedVersion and rejection evidence",
  cancel: "expectedVersion and reason",
  override_price: "expectedVersion, line ID, price and reason",
  override_discount: "expectedVersion, discount and reason",
  generate_pdf: "source version and locale",
  view_versions: "path id and cursor",
  create_from_quote: "accepted quote ID and version",
  confirm: "expectedVersion",
  complete: "expectedVersion",
  manage_recurrence: "expectedVersion, recurrence rule, zone and edit scope",
  manage_reminders: "expectedVersion and reminder configuration",
  manage_layout: "expectedVersion, ordered widgets and dimensions",
  view_financial: "authorized period and currency",
  build: "validated report definition and version",
  mark_read: "bounded recipient-owned notification IDs",
  preferences: "validated notification preferences",
  view_security: "authorized security audit query",
  manage_currency: "expectedVersion and approved currency settings",
  manage_notifications: "expectedVersion and notification settings",
  manage_security: "expectedVersion and approved security settings",
  update_preferences: "expectedVersion, locale, theme and timezone",
  use: "bounded query and allowed resource types",
  execute: "validated job inputs and preview reference",
};
const verbs = new Set(permissions.map((p) => p.key.split(".")[1]));
for (const verb of verbs)
  if (!inputs[verb] && !verb.startsWith("view_"))
    throw Error("Missing input profile " + verb);
out +=
  "\n## Input profiles\n\nThese proposed inputs inherit the domain field allowlists and [execution rules](backend-specifications.md). Read projections always enforce current scope. Commands require an idempotency key when they have a durable consequential outcome. Provider inputs remain controlled by the verified provider adapter.\n\n| Action | Input |\n| --- | --- |\n";
for (const verb of [...verbs].sort())
  out +=
    "| " +
    verb +
    " | " +
    (inputs[verb] || "scoped target and typed query") +
    " |\n";
out +=
  "\n## Counts\n\n" +
  (permissions.length + details.length + sharedRoutes.length) +
  " operations, " +
  (permissions.filter((p) => transport(p).method).length +
    details.length +
    sharedRoutes.length) +
  " HTTP proposals, " +
  permissions.filter((p) => !transport(p).method).length +
  " provider, disabled or internal policies, " +
  rows.length +
  " feature mappings. HTTP detail reads may share a collection permission.\n";
if (issues.length) throw Error(issues.join("\n"));
const dest = "docs/architecture/api-inventory.md";
if (process.argv.includes("--check")) {
  if (fs.readFileSync(dest, "utf8") !== out)
    throw Error("Inventory differs; regenerate it");
} else fs.writeFileSync(dest, out);
console.log(permissions.length + " operations, " + rows.length + " features");
