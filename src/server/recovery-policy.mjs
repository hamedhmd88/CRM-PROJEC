// Conservative recovery authority for the implemented account administration commands.
export const recoveryPermissions = ["users.change_status", "users.assign_roles", "roles.assign"];
export function hasRecoveryAuthority(grants, delegations) {
  return recoveryPermissions.every(key =>
    grants.some(g => g.permissionKey === key && g.scope === "ORGANIZATION") &&
    delegations.some(g => g.permissionKey === key && g.scope === "ORGANIZATION"));
}
