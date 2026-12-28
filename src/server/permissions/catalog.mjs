import records from "./catalog.json" with { type: "json" };

const classifications = new Set(["Role", "Public", "Self", "System"]);
const scopes = new Set(["OWN", "ASSIGNED", "TEAM", "ORGANIZATION"]);
export function validateCatalog(rows) {
  const ids = new Set(), keys = new Set();
  for (const row of rows) {
    if (!/^PERM-\d{3}$/.test(row.id) || !/^[a-z_]+\.[a-z_]+$/.test(row.key) ||
      row.key !== row.resource + "." + row.action || ids.has(row.id) || keys.has(row.key) ||
      !classifications.has(row.classification) || !["Standard", "Sensitive", "High impact"].includes(row.sensitivity) ||
      !Array.isArray(row.scopes) || row.scopes.some(s => !scopes.has(s)) || new Set(row.scopes).size !== row.scopes.length ||
      typeof row.roleAssignable !== "boolean" || typeof row.delegationEligible !== "boolean" ||
      !["proposed", "approved", "rejected"].includes(row.approvalStatus) ||
      !["defined", "implemented", "partial", "blocked"].includes(row.implementationStatus) ||
      !Array.isArray(row.restrictions) || row.restrictions.some(r => !["policy-blocked", "not-role-grant"].includes(r)) ||
      (row.roleAssignable && (row.classification !== "Role" || !row.scopes.length || row.restrictions.length)) ||
      (row.delegationEligible && !row.roleAssignable) ||
      (row.implementationStatus === "blocked" && row.roleAssignable)) throw Error("Invalid permission metadata");
    ids.add(row.id); keys.add(row.key);
  }
  return true;
}
validateCatalog(records);
export const permissionCatalog = records;
const byKey = new Map(records.map(row => [row.key, row]));

// A proposed permission needs explicit local approval before provisioning. Delegation is a separate grant.
export function permissionEligible(key, scope, delegation = false) {
  const row = byKey.get(key);
  return !!row && row.roleAssignable && row.scopes.includes(scope) &&
    ["implemented", "partial"].includes(row.implementationStatus) && row.approvalStatus !== "rejected" &&
    (!delegation || row.delegationEligible);
}

// General role assignment requires a product-approved permission. The initial
// local profile has its own narrowly scoped, explicit operator approval.
export function roleAssignmentEligible(key, scope, delegation = false) {
  return byKey.get(key)?.approvalStatus === "approved" && permissionEligible(key, scope, delegation);
}
