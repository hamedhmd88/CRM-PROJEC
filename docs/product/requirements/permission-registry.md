# Permission registry

Status · Existing records remain proposed unless explicitly approved. Product policies are recorded in PD-020 and PD-025. Keys and records are candidates for review. Role grants are defined in the [role matrix](role-permission-matrix.md). Shared guards are owned by [organization and access](organization-and-access.md).

The [structured permission catalog](../../../src/server/permissions/catalog.json) owns machine-readable identity, scope, classification and enforcement metadata. This registry retains human-readable requirements and policy evidence. Run `npm run check:permissions` to validate identity and source metadata synchronization. Local bootstrap approval does not change the proposed status of the product role matrix.

## Naming and classification

Keys use `resource.action` in lowercase ASCII with underscores for multiword actions. Keys are stable machine values and are never localized. Each key identifies one operation. Public and self-service capabilities remain subject to eligibility checks. System capabilities are never assignable to roles. Role capabilities require an explicit grant and applicable scope. Sensitive operations require current authorization, audit attribution and applicable safeguards.

The scope column describes the proposed boundary. Organization scope is restricted to the single organization. Team scope requires an eligible team relationship. Record-specific evaluation follows the shared rules. None indicates that record scope does not apply. See [decision history and open questions](open-questions.md) for policy and pending grants.

## Records

### PERM-001 · `auth.login`

- Resource · `auth`
- Action · `login`
- Description · Authenticate eligible accounts.
- Actors · Unauthenticated or eligible credential holder.
- Classification · Public; Sensitive.
- Applicable Data Scope · None.
- Source feature · F-01-01 (Login / Logout).
- Requirements · FR-001; AC-001, AC-002.
- Rules · BR-002, BR-008, BR-009, BR-010, BR-011, BR-021, BR-022.
- Dependencies · Eligibility and current lifecycle state.
- Decision history · OQ-011, OQ-013, OQ-015, OQ-018, OQ-019.
- Status · Proposed.

### PERM-002 · `auth.logout`

- Resource · `auth`
- Action · `logout`
- Description · End the current session.
- Actors · Authenticated eligible user.
- Classification · Self; Standard.
- Applicable Data Scope · Own session.
- Source feature · F-01-01 (Login / Logout).
- Requirements · FR-001; AC-001, AC-002.
- Rules · BR-002, BR-008, BR-009, BR-010, BR-011, BR-021, BR-022.
- Dependencies · Eligibility and current lifecycle state.
- Decision history · OQ-011, OQ-013, OQ-015, OQ-018, OQ-019.
- Status · Proposed.

### PERM-003 · `invitations.accept`

- Resource · `invitations`
- Action · `accept`
- Description · Accept a valid invitation.
- Actors · Unauthenticated or eligible credential holder.
- Classification · Public; Sensitive.
- Applicable Data Scope · None.
- Source feature · F-01-02 (Invitation Acceptance).
- Requirements · FR-002; AC-003, AC-004.
- Rules · BR-006, BR-007, BR-008, BR-014, BR-020.
- Dependencies · Eligibility and current lifecycle state.
- Decision history · OQ-012, OQ-017.
- Status · Proposed.

### PERM-004 · `passwords.request_reset`

- Resource · `passwords`
- Action · `request_reset`
- Description · Request recovery without disclosing account existence.
- Actors · Unauthenticated or eligible credential holder.
- Classification · Public; Sensitive.
- Applicable Data Scope · None.
- Source feature · F-01-03 (Forgot / Reset Password).
- Requirements · FR-003; AC-005, AC-006.
- Rules · BR-008, BR-009, BR-011, BR-021.
- Dependencies · Eligibility and current lifecycle state.
- Decision history · OQ-013, OQ-014.
- Status · Proposed.

### PERM-005 · `passwords.reset`

- Resource · `passwords`
- Action · `reset`
- Description · Complete valid single-use recovery.
- Actors · Unauthenticated or eligible credential holder.
- Classification · Public; Sensitive.
- Applicable Data Scope · None.
- Source feature · F-01-03 (Forgot / Reset Password).
- Requirements · FR-003; AC-005, AC-006.
- Rules · BR-008, BR-009, BR-011, BR-021.
- Dependencies · Eligibility and current lifecycle state.
- Decision history · OQ-013, OQ-014.
- Status · Proposed.

### PERM-006 · `passwords.change`

- Resource · `passwords`
- Action · `change`
- Description · Change an authenticated user's password.
- Actors · Authenticated eligible user.
- Classification · Self; Sensitive.
- Applicable Data Scope · Own account.
- Source feature · F-01-04 (Change Password).
- Requirements · FR-004; AC-007, AC-008.
- Rules · BR-010, BR-011, BR-020.
- Dependencies · Eligibility and current lifecycle state.
- Decision history · OQ-013, OQ-015.
- Status · Proposed.

### PERM-007 · `sessions.view`

- Resource · `sessions`
- Action · `view`
- Description · Inspect own sessions.
- Actors · Authenticated eligible user.
- Classification · Self; Standard.
- Applicable Data Scope · Own sessions.
- Source feature · F-01-05 (Session Management).
- Requirements · FR-005; AC-009, AC-010.
- Rules · BR-002, BR-010, BR-020.
- Dependencies · Eligibility and current lifecycle state.
- Decision history · OQ-015, OQ-018.
- Status · Proposed.

### PERM-008 · `sessions.revoke`

- Resource · `sessions`
- Action · `revoke`
- Description · Revoke own sessions.
- Actors · Authenticated eligible user.
- Classification · Self; Sensitive.
- Applicable Data Scope · Own sessions.
- Source feature · F-01-05 (Session Management).
- Requirements · FR-005; AC-009, AC-010.
- Rules · BR-002, BR-010, BR-020.
- Dependencies · Eligibility and current lifecycle state.
- Decision history · OQ-015, OQ-018.
- Status · Proposed.

### PERM-009 · `auth.remember`

- Resource · `auth`
- Action · `remember`
- Description · Request a bounded persistent session.
- Actors · Unauthenticated or eligible credential holder.
- Classification · Public; Sensitive.
- Applicable Data Scope · None.
- Source feature · F-01-06 (Remember Me).
- Requirements · FR-006; AC-011, AC-012.
- Rules · BR-010, BR-011.
- Dependencies · Eligibility and current lifecycle state.
- Decision history · OQ-015.
- Status · Proposed.

### PERM-010 · `auth.enforce_lockout`

- Resource · `auth`
- Action · `enforce_lockout`
- Description · Enforce reviewed attempt restrictions.
- Actors · System-controlled process.
- Classification · System; Sensitive.
- Applicable Data Scope · None.
- Source feature · F-01-07 (Account Lockout).
- Requirements · FR-007; AC-013, AC-014.
- Rules · BR-009, BR-021.
- Dependencies · Eligibility and current lifecycle state.
- Decision history · OQ-013.
- Status · Proposed.

### PERM-011 · `access.evaluate`

- Resource · `access`
- Action · `evaluate`
- Description · Evaluate protected access using current grants.
- Actors · System-controlled process.
- Classification · System; Sensitive.
- Applicable Data Scope · Record-specific.
- Source feature · F-01-08 (Protected Routes).
- Requirements · FR-008; AC-015, AC-016.
- Rules · BR-002, BR-010, BR-020.
- Dependencies · Eligibility and current lifecycle state.
- Decision history · OQ-018.
- Status · Proposed.

### PERM-012 · `users.view`

- Resource · `users`
- Action · `view`
- Description · List permitted users.
- Actors · Authorized role holders with an eligible grant.
- Classification · Role; Standard.
- Applicable Data Scope · Organization.
- Source feature · F-14-01 (Users List).
- Requirements · FR-010; AC-019, AC-020.
- Rules · BR-002, BR-012, BR-018.
- Dependencies · Current authorization, eligible scope and delegation boundaries.
- Decision history · OQ-001, OQ-008.
- Status · Proposed.

### PERM-013 · `users.view_details`

- Resource · `users`
- Action · `view_details`
- Description · Inspect permitted user details.
- Actors · Authorized role holders with an eligible grant.
- Classification · Role; Standard.
- Applicable Data Scope · Organization.
- Source feature · F-14-02 (User Details).
- Requirements · FR-011; AC-021, AC-022.
- Rules · BR-002, BR-012, BR-018.
- Dependencies · Current authorization, eligible scope and delegation boundaries.
- Decision history · OQ-001, OQ-008.
- Status · Proposed.

### PERM-014 · `users.create`

- Resource · `users`
- Action · `create`
- Description · Create an account administratively.
- Actors · Authorized role holders with an eligible grant.
- Classification · Role; Sensitive.
- Applicable Data Scope · Organization.
- Source feature · F-14-03 (Create User).
- Requirements · FR-012; AC-023, AC-024.
- Rules · BR-001, BR-005, BR-006, BR-012.
- Dependencies · Current authorization, eligible scope and delegation boundaries.
- Decision history · OQ-009, OQ-010, OQ-011.
- Status · Proposed.

### PERM-015 · `users.invite`

- Resource · `users`
- Action · `invite`
- Description · Issue an invitation.
- Actors · Authorized role holders with an eligible grant.
- Classification · Role; Sensitive.
- Applicable Data Scope · Organization.
- Source feature · F-14-04 (Invite User).
- Requirements · FR-013; AC-025, AC-026.
- Rules · BR-006, BR-007, BR-008, BR-012.
- Dependencies · Current authorization, eligible scope and delegation boundaries.
- Decision history · OQ-012, OQ-017.
- Status · Proposed.

### PERM-016 · `users.update`

- Resource · `users`
- Action · `update`
- Description · Edit permitted user fields.
- Actors · Authorized role holders with an eligible grant.
- Classification · Role; Sensitive.
- Applicable Data Scope · Organization.
- Source feature · F-14-05 (Edit User).
- Requirements · FR-014; AC-027, AC-028.
- Rules · BR-012, BR-024.
- Dependencies · Current authorization, eligible scope and delegation boundaries.
- Decision history · OQ-019.
- Status · Proposed.

### PERM-017 · `users.change_status`

- Resource · `users`
- Action · `change_status`
- Description · Activate, suspend or deactivate within authority.
- Actors · Authorized role holders with an eligible grant.
- Classification · Role; Sensitive.
- Applicable Data Scope · Organization.
- Source feature · F-14-06 (Activate / Deactivate).
- Requirements · FR-015; AC-029, AC-030.
- Rules · BR-005, BR-010, BR-013, BR-020, BR-024.
- Dependencies · Current authorization, eligible scope and delegation boundaries.
- Decision history · OQ-009, OQ-010, OQ-011, OQ-018.
- Status · Proposed.

### PERM-018 · `users.assign_roles`

- Resource · `users`
- Action · `assign_roles`
- Description · Change eligible role assignments.
- Actors · Authorized role holders with an eligible grant.
- Classification · Role; Sensitive.
- Applicable Data Scope · Organization.
- Source feature · F-14-07 (Assign Roles).
- Requirements · FR-016; AC-031, AC-032.
- Rules · BR-004, BR-005, BR-019, BR-020.
- Dependencies · Current authorization, eligible scope and delegation boundaries.
- Decision history · OQ-002, OQ-008, OQ-009, OQ-018.
- Status · Proposed.

### PERM-019 · `users.assign_teams`

- Resource · `users`
- Action · `assign_teams`
- Description · Change eligible team assignments.
- Actors · Authorized role holders with an eligible grant.
- Classification · Role; Sensitive.
- Applicable Data Scope · Organization.
- Source feature · F-14-08 (Assign Teams).
- Requirements · FR-017; AC-033, AC-034.
- Rules · BR-004, BR-014, BR-019, BR-020.
- Dependencies · Current authorization, eligible scope and delegation boundaries.
- Decision history · OQ-003, OQ-004, OQ-005, OQ-018.
- Status · Proposed.

### PERM-020 · `users.view_activity`

- Resource · `users`
- Action · `view_activity`
- Description · Inspect authorized activity history.
- Actors · Authorized role holders with an eligible grant.
- Classification · Role; Sensitive.
- Applicable Data Scope · Organization.
- Source feature · F-14-09 (User Activity).
- Requirements · FR-018; AC-035, AC-036.
- Rules · BR-002, BR-020.
- Dependencies · Current authorization, eligible scope and delegation boundaries.
- Decision history · OQ-010.
- Status · Proposed.

### PERM-021 · `users.revoke_sessions`

- Resource · `users`
- Action · `revoke_sessions`
- Description · Revoke another user's sessions.
- Actors · Authorized role holders with an eligible grant.
- Classification · Role; Sensitive.
- Applicable Data Scope · Organization.
- Source feature · F-14-10 (Session Revocation).
- Requirements · FR-019; AC-037, AC-038.
- Rules · BR-010, BR-012, BR-020.
- Dependencies · Current authorization, eligible scope and delegation boundaries.
- Decision history · OQ-015, OQ-018.
- Status · Proposed.

### PERM-022 · `invitations.manage`

- Resource · `invitations`
- Action · `manage`
- Description · Revoke or resend eligible invitations.
- Actors · Authorized role holders with an eligible grant.
- Classification · Role; Sensitive.
- Applicable Data Scope · Organization.
- Source feature · F-14-11 (Invitation Management).
- Requirements · FR-020; AC-039, AC-040.
- Rules · BR-007, BR-008, BR-012.
- Dependencies · Current authorization, eligible scope and delegation boundaries.
- Decision history · OQ-012, OQ-017.
- Status · Proposed.

### PERM-023 · `roles.view`

- Resource · `roles`
- Action · `view`
- Description · Inspect system role definitions.
- Actors · Authorized role holders with an eligible grant.
- Classification · Role; Standard.
- Applicable Data Scope · Organization.
- Source feature · F-15-01 (System Roles).
- Requirements · FR-021; AC-041, AC-042.
- Rules · BR-005, BR-017.
- Dependencies · Current authorization, eligible scope and delegation boundaries.
- Decision history · OQ-001, OQ-009.
- Status · Proposed.

### PERM-024 · `roles.create`

- Resource · `roles`
- Action · `create`
- Description · Create a custom role.
- Actors · Authorized role holders with an eligible grant.
- Classification · Role; Sensitive.
- Applicable Data Scope · Organization.
- Source feature · F-15-03 (Role Creation).
- Requirements · FR-023; AC-045, AC-046.
- Rules · BR-004, BR-017, BR-019.
- Dependencies · Current authorization, eligible scope and delegation boundaries.
- Decision history · OQ-001, OQ-008.
- Status · Proposed.

### PERM-025 · `roles.update`

- Resource · `roles`
- Action · `update`
- Description · Edit eligible custom roles.
- Actors · Authorized role holders with an eligible grant.
- Classification · Role; Sensitive.
- Applicable Data Scope · Organization.
- Source feature · F-15-04 (Role Editing).
- Requirements · FR-024; AC-047, AC-048.
- Rules · BR-004, BR-005, BR-017, BR-019, BR-024.
- Dependencies · Current authorization, eligible scope and delegation boundaries.
- Decision history · OQ-001, OQ-008, OQ-009.
- Status · Proposed.

### PERM-026 · `permissions.view`

- Resource · `permissions`
- Action · `view`
- Description · Inspect permission matrix and groups.
- Actors · Authorized role holders with an eligible grant.
- Classification · Role; Standard.
- Applicable Data Scope · Organization.
- Source feature · F-15-05 (Permission Matrix).
- Requirements · FR-025; AC-049, AC-050.
- Rules · BR-003, BR-019.
- Dependencies · Current authorization, eligible scope and delegation boundaries.
- Decision history · OQ-001, OQ-007.
- Status · Proposed.

### PERM-027 · `roles.configure_scope`

- Resource · `roles`
- Action · `configure_scope`
- Description · Configure eligible record scopes.
- Actors · Authorized role holders with an eligible grant.
- Classification · Role; Sensitive.
- Applicable Data Scope · Organization.
- Source feature · F-15-07 (Data Scope).
- Requirements · FR-027; AC-053, AC-054.
- Rules · BR-003, BR-018, BR-019.
- Dependencies · Current authorization, eligible scope and delegation boundaries.
- Decision history · OQ-006, OQ-007.
- Status · Proposed.

### PERM-028 · `roles.assign`

- Resource · `roles`
- Action · `assign`
- Description · Assign or remove eligible roles.
- Actors · Authorized role holders with an eligible grant.
- Classification · Role; Sensitive.
- Applicable Data Scope · Organization.
- Source feature · F-15-08 (Role Assignment).
- Requirements · FR-028; AC-055, AC-056.
- Rules · BR-004, BR-005, BR-019, BR-020, BR-024.
- Dependencies · Current authorization, eligible scope and delegation boundaries.
- Decision history · OQ-002, OQ-008, OQ-009.
- Status · Proposed.

### PERM-029 · `permissions.view_effective`

- Resource · `permissions`
- Action · `view_effective`
- Description · Inspect effective grants.
- Actors · Authorized role holders with an eligible grant.
- Classification · Role; Sensitive.
- Applicable Data Scope · Organization.
- Source feature · F-15-09 (Effective Permissions).
- Requirements · FR-029; AC-057, AC-058.
- Rules · BR-003, BR-018, BR-019.
- Dependencies · Current authorization, eligible scope and delegation boundaries.
- Decision history · OQ-002, OQ-007, OQ-018.
- Status · Proposed.

### PERM-030 · `roles.protect`

- Resource · `roles`
- Action · `protect`
- Description · Enforce system role protection.
- Actors · System-controlled process.
- Classification · System; Sensitive.
- Applicable Data Scope · Organization.
- Source feature · F-15-10 (Protected System Roles).
- Requirements · FR-030; AC-059, AC-060.
- Rules · BR-005, BR-017.
- Dependencies · Eligibility and current lifecycle state.
- Decision history · OQ-001, OQ-009.
- Status · Proposed.

### PERM-031 · `permissions.view_audit`

- Resource · `permissions`
- Action · `view_audit`
- Description · Inspect permission change history.
- Actors · Authorized role holders with an eligible grant.
- Classification · Role; Sensitive.
- Applicable Data Scope · Organization.
- Source feature · F-15-11 (Permission Change Audit).
- Requirements · FR-031; AC-061, AC-062.
- Rules · BR-020.
- Dependencies · Current authorization, eligible scope and delegation boundaries.
- Decision history · OQ-019.
- Status · Proposed.

### PERM-032 · `teams.view`

- Resource · `teams`
- Action · `view`
- Description · List teams within authorized scope.
- Actors · Authorized role holders with an eligible grant.
- Classification · Role; Standard.
- Applicable Data Scope · Team.
- Source feature · F-16-01 (Teams List).
- Requirements · FR-032; AC-063, AC-064.
- Rules · BR-002, BR-018.
- Dependencies · Current authorization, eligible scope and delegation boundaries.
- Decision history · OQ-003, OQ-005.
- Status · Proposed.

### PERM-033 · `teams.view_details`

- Resource · `teams`
- Action · `view_details`
- Description · Inspect eligible team details.
- Actors · Authorized role holders with an eligible grant.
- Classification · Role; Standard.
- Applicable Data Scope · Team.
- Source feature · F-16-02 (Team Details).
- Requirements · FR-033; AC-065, AC-066.
- Rules · BR-002, BR-018.
- Dependencies · Current authorization, eligible scope and delegation boundaries.
- Decision history · OQ-005.
- Status · Proposed.

### PERM-034 · `teams.create`

- Resource · `teams`
- Action · `create`
- Description · Create a team.
- Actors · Authorized role holders with an eligible grant.
- Classification · Role; Sensitive.
- Applicable Data Scope · Organization.
- Source feature · F-16-03 (Create / Edit Team).
- Requirements · FR-034; AC-067, AC-068.
- Rules · BR-012, BR-024.
- Dependencies · Current authorization, eligible scope and delegation boundaries.
- Decision history · OQ-003, OQ-019.
- Status · Proposed.

### PERM-035 · `teams.update`

- Resource · `teams`
- Action · `update`
- Description · Edit an eligible team.
- Actors · Authorized role holders with an eligible grant.
- Classification · Role; Sensitive.
- Applicable Data Scope · Team.
- Source feature · F-16-03 (Create / Edit Team).
- Requirements · FR-034; AC-067, AC-068.
- Rules · BR-012, BR-024.
- Dependencies · Current authorization, eligible scope and delegation boundaries.
- Decision history · OQ-003, OQ-019.
- Status · Proposed.

### PERM-036 · `teams.assign_manager`

- Resource · `teams`
- Action · `assign_manager`
- Description · Change an eligible team manager.
- Actors · Authorized role holders with an eligible grant.
- Classification · Role; Sensitive.
- Applicable Data Scope · Team.
- Source feature · F-16-04 (Team Manager).
- Requirements · FR-035; AC-069, AC-070.
- Rules · BR-015, BR-024.
- Dependencies · Current authorization, eligible scope and delegation boundaries.
- Decision history · OQ-005.
- Status · Proposed.

### PERM-037 · `teams.manage_members`

- Resource · `teams`
- Action · `manage_members`
- Description · Manage eligible team memberships.
- Actors · Authorized role holders with an eligible grant.
- Classification · Role; Sensitive.
- Applicable Data Scope · Team.
- Source feature · F-16-05 (Team Members).
- Requirements · FR-036; AC-071, AC-072.
- Rules · BR-014, BR-015, BR-019, BR-020, BR-024.
- Dependencies · Current authorization, eligible scope and delegation boundaries.
- Decision history · OQ-003, OQ-004, OQ-005, OQ-018.
- Status · Proposed.

### PERM-038 · `teams.assign`

- Resource · `teams`
- Action · `assign`
- Description · Assign eligible work to a team.
- Actors · Authorized role holders with an eligible grant.
- Classification · Role; Sensitive.
- Applicable Data Scope · Team.
- Source feature · F-16-06 (Team Assignment).
- Requirements · FR-037; AC-073, AC-074.
- Rules · BR-014, BR-016, BR-013, BR-020.
- Dependencies · Current authorization, eligible scope and delegation boundaries.
- Decision history · OQ-003, OQ-006, OQ-010.
- Status · Proposed.

### PERM-039 · `teams.view_performance`

- Resource · `teams`
- Action · `view_performance`
- Description · Inspect authorized team performance.
- Actors · Authorized role holders with an eligible grant.
- Classification · Role; Sensitive.
- Applicable Data Scope · Team.
- Source feature · F-16-07 (Team Performance).
- Requirements · FR-038; AC-075, AC-076.
- Rules · BR-002, BR-003, BR-018.
- Dependencies · Current authorization, eligible scope and delegation boundaries.
- Decision history · OQ-005, OQ-006.
- Status · Proposed.

### PERM-040 · `teams.configure_scope`

- Resource · `teams`
- Action · `configure_scope`
- Description · Configure team data scope.
- Actors · Authorized role holders with an eligible grant.
- Classification · Role; Sensitive.
- Applicable Data Scope · Organization.
- Source feature · F-16-08 (Team Data Scope).
- Requirements · FR-039; AC-077, AC-078.
- Rules · BR-003, BR-014, BR-016, BR-018, BR-019.
- Dependencies · Current authorization, eligible scope and delegation boundaries.
- Decision history · OQ-003, OQ-006, OQ-007, OQ-018.
- Status · Proposed.

### PERM-041 · `teams.archive`

- Resource · `teams`
- Action · `archive`
- Description · Archive an eligible team.
- Actors · Authorized role holders with an eligible grant.
- Classification · Role; Sensitive.
- Applicable Data Scope · Organization.
- Source feature · F-16-03 (Create / Edit Team).
- Requirements · FR-034; AC-067, AC-068.
- Rules · BR-012, BR-024.
- Dependencies · Current authorization, eligible scope and delegation boundaries.
- Decision history · OQ-003, OQ-019.
- Status · Proposed.

### PERM-042 · `teams.restore`

- Resource · `teams`
- Action · `restore`
- Description · Restore an eligible archived team.
- Actors · Authorized role holders with an eligible grant.
- Classification · Role; Sensitive.
- Applicable Data Scope · Organization.
- Source feature · F-16-03 (Create / Edit Team).
- Requirements · FR-034; AC-067, AC-068.
- Rules · BR-012, BR-024.
- Dependencies · Current authorization, eligible scope and delegation boundaries.
- Decision history · OQ-003, OQ-019.
- Status · Proposed.

### PERM-043 · `roles.delete`

- Resource · `roles`
- Action · `delete`
- Description · Remove an unassigned eligible custom role.
- Actors · Authorized role holders with an eligible grant.
- Classification · Role; Sensitive.
- Applicable Data Scope · Organization.
- Source feature · F-15-02 (Custom Roles).
- Requirements · FR-022; AC-043, AC-044.
- Rules · BR-004, BR-017, BR-019.
- Dependencies · Current authorization, eligible scope and delegation boundaries.
- Decision history · OQ-001, OQ-002.
- Status · Proposed.

### PERM-044 · `roles.clone`

- Resource · `roles`
- Action · `clone`
- Description · Create an eligible custom role from a template.
- Actors · Authorized role holders with an eligible grant.
- Classification · Role; Sensitive.
- Applicable Data Scope · Organization.
- Source feature · F-15-02 (Custom Roles).
- Requirements · FR-022; AC-043, AC-044.
- Rules · BR-004, BR-017, BR-019.
- Dependencies · Current authorization, eligible scope and delegation boundaries.
- Decision history · OQ-001, OQ-002.
- Status · Proposed.

### PERM-045 · `teams.transfer`

- Resource · `teams`
- Action · `transfer`
- Description · Transfer eligible work between teams.
- Actors · Authorized role holders with an eligible grant.
- Classification · Role; Sensitive.
- Applicable Data Scope · Team.
- Source feature · F-16-06 (Team Assignment).
- Requirements · FR-037; AC-073, AC-074.
- Rules · BR-014, BR-016, BR-013, BR-020.
- Dependencies · Current authorization, eligible scope and delegation boundaries.
- Decision history · OQ-003, OQ-006, OQ-010.
- Status · Proposed.

### PERM-046 · `contacts.view`

- Resource · `contacts`
- Action · `view`
- Description · view within eligible contacts records.
- Actors · Authorized role holders with explicit grants.
- Applicable Data Scope · Own, Assigned, Team, Organization.
- Sensitivity · Standard.
- Source feature · F-03-01 (Contacts List).
- Requirements · FR-042, AC-087, AC-088.
- Rules · BR-026, BR-035, BR-039.
- Dependencies · Current grants, eligible scope, delegation and lifecycle guards; related record access remains independent.
- Policy decisions · OQ-040.
- Status · Proposed. Individual grant review remains open in Phase 02.11.


### PERM-047 · `contacts.create`

- Resource · `contacts`
- Action · `create`
- Description · create within eligible contacts records.
- Actors · Authorized role holders with explicit grants.
- Applicable Data Scope · Team, Organization.
- Sensitivity · Sensitive.
- Source feature · F-03-03 (Create / Edit / Delete).
- Requirements · FR-044, AC-091, AC-092.
- Rules · BR-025, BR-029, BR-030, BR-031, BR-040.
- Dependencies · Current grants, eligible scope, delegation and lifecycle guards; related record access remains independent.
- Policy decisions · OQ-040, OQ-022, OQ-028, OQ-029.
- Status · Proposed. Individual grant review remains open in Phase 02.11.


### PERM-048 · `contacts.update`

- Resource · `contacts`
- Action · `update`
- Description · update within eligible contacts records.
- Actors · Authorized role holders with explicit grants.
- Applicable Data Scope · Own, Assigned, Team, Organization.
- Sensitivity · Sensitive.
- Source feature · F-03-03 (Create / Edit / Delete).
- Requirements · FR-044, AC-091, AC-092.
- Rules · BR-025, BR-029, BR-030, BR-031, BR-040.
- Dependencies · Current grants, eligible scope, delegation and lifecycle guards; related record access remains independent.
- Policy decisions · OQ-040, OQ-022, OQ-028, OQ-029.
- Status · Proposed. Individual grant review remains open in Phase 02.11.


### PERM-049 · `contacts.delete`

- Resource · `contacts`
- Action · `delete`
- Description · delete within eligible contacts records.
- Actors · Authorized role holders with explicit grants.
- Applicable Data Scope · Organization.
- Sensitivity · High impact.
- Source feature · F-03-03 (Create / Edit / Delete).
- Requirements · FR-044, AC-091, AC-092.
- Rules · BR-025, BR-029, BR-030, BR-031, BR-040.
- Dependencies · Current grants, eligible scope, delegation and lifecycle guards; related record access remains independent.
- Policy decisions · OQ-040, OQ-022, OQ-028, OQ-029.
- Status · Proposed. Individual grant review remains open in Phase 02.11.


### PERM-050 · `contacts.archive`

- Resource · `contacts`
- Action · `archive`
- Description · archive within eligible contacts records.
- Actors · Authorized role holders with explicit grants.
- Applicable Data Scope · Own, Team, Organization.
- Sensitivity · High impact.
- Source feature · F-03-04 (Archive / Restore).
- Requirements · FR-045, AC-093, AC-094.
- Rules · BR-029, BR-030, BR-040.
- Dependencies · Current grants, eligible scope, delegation and lifecycle guards; related record access remains independent.
- Policy decisions · OQ-040, OQ-027.
- Status · Proposed. Individual grant review remains open in Phase 02.11.


### PERM-051 · `contacts.restore`

- Resource · `contacts`
- Action · `restore`
- Description · restore within eligible contacts records.
- Actors · Authorized role holders with explicit grants.
- Applicable Data Scope · Own, Team, Organization.
- Sensitivity · Sensitive.
- Source feature · F-03-04 (Archive / Restore).
- Requirements · FR-045, AC-093, AC-094.
- Rules · BR-029, BR-030, BR-040.
- Dependencies · Current grants, eligible scope, delegation and lifecycle guards; related record access remains independent.
- Policy decisions · OQ-040, OQ-027.
- Status · Proposed. Individual grant review remains open in Phase 02.11.


### PERM-052 · `contacts.assign_owner`

- Resource · `contacts`
- Action · `assign_owner`
- Description · assign owner within eligible contacts records.
- Actors · Authorized role holders with explicit grants.
- Applicable Data Scope · Team, Organization.
- Sensitivity · High impact.
- Source feature · F-03-07 (Contact Owner).
- Requirements · FR-048, AC-099, AC-100.
- Rules · BR-028, BR-040.
- Dependencies · Current grants, eligible scope, delegation and lifecycle guards; related record access remains independent.
- Policy decisions · OQ-040, OQ-025, OQ-026.
- Status · Proposed. Individual grant review remains open in Phase 02.11.


### PERM-053 · `contacts.assign`

- Resource · `contacts`
- Action · `assign`
- Description · assign within eligible contacts records.
- Actors · Authorized role holders with explicit grants.
- Applicable Data Scope · Team, Organization.
- Sensitivity · Sensitive.
- Source feature · F-03-07 (Contact Owner).
- Requirements · FR-048, AC-099, AC-100.
- Rules · BR-028, BR-040.
- Dependencies · Current grants, eligible scope, delegation and lifecycle guards; related record access remains independent.
- Policy decisions · OQ-040, OQ-025, OQ-026.
- Status · Proposed. Individual grant review remains open in Phase 02.11.


### PERM-054 · `contacts.associate_company`

- Resource · `contacts`
- Action · `associate_company`
- Description · associate company within eligible contacts records.
- Actors · Authorized role holders with explicit grants.
- Applicable Data Scope · Own, Assigned, Team, Organization.
- Sensitivity · Sensitive.
- Source feature · F-03-06 (Company Association).
- Requirements · FR-047, AC-097, AC-098.
- Rules · BR-027, BR-028, BR-040.
- Dependencies · Current grants, eligible scope, delegation and lifecycle guards; related record access remains independent.
- Policy decisions · OQ-040, OQ-024.
- Status · Proposed. Individual grant review remains open in Phase 02.11.


### PERM-055 · `contacts.manage_tags`

- Resource · `contacts`
- Action · `manage_tags`
- Description · manage tags within eligible contacts records.
- Actors · Authorized role holders with explicit grants.
- Applicable Data Scope · Own, Assigned, Team, Organization.
- Sensitivity · Sensitive.
- Source feature · F-03-08 (Tags & Segments).
- Requirements · FR-049, AC-101, AC-102.
- Rules · BR-032, BR-026.
- Dependencies · Current grants, eligible scope, delegation and lifecycle guards; related record access remains independent.
- Policy decisions · OQ-040, OQ-030.
- Status · Proposed. Individual grant review remains open in Phase 02.11.


### PERM-056 · `contacts.manage_segments`

- Resource · `contacts`
- Action · `manage_segments`
- Description · manage segments within eligible contacts records.
- Actors · Authorized role holders with explicit grants.
- Applicable Data Scope · Team, Organization.
- Sensitivity · Sensitive.
- Source feature · F-03-08 (Tags & Segments).
- Requirements · FR-049, AC-101, AC-102.
- Rules · BR-032, BR-026.
- Dependencies · Current grants, eligible scope, delegation and lifecycle guards; related record access remains independent.
- Policy decisions · OQ-040, OQ-030.
- Status · Proposed. Individual grant review remains open in Phase 02.11.


### PERM-057 · `contacts.manage_notes`

- Resource · `contacts`
- Action · `manage_notes`
- Description · manage notes within eligible contacts records.
- Actors · Authorized role holders with explicit grants.
- Applicable Data Scope · Own, Assigned, Team, Organization.
- Sensitivity · Sensitive.
- Source feature · F-03-09 (Notes & Attachments).
- Requirements · FR-050, AC-103, AC-104.
- Rules · BR-033, BR-040.
- Dependencies · Current grants, eligible scope, delegation and lifecycle guards; related record access remains independent.
- Policy decisions · OQ-040, OQ-031, OQ-032.
- Status · Proposed. Individual grant review remains open in Phase 02.11.


### PERM-058 · `contacts.manage_attachments`

- Resource · `contacts`
- Action · `manage_attachments`
- Description · manage attachments within eligible contacts records.
- Actors · Authorized role holders with explicit grants.
- Applicable Data Scope · Own, Assigned, Team, Organization.
- Sensitivity · Sensitive.
- Source feature · F-03-09 (Notes & Attachments).
- Requirements · FR-050, AC-103, AC-104.
- Rules · BR-033, BR-040.
- Dependencies · Current grants, eligible scope, delegation and lifecycle guards; related record access remains independent.
- Policy decisions · OQ-040, OQ-031, OQ-032.
- Status · Proposed. Individual grant review remains open in Phase 02.11.


### PERM-059 · `contacts.view_timeline`

- Resource · `contacts`
- Action · `view_timeline`
- Description · view timeline within eligible contacts records.
- Actors · Authorized role holders with explicit grants.
- Applicable Data Scope · Own, Assigned, Team, Organization.
- Sensitivity · Standard.
- Source feature · F-03-10 (Activity Timeline).
- Requirements · FR-051, AC-105, AC-106.
- Rules · BR-039, BR-026.
- Dependencies · Current grants, eligible scope, delegation and lifecycle guards; related record access remains independent.
- Policy decisions · OQ-040.
- Status · Proposed. Individual grant review remains open in Phase 02.11.


### PERM-060 · `contacts.view_deals`

- Resource · `contacts`
- Action · `view_deals`
- Description · view deals within eligible contacts records.
- Actors · Authorized role holders with explicit grants.
- Applicable Data Scope · Own, Assigned, Team, Organization.
- Sensitivity · Standard.
- Source feature · F-03-11 (Related Deals).
- Requirements · FR-052, AC-107, AC-108.
- Rules · BR-036, BR-026.
- Dependencies · Current grants, eligible scope, delegation and lifecycle guards; related record access remains independent.
- Policy decisions · OQ-040.
- Status · Proposed. Individual grant review remains open in Phase 02.11.


### PERM-061 · `contacts.detect_duplicates`

- Resource · `contacts`
- Action · `detect_duplicates`
- Description · detect duplicates within eligible contacts records.
- Actors · Authorized role holders with explicit grants.
- Applicable Data Scope · Own, Assigned, Team, Organization.
- Sensitivity · Sensitive.
- Source feature · F-03-12 (Duplicate Detection).
- Requirements · FR-053, AC-109, AC-110.
- Rules · BR-031, BR-040.
- Dependencies · Current grants, eligible scope, delegation and lifecycle guards; related record access remains independent.
- Policy decisions · OQ-040, OQ-029.
- Status · Proposed. Individual grant review remains open in Phase 02.11.


### PERM-062 · `contacts.bulk`

- Resource · `contacts`
- Action · `bulk`
- Description · bulk within eligible contacts records.
- Actors · Authorized role holders with explicit grants.
- Applicable Data Scope · Team, Organization.
- Sensitivity · High impact.
- Source feature · F-03-13 (Bulk Actions).
- Requirements · FR-054, AC-111, AC-112.
- Rules · BR-037, BR-040.
- Dependencies · Current grants, eligible scope, delegation and lifecycle guards; related record access remains independent.
- Policy decisions · OQ-040, OQ-037.
- Status · Proposed. Individual grant review remains open in Phase 02.11.


### PERM-063 · `contacts.import`

- Resource · `contacts`
- Action · `import`
- Description · import within eligible contacts records.
- Actors · Authorized role holders with explicit grants.
- Applicable Data Scope · Team, Organization.
- Sensitivity · High impact.
- Source feature · F-03-14 (Import / Export).
- Requirements · FR-055, AC-113, AC-114.
- Rules · BR-038, BR-031, BR-037, BR-040.
- Dependencies · Current grants, eligible scope, delegation and lifecycle guards; related record access remains independent.
- Policy decisions · OQ-040, OQ-038, OQ-039.
- Status · Proposed. Individual grant review remains open in Phase 02.11.


### PERM-064 · `contacts.export`

- Resource · `contacts`
- Action · `export`
- Description · export within eligible contacts records.
- Actors · Authorized role holders with explicit grants.
- Applicable Data Scope · Own, Assigned, Team, Organization.
- Sensitivity · High impact.
- Source feature · F-03-14 (Import / Export).
- Requirements · FR-055, AC-113, AC-114.
- Rules · BR-038, BR-031, BR-037, BR-040.
- Dependencies · Current grants, eligible scope, delegation and lifecycle guards; related record access remains independent.
- Policy decisions · OQ-040, OQ-038, OQ-039.
- Status · Proposed. Individual grant review remains open in Phase 02.11.


### PERM-065 · `companies.view`

- Resource · `companies`
- Action · `view`
- Description · view within eligible companies records.
- Actors · Authorized role holders with explicit grants.
- Applicable Data Scope · Own, Assigned, Team, Organization.
- Sensitivity · Standard.
- Source feature · F-04-01 (Companies List).
- Requirements · FR-056, AC-115, AC-116.
- Rules · BR-026, BR-035, BR-034.
- Dependencies · Current grants, eligible scope, delegation and lifecycle guards; related record access remains independent.
- Policy decisions · OQ-040.
- Status · Proposed. Individual grant review remains open in Phase 02.11.


### PERM-066 · `companies.create`

- Resource · `companies`
- Action · `create`
- Description · create within eligible companies records.
- Actors · Authorized role holders with explicit grants.
- Applicable Data Scope · Team, Organization.
- Sensitivity · Sensitive.
- Source feature · F-04-03 (Create / Edit / Delete).
- Requirements · FR-058, AC-119, AC-120.
- Rules · BR-025, BR-029, BR-030, BR-031, BR-040.
- Dependencies · Current grants, eligible scope, delegation and lifecycle guards; related record access remains independent.
- Policy decisions · OQ-040, OQ-023, OQ-027, OQ-028, OQ-029.
- Status · Proposed. Individual grant review remains open in Phase 02.11.


### PERM-067 · `companies.update`

- Resource · `companies`
- Action · `update`
- Description · update within eligible companies records.
- Actors · Authorized role holders with explicit grants.
- Applicable Data Scope · Own, Assigned, Team, Organization.
- Sensitivity · Sensitive.
- Source feature · F-04-03 (Create / Edit / Delete).
- Requirements · FR-058, AC-119, AC-120.
- Rules · BR-025, BR-029, BR-030, BR-031, BR-040.
- Dependencies · Current grants, eligible scope, delegation and lifecycle guards; related record access remains independent.
- Policy decisions · OQ-040, OQ-023, OQ-027, OQ-028, OQ-029.
- Status · Proposed. Individual grant review remains open in Phase 02.11.


### PERM-068 · `companies.delete`

- Resource · `companies`
- Action · `delete`
- Description · delete within eligible companies records.
- Actors · Authorized role holders with explicit grants.
- Applicable Data Scope · Organization.
- Sensitivity · High impact.
- Source feature · F-04-03 (Create / Edit / Delete).
- Requirements · FR-058, AC-119, AC-120.
- Rules · BR-025, BR-029, BR-030, BR-031, BR-040.
- Dependencies · Current grants, eligible scope, delegation and lifecycle guards; related record access remains independent.
- Policy decisions · OQ-040, OQ-023, OQ-027, OQ-028, OQ-029.
- Status · Proposed. Individual grant review remains open in Phase 02.11.


### PERM-069 · `companies.archive`

- Resource · `companies`
- Action · `archive`
- Description · archive within eligible companies records.
- Actors · Authorized role holders with explicit grants.
- Applicable Data Scope · Own, Team, Organization.
- Sensitivity · High impact.
- Source feature · F-04-03 (Create / Edit / Delete).
- Requirements · FR-058, AC-119, AC-120.
- Rules · BR-025, BR-029, BR-030, BR-031, BR-040.
- Dependencies · Current grants, eligible scope, delegation and lifecycle guards; related record access remains independent.
- Policy decisions · OQ-040, OQ-023, OQ-027, OQ-028, OQ-029.
- Status · Proposed. Individual grant review remains open in Phase 02.11.


### PERM-070 · `companies.restore`

- Resource · `companies`
- Action · `restore`
- Description · restore within eligible companies records.
- Actors · Authorized role holders with explicit grants.
- Applicable Data Scope · Own, Team, Organization.
- Sensitivity · Sensitive.
- Source feature · F-04-03 (Create / Edit / Delete).
- Requirements · FR-058, AC-119, AC-120.
- Rules · BR-025, BR-029, BR-030, BR-031, BR-040.
- Dependencies · Current grants, eligible scope, delegation and lifecycle guards; related record access remains independent.
- Policy decisions · OQ-040, OQ-023, OQ-027, OQ-028, OQ-029.
- Status · Proposed. Individual grant review remains open in Phase 02.11.


### PERM-071 · `companies.assign_owner`

- Resource · `companies`
- Action · `assign_owner`
- Description · assign owner within eligible companies records.
- Actors · Authorized role holders with explicit grants.
- Applicable Data Scope · Team, Organization.
- Sensitivity · High impact.
- Source feature · F-04-11 (Company Owner).
- Requirements · FR-066, AC-135, AC-136.
- Rules · BR-028, BR-040.
- Dependencies · Current grants, eligible scope, delegation and lifecycle guards; related record access remains independent.
- Policy decisions · OQ-040, OQ-025, OQ-026.
- Status · Proposed. Individual grant review remains open in Phase 02.11.


### PERM-072 · `companies.assign`

- Resource · `companies`
- Action · `assign`
- Description · assign within eligible companies records.
- Actors · Authorized role holders with explicit grants.
- Applicable Data Scope · Team, Organization.
- Sensitivity · Sensitive.
- Source feature · F-04-11 (Company Owner).
- Requirements · FR-066, AC-135, AC-136.
- Rules · BR-028, BR-040.
- Dependencies · Current grants, eligible scope, delegation and lifecycle guards; related record access remains independent.
- Policy decisions · OQ-040, OQ-025, OQ-026.
- Status · Proposed. Individual grant review remains open in Phase 02.11.


### PERM-073 · `companies.classify`

- Resource · `companies`
- Action · `classify`
- Description · classify within eligible companies records.
- Actors · Authorized role holders with explicit grants.
- Applicable Data Scope · Own, Assigned, Team, Organization.
- Sensitivity · Sensitive.
- Source feature · F-04-04 (Industry Classification).
- Requirements · FR-059, AC-121, AC-122.
- Rules · BR-034, BR-040.
- Dependencies · Current grants, eligible scope, delegation and lifecycle guards; related record access remains independent.
- Policy decisions · OQ-040, OQ-033.
- Status · Proposed. Individual grant review remains open in Phase 02.11.


### PERM-074 · `companies.view_contacts`

- Resource · `companies`
- Action · `view_contacts`
- Description · view contacts within eligible companies records.
- Actors · Authorized role holders with explicit grants.
- Applicable Data Scope · Own, Assigned, Team, Organization.
- Sensitivity · Standard.
- Source feature · F-04-07 (Related Contacts).
- Requirements · FR-062, AC-127, AC-128.
- Rules · BR-027, BR-026, BR-040.
- Dependencies · Current grants, eligible scope, delegation and lifecycle guards; related record access remains independent.
- Policy decisions · OQ-040, OQ-024.
- Status · Proposed. Individual grant review remains open in Phase 02.11.


### PERM-075 · `companies.view_deals`

- Resource · `companies`
- Action · `view_deals`
- Description · view deals within eligible companies records.
- Actors · Authorized role holders with explicit grants.
- Applicable Data Scope · Own, Assigned, Team, Organization.
- Sensitivity · Standard.
- Source feature · F-04-08 (Related Deals).
- Requirements · FR-063, AC-129, AC-130.
- Rules · BR-036, BR-029, BR-040.
- Dependencies · Current grants, eligible scope, delegation and lifecycle guards; related record access remains independent.
- Policy decisions · OQ-040.
- Status · Proposed. Individual grant review remains open in Phase 02.11.


### PERM-076 · `companies.view_revenue`

- Resource · `companies`
- Action · `view_revenue`
- Description · view revenue within eligible companies records.
- Actors · Authorized role holders with explicit grants.
- Applicable Data Scope · Team, Organization.
- Sensitivity · Sensitive.
- Source feature · F-04-09 (Revenue Overview).
- Requirements · FR-064, AC-131, AC-132.
- Rules · BR-036, BR-026.
- Dependencies · Current grants, eligible scope, delegation and lifecycle guards; related record access remains independent.
- Policy decisions · OQ-040, OQ-036.
- Status · Proposed. Individual grant review remains open in Phase 02.11.


### PERM-077 · `companies.view_timeline`

- Resource · `companies`
- Action · `view_timeline`
- Description · view timeline within eligible companies records.
- Actors · Authorized role holders with explicit grants.
- Applicable Data Scope · Own, Assigned, Team, Organization.
- Sensitivity · Standard.
- Source feature · F-04-10 (Company Timeline).
- Requirements · FR-065, AC-133, AC-134.
- Rules · BR-039, BR-026.
- Dependencies · Current grants, eligible scope, delegation and lifecycle guards; related record access remains independent.
- Policy decisions · OQ-040.
- Status · Proposed. Individual grant review remains open in Phase 02.11.


### PERM-078 · `companies.bulk`

- Resource · `companies`
- Action · `bulk`
- Description · bulk within eligible companies records.
- Actors · Authorized role holders with explicit grants.
- Applicable Data Scope · Team, Organization.
- Sensitivity · High impact.
- Source feature · F-04-12 (Bulk Actions).
- Requirements · FR-067, AC-137, AC-138.
- Rules · BR-037, BR-029, BR-040.
- Dependencies · Current grants, eligible scope, delegation and lifecycle guards; related record access remains independent.
- Policy decisions · OQ-040, OQ-037.
- Status · Proposed. Individual grant review remains open in Phase 02.11.

### PERM-079 · `leads.view`

- Resource · `leads`
- Action · `view`
- Description · view within eligible leads scope.
- Actors · Authorized role holders with explicit grants.
- Applicable Data Scope · Own, Assigned, Team, Organization.
- Sensitivity · Standard.
- Source feature · F-05-01 (Leads List).
- Requirements · FR-068, AC-145, AC-146.
- Rules · BR-041, BR-044, BR-063.
- Dependencies · Current grants, eligible scope and state guards. Related records require independent authorization.
- Policy decisions · OQ-047, OQ-067.
- Status · Proposed. Individual grants await Phase 02.11 review.

### PERM-080 · `leads.create`

- Resource · `leads`
- Action · `create`
- Description · create within eligible leads scope.
- Actors · Authorized role holders with explicit grants.
- Applicable Data Scope · Own, Assigned, Team, Organization.
- Sensitivity · High impact.
- Source feature · F-05-02 (Lead Details).
- Requirements · FR-069, AC-147, AC-148.
- Rules · BR-041, BR-042, BR-044, BR-048.
- Dependencies · Current grants, eligible scope and state guards. Related records require independent authorization.
- Policy decisions · OQ-047, OQ-051, OQ-067.
- Status · Proposed. Individual grants await Phase 02.11 review.

### PERM-081 · `leads.update`

- Resource · `leads`
- Action · `update`
- Description · update within eligible leads scope.
- Actors · Authorized role holders with explicit grants.
- Applicable Data Scope · Own, Assigned, Team, Organization.
- Sensitivity · High impact.
- Source feature · F-05-02 (Lead Details).
- Requirements · FR-069, AC-147, AC-148.
- Rules · BR-041, BR-042, BR-044, BR-048.
- Dependencies · Current grants, eligible scope and state guards. Related records require independent authorization.
- Policy decisions · OQ-047, OQ-051, OQ-067.
- Status · Proposed. Individual grants await Phase 02.11 review.

### PERM-082 · `leads.assign`

- Resource · `leads`
- Action · `assign`
- Description · assign within eligible leads scope.
- Actors · Authorized role holders with explicit grants.
- Applicable Data Scope · Own, Assigned, Team, Organization.
- Sensitivity · High impact.
- Source feature · F-05-06 (Lead Assignment).
- Requirements · FR-073, AC-155, AC-156.
- Rules · BR-042, BR-041, BR-063.
- Dependencies · Current grants, eligible scope and state guards. Related records require independent authorization.
- Policy decisions · OQ-047, OQ-067.
- Status · Proposed. Individual grants await Phase 02.11 review.

### PERM-083 · `leads.qualify`

- Resource · `leads`
- Action · `qualify`
- Description · qualify within eligible leads scope.
- Actors · Authorized role holders with explicit grants.
- Applicable Data Scope · Own, Assigned, Team, Organization.
- Sensitivity · Standard.
- Source feature · F-05-07 (Lead Qualification).
- Requirements · FR-074, AC-157, AC-158.
- Rules · BR-045, BR-046, BR-044.
- Dependencies · Current grants, eligible scope and state guards. Related records require independent authorization.
- Policy decisions · OQ-049, OQ-067.
- Status · Proposed. Individual grants await Phase 02.11 review.

### PERM-084 · `leads.convert`

- Resource · `leads`
- Action · `convert`
- Description · convert within eligible leads scope.
- Actors · Authorized role holders with explicit grants.
- Applicable Data Scope · Own, Assigned, Team, Organization.
- Sensitivity · High impact.
- Source feature · F-05-08 (Lead Conversion).
- Requirements · FR-075, AC-159, AC-160.
- Rules · BR-047, BR-048, BR-054, BR-063.
- Dependencies · Current grants, eligible scope and state guards. Related records require independent authorization.
- Policy decisions · OQ-051, OQ-052, OQ-068, OQ-067.
- Status · Proposed. Individual grants await Phase 02.11 review.

### PERM-085 · `leads.review_duplicates`

- Resource · `leads`
- Action · `review_duplicates`
- Description · review duplicates within eligible leads scope.
- Actors · Authorized role holders with explicit grants.
- Applicable Data Scope · Own, Assigned, Team, Organization.
- Sensitivity · Standard.
- Source feature · F-05-09 (Duplicate Detection).
- Requirements · FR-076, AC-161, AC-162.
- Rules · BR-048, BR-054, BR-041.
- Dependencies · Current grants, eligible scope and state guards. Related records require independent authorization.
- Policy decisions · OQ-052, OQ-067.
- Status · Proposed. Individual grants await Phase 02.11 review.

### PERM-086 · `leads.override_duplicate`

- Resource · `leads`
- Action · `override_duplicate`
- Description · override duplicate within eligible leads scope.
- Actors · Authorized role holders with explicit grants.
- Applicable Data Scope · Own, Assigned, Team, Organization.
- Sensitivity · High impact.
- Source feature · F-05-09 (Duplicate Detection).
- Requirements · FR-076, AC-161, AC-162.
- Rules · BR-048, BR-054, BR-041.
- Dependencies · Current grants, eligible scope and state guards. Related records require independent authorization.
- Policy decisions · OQ-052, OQ-067.
- Status · Proposed. Individual grants await Phase 02.11 review.

### PERM-087 · `leads.view_conversion_history`

- Resource · `leads`
- Action · `view_conversion_history`
- Description · view conversion history within eligible leads scope.
- Actors · Authorized role holders with explicit grants.
- Applicable Data Scope · Own, Assigned, Team, Organization.
- Sensitivity · Standard.
- Source feature · F-05-10 (Conversion History).
- Requirements · FR-077, AC-163, AC-164.
- Rules · BR-048, BR-064, BR-041.
- Dependencies · Current grants, eligible scope and state guards. Related records require independent authorization.
- Policy decisions · OQ-051, OQ-067.
- Status · Proposed. Individual grants await Phase 02.11 review.

### PERM-088 · `leads.manage_sources`

- Resource · `leads`
- Action · `manage_sources`
- Description · manage sources within eligible leads scope.
- Actors · Authorized role holders with explicit grants.
- Applicable Data Scope · Own, Assigned, Team, Organization.
- Sensitivity · High impact.
- Source feature · F-05-03 (Lead Source).
- Requirements · FR-070, AC-149, AC-150.
- Rules · BR-043.
- Dependencies · Current grants, eligible scope and state guards. Related records require independent authorization.
- Policy decisions · OQ-048, OQ-067.
- Status · Proposed. Individual grants await Phase 02.11 review.

### PERM-089 · `leads.manage_scoring`

- Resource · `leads`
- Action · `manage_scoring`
- Description · manage scoring within eligible leads scope.
- Actors · Authorized role holders with explicit grants.
- Applicable Data Scope · Own, Assigned, Team, Organization.
- Sensitivity · High impact.
- Source feature · F-05-05 (Rule-based Lead Scoring).
- Requirements · FR-072, AC-153, AC-154.
- Rules · BR-045, BR-041, BR-063.
- Dependencies · Current grants, eligible scope and state guards. Related records require independent authorization.
- Policy decisions · OQ-050, OQ-067.
- Status · Proposed. Individual grants await Phase 02.11 review.

### PERM-090 · `leads.view_analytics`

- Resource · `leads`
- Action · `view_analytics`
- Description · view analytics within eligible leads scope.
- Actors · Authorized role holders with explicit grants.
- Applicable Data Scope · Own, Assigned, Team, Organization.
- Sensitivity · Standard.
- Source feature · F-05-12 (Lead Analytics).
- Requirements · FR-079, AC-167, AC-168.
- Rules · BR-061, BR-064, BR-041.
- Dependencies · Current grants, eligible scope and state guards. Related records require independent authorization.
- Policy decisions · OQ-066, OQ-067.
- Status · Proposed. Individual grants await Phase 02.11 review.

### PERM-091 · `deals.view`

- Resource · `deals`
- Action · `view`
- Description · view within eligible deals scope.
- Actors · Authorized role holders with explicit grants.
- Applicable Data Scope · Own, Assigned, Team, Organization.
- Sensitivity · Standard.
- Source feature · F-06-01 (Deals List).
- Requirements · FR-080, AC-169, AC-170.
- Rules · BR-041, BR-050, BR-061.
- Dependencies · Current grants, eligible scope and state guards. Related records require independent authorization.
- Policy decisions · OQ-053, OQ-067.
- Status · Proposed. Individual grants await Phase 02.11 review.

### PERM-092 · `deals.create`

- Resource · `deals`
- Action · `create`
- Description · create within eligible deals scope.
- Actors · Authorized role holders with explicit grants.
- Applicable Data Scope · Own, Assigned, Team, Organization.
- Sensitivity · High impact.
- Source feature · F-06-03 (Create / Edit / Delete).
- Requirements · FR-082, AC-173, AC-174.
- Rules · BR-050, BR-056, BR-057, BR-063.
- Dependencies · Current grants, eligible scope and state guards. Related records require independent authorization.
- Policy decisions · OQ-053, OQ-058, OQ-067.
- Status · Proposed. Individual grants await Phase 02.11 review.

### PERM-093 · `deals.update`

- Resource · `deals`
- Action · `update`
- Description · update within eligible deals scope.
- Actors · Authorized role holders with explicit grants.
- Applicable Data Scope · Own, Assigned, Team, Organization.
- Sensitivity · High impact.
- Source feature · F-06-02 (Deal Details).
- Requirements · FR-081, AC-171, AC-172.
- Rules · BR-041, BR-049, BR-054, BR-063.
- Dependencies · Current grants, eligible scope and state guards. Related records require independent authorization.
- Policy decisions · OQ-053, OQ-067.
- Status · Proposed. Individual grants await Phase 02.11 review.

### PERM-094 · `deals.archive`

- Resource · `deals`
- Action · `archive`
- Description · archive within eligible deals scope.
- Actors · Authorized role holders with explicit grants.
- Applicable Data Scope · Own, Assigned, Team, Organization.
- Sensitivity · High impact.
- Source feature · F-06-03 (Create / Edit / Delete).
- Requirements · FR-082, AC-173, AC-174.
- Rules · BR-050, BR-056, BR-057, BR-063.
- Dependencies · Current grants, eligible scope and state guards. Related records require independent authorization.
- Policy decisions · OQ-053, OQ-058, OQ-067.
- Status · Proposed. Individual grants await Phase 02.11 review.

### PERM-095 · `deals.restore`

- Resource · `deals`
- Action · `restore`
- Description · restore within eligible deals scope.
- Actors · Authorized role holders with explicit grants.
- Applicable Data Scope · Own, Assigned, Team, Organization.
- Sensitivity · High impact.
- Source feature · F-06-03 (Create / Edit / Delete).
- Requirements · FR-082, AC-173, AC-174.
- Rules · BR-050, BR-056, BR-057, BR-063.
- Dependencies · Current grants, eligible scope and state guards. Related records require independent authorization.
- Policy decisions · OQ-053, OQ-058, OQ-067.
- Status · Proposed. Individual grants await Phase 02.11 review.

### PERM-096 · `deals.assign`

- Resource · `deals`
- Action · `assign`
- Description · assign within eligible deals scope.
- Actors · Authorized role holders with explicit grants.
- Applicable Data Scope · Own, Assigned, Team, Organization.
- Sensitivity · High impact.
- Source feature · F-06-09 (Deal Owner).
- Requirements · FR-088, AC-185, AC-186.
- Rules · BR-042, BR-041, BR-057.
- Dependencies · Current grants, eligible scope and state guards. Related records require independent authorization.
- Policy decisions · OQ-047, OQ-067.
- Status · Proposed. Individual grants await Phase 02.11 review.

### PERM-097 · `deals.manage_products`

- Resource · `deals`
- Action · `manage_products`
- Description · manage products within eligible deals scope.
- Actors · Authorized role holders with explicit grants.
- Applicable Data Scope · Own, Assigned, Team, Organization.
- Sensitivity · High impact.
- Source feature · F-06-08 (Related Products).
- Requirements · FR-087, AC-183, AC-184.
- Rules · BR-055, BR-051, BR-063.
- Dependencies · Current grants, eligible scope and state guards. Related records require independent authorization.
- Policy decisions · OQ-059, OQ-067.
- Status · Proposed. Individual grants await Phase 02.11 review.

### PERM-098 · `deals.override_probability`

- Resource · `deals`
- Action · `override_probability`
- Description · override probability within eligible deals scope.
- Actors · Authorized role holders with explicit grants.
- Applicable Data Scope · Own, Assigned, Team, Organization.
- Sensitivity · High impact.
- Source feature · F-06-05 (Probability).
- Requirements · FR-084, AC-177, AC-178.
- Rules · BR-052, BR-059, BR-064.
- Dependencies · Current grants, eligible scope and state guards. Related records require independent authorization.
- Policy decisions · OQ-055, OQ-063, OQ-067.
- Status · Proposed. Individual grants await Phase 02.11 review.

### PERM-099 · `deals.move_stage`

- Resource · `deals`
- Action · `move_stage`
- Description · move stage within eligible deals scope.
- Actors · Authorized role holders with explicit grants.
- Applicable Data Scope · Own, Assigned, Team, Organization.
- Sensitivity · High impact.
- Source feature · F-07-04 (Drag & Drop Deals).
- Requirements · FR-097, AC-203, AC-204.
- Rules · BR-059, BR-063, BR-064.
- Dependencies · Current grants, eligible scope and state guards. Related records require independent authorization.
- Policy decisions · OQ-062, OQ-065, OQ-068, OQ-067.
- Status · Proposed. Individual grants await Phase 02.11 review.

### PERM-100 · `deals.transfer_pipeline`

- Resource · `deals`
- Action · `transfer_pipeline`
- Description · transfer pipeline within eligible deals scope.
- Actors · Authorized role holders with explicit grants.
- Applicable Data Scope · Own, Assigned, Team, Organization.
- Sensitivity · High impact.
- Source feature · F-07-04 (Drag & Drop Deals).
- Requirements · FR-097, AC-203, AC-204.
- Rules · BR-059, BR-063, BR-064.
- Dependencies · Current grants, eligible scope and state guards. Related records require independent authorization.
- Policy decisions · OQ-062, OQ-065, OQ-068, OQ-067.
- Status · Proposed. Individual grants await Phase 02.11 review.

### PERM-101 · `deals.close_won`

- Resource · `deals`
- Action · `close_won`
- Description · close won within eligible deals scope.
- Actors · Authorized role holders with explicit grants.
- Applicable Data Scope · Own, Assigned, Team, Organization.
- Sensitivity · High impact.
- Source feature · F-06-11 (Won / Lost Status).
- Requirements · FR-090, AC-189, AC-190.
- Rules · BR-056, BR-052, BR-058, BR-063.
- Dependencies · Current grants, eligible scope and state guards. Related records require independent authorization.
- Policy decisions · OQ-057, OQ-062, OQ-067.
- Status · Proposed. Individual grants await Phase 02.11 review.

### PERM-102 · `deals.close_lost`

- Resource · `deals`
- Action · `close_lost`
- Description · close lost within eligible deals scope.
- Actors · Authorized role holders with explicit grants.
- Applicable Data Scope · Own, Assigned, Team, Organization.
- Sensitivity · High impact.
- Source feature · F-06-11 (Won / Lost Status).
- Requirements · FR-090, AC-189, AC-190.
- Rules · BR-056, BR-052, BR-058, BR-063.
- Dependencies · Current grants, eligible scope and state guards. Related records require independent authorization.
- Policy decisions · OQ-057, OQ-062, OQ-067.
- Status · Proposed. Individual grants await Phase 02.11 review.

### PERM-103 · `deals.reopen`

- Resource · `deals`
- Action · `reopen`
- Description · reopen within eligible deals scope.
- Actors · Authorized role holders with explicit grants.
- Applicable Data Scope · Own, Assigned, Team, Organization.
- Sensitivity · High impact.
- Source feature · F-06-11 (Won / Lost Status).
- Requirements · FR-090, AC-189, AC-190.
- Rules · BR-056, BR-052, BR-058, BR-063.
- Dependencies · Current grants, eligible scope and state guards. Related records require independent authorization.
- Policy decisions · OQ-057, OQ-062, OQ-067.
- Status · Proposed. Individual grants await Phase 02.11 review.

### PERM-104 · `deals.view_history`

- Resource · `deals`
- Action · `view_history`
- Description · view history within eligible deals scope.
- Actors · Authorized role holders with explicit grants.
- Applicable Data Scope · Own, Assigned, Team, Organization.
- Sensitivity · Standard.
- Source feature · F-06-13 (Deal History).
- Requirements · FR-092, AC-193, AC-194.
- Rules · BR-064, BR-059, BR-041.
- Dependencies · Current grants, eligible scope and state guards. Related records require independent authorization.
- Policy decisions · OQ-067.
- Status · Proposed. Individual grants await Phase 02.11 review.

### PERM-105 · `pipelines.view`

- Resource · `pipelines`
- Action · `view`
- Description · view within eligible pipelines scope.
- Actors · Authorized role holders with explicit grants.
- Applicable Data Scope · Organization.
- Sensitivity · Standard.
- Source feature · F-07-01 (Multiple Pipelines).
- Requirements · FR-094, AC-197, AC-198.
- Rules · BR-057, BR-058, BR-041.
- Dependencies · Current grants, eligible scope and state guards. Related records require independent authorization.
- Policy decisions · OQ-060, OQ-061, OQ-064, OQ-067.
- Status · Proposed. Individual grants await Phase 02.11 review.

### PERM-106 · `pipelines.create`

- Resource · `pipelines`
- Action · `create`
- Description · create within eligible pipelines scope.
- Actors · Authorized role holders with explicit grants.
- Applicable Data Scope · Organization.
- Sensitivity · High impact.
- Source feature · F-07-01 (Multiple Pipelines).
- Requirements · FR-094, AC-197, AC-198.
- Rules · BR-057, BR-058, BR-041.
- Dependencies · Current grants, eligible scope and state guards. Related records require independent authorization.
- Policy decisions · OQ-060, OQ-061, OQ-064, OQ-067.
- Status · Proposed. Individual grants await Phase 02.11 review.

### PERM-107 · `pipelines.update`

- Resource · `pipelines`
- Action · `update`
- Description · update within eligible pipelines scope.
- Actors · Authorized role holders with explicit grants.
- Applicable Data Scope · Organization.
- Sensitivity · High impact.
- Source feature · F-07-08 (Pipeline Settings).
- Requirements · FR-101, AC-211, AC-212.
- Rules · BR-057, BR-058, BR-060, BR-064.
- Dependencies · Current grants, eligible scope and state guards. Related records require independent authorization.
- Policy decisions · OQ-060, OQ-064, OQ-067.
- Status · Proposed. Individual grants await Phase 02.11 review.

### PERM-108 · `pipelines.archive`

- Resource · `pipelines`
- Action · `archive`
- Description · archive within eligible pipelines scope.
- Actors · Authorized role holders with explicit grants.
- Applicable Data Scope · Organization.
- Sensitivity · High impact.
- Source feature · F-07-01 (Multiple Pipelines).
- Requirements · FR-094, AC-197, AC-198.
- Rules · BR-057, BR-058, BR-041.
- Dependencies · Current grants, eligible scope and state guards. Related records require independent authorization.
- Policy decisions · OQ-060, OQ-061, OQ-064, OQ-067.
- Status · Proposed. Individual grants await Phase 02.11 review.

### PERM-109 · `pipelines.restore`

- Resource · `pipelines`
- Action · `restore`
- Description · restore within eligible pipelines scope.
- Actors · Authorized role holders with explicit grants.
- Applicable Data Scope · Organization.
- Sensitivity · High impact.
- Source feature · F-07-01 (Multiple Pipelines).
- Requirements · FR-094, AC-197, AC-198.
- Rules · BR-057, BR-058, BR-041.
- Dependencies · Current grants, eligible scope and state guards. Related records require independent authorization.
- Policy decisions · OQ-060, OQ-061, OQ-064, OQ-067.
- Status · Proposed. Individual grants await Phase 02.11 review.

### PERM-110 · `pipelines.manage_stages`

- Resource · `pipelines`
- Action · `manage_stages`
- Description · manage stages within eligible pipelines scope.
- Actors · Authorized role holders with explicit grants.
- Applicable Data Scope · Organization.
- Sensitivity · High impact.
- Source feature · F-07-02 (Custom Stages).
- Requirements · FR-095, AC-199, AC-200.
- Rules · BR-058, BR-057, BR-059.
- Dependencies · Current grants, eligible scope and state guards. Related records require independent authorization.
- Policy decisions · OQ-061, OQ-064, OQ-067.
- Status · Proposed. Individual grants await Phase 02.11 review.

### PERM-111 · `pipelines.reorder_stages`

- Resource · `pipelines`
- Action · `reorder_stages`
- Description · reorder stages within eligible pipelines scope.
- Actors · Authorized role holders with explicit grants.
- Applicable Data Scope · Organization.
- Sensitivity · High impact.
- Source feature · F-07-05 (Stage Reordering).
- Requirements · FR-098, AC-205, AC-206.
- Rules · BR-058, BR-063, BR-064.
- Dependencies · Current grants, eligible scope and state guards. Related records require independent authorization.
- Policy decisions · OQ-064, OQ-067.
- Status · Proposed. Individual grants await Phase 02.11 review.

### PERM-112 · `pipelines.manage_probability`

- Resource · `pipelines`
- Action · `manage_probability`
- Description · manage probability within eligible pipelines scope.
- Actors · Authorized role holders with explicit grants.
- Applicable Data Scope · Organization.
- Sensitivity · High impact.
- Source feature · F-07-06 (Stage Probability).
- Requirements · FR-099, AC-207, AC-208.
- Rules · BR-052, BR-058, BR-064.
- Dependencies · Current grants, eligible scope and state guards. Related records require independent authorization.
- Policy decisions · OQ-055, OQ-063, OQ-067.
- Status · Proposed. Individual grants await Phase 02.11 review.

### PERM-113 · `pipelines.manage_validation`

- Resource · `pipelines`
- Action · `manage_validation`
- Description · manage validation within eligible pipelines scope.
- Actors · Authorized role holders with explicit grants.
- Applicable Data Scope · Organization.
- Sensitivity · High impact.
- Source feature · F-07-07 (Stage Validation).
- Requirements · FR-100, AC-209, AC-210.
- Rules · BR-059, BR-056, BR-063.
- Dependencies · Current grants, eligible scope and state guards. Related records require independent authorization.
- Policy decisions · OQ-062, OQ-068, OQ-067.
- Status · Proposed. Individual grants await Phase 02.11 review.


### PERM-114 · `products.view`

- Resource · products.
- Action · view.
- Actors · Explicitly authorized role holders.
- Applicable Data Scope · Organization.
- Sensitivity · Standard.
- Source feature · F-08-01 (Product Catalog).
- Requirements · FR-107, AC-235, AC-236.
- Rules · BR-065, BR-066.
- Dependencies · Current grants, eligible scope and independent related-action authority. Financial overrides require separate permission.
- Policy decisions · OQ-067, OQ-087, OQ-073.
- Status · Proposed. Individual grants await Phase 02.11 review.

### PERM-115 · `products.create`

- Resource · products.
- Action · create.
- Actors · Explicitly authorized role holders.
- Applicable Data Scope · Organization.
- Sensitivity · High impact.
- Source feature · F-08-01 (Product Catalog).
- Requirements · FR-107, AC-235, AC-236.
- Rules · BR-065, BR-066.
- Dependencies · Current grants, eligible scope and independent related-action authority. Financial overrides require separate permission.
- Policy decisions · OQ-067, OQ-087, OQ-073.
- Status · Proposed. Individual grants await Phase 02.11 review.

### PERM-116 · `products.update`

- Resource · products.
- Action · update.
- Actors · Explicitly authorized role holders.
- Applicable Data Scope · Organization.
- Sensitivity · High impact.
- Source feature · F-08-03 (Product Details).
- Requirements · FR-109, AC-239, AC-240.
- Rules · BR-065, BR-089.
- Dependencies · Current grants, eligible scope and independent related-action authority. Financial overrides require separate permission.
- Policy decisions · OQ-067, OQ-087.
- Status · Proposed. Individual grants await Phase 02.11 review.

### PERM-117 · `products.deactivate`

- Resource · products.
- Action · deactivate.
- Actors · Explicitly authorized role holders.
- Applicable Data Scope · Organization.
- Sensitivity · High impact.
- Source feature · F-08-11 (Active / Inactive Products).
- Requirements · FR-117, AC-255, AC-256.
- Rules · BR-066.
- Dependencies · Current grants, eligible scope and independent related-action authority. Financial overrides require separate permission.
- Policy decisions · OQ-067, OQ-087.
- Status · Proposed. Individual grants await Phase 02.11 review.

### PERM-118 · `products.reactivate`

- Resource · products.
- Action · reactivate.
- Actors · Explicitly authorized role holders.
- Applicable Data Scope · Organization.
- Sensitivity · High impact.
- Source feature · F-08-11 (Active / Inactive Products).
- Requirements · FR-117, AC-255, AC-256.
- Rules · BR-066.
- Dependencies · Current grants, eligible scope and independent related-action authority. Financial overrides require separate permission.
- Policy decisions · OQ-067, OQ-087.
- Status · Proposed. Individual grants await Phase 02.11 review.

### PERM-119 · `products.manage_categories`

- Resource · products.
- Action · manage_categories.
- Actors · Explicitly authorized role holders.
- Applicable Data Scope · Organization.
- Sensitivity · High impact.
- Source feature · F-08-04 (Product Categories).
- Requirements · FR-110, AC-241, AC-242.
- Rules · BR-067.
- Dependencies · Current grants, eligible scope and independent related-action authority. Financial overrides require separate permission.
- Policy decisions · OQ-067, OQ-087, OQ-074.
- Status · Proposed. Individual grants await Phase 02.11 review.

### PERM-120 · `products.manage_pricing`

- Resource · products.
- Action · manage_pricing.
- Actors · Explicitly authorized role holders.
- Applicable Data Scope · Organization.
- Sensitivity · High impact.
- Source feature · F-08-06 (Pricing).
- Requirements · FR-112, AC-245, AC-246.
- Rules · BR-069, BR-070.
- Dependencies · Current grants, eligible scope and independent related-action authority. Financial overrides require separate permission.
- Policy decisions · OQ-067, OQ-087, OQ-075, OQ-076.
- Status · Proposed. Individual grants await Phase 02.11 review.

### PERM-121 · `products.view_analytics`

- Resource · products.
- Action · view_analytics.
- Actors · Explicitly authorized role holders.
- Applicable Data Scope · Organization.
- Sensitivity · Standard.
- Source feature · F-08-12 (Product Sales Analytics).
- Requirements · FR-118, AC-257, AC-258.
- Rules · BR-092.
- Dependencies · Current grants, eligible scope and independent related-action authority. Financial overrides require separate permission.
- Policy decisions · OQ-067, OQ-087, OQ-086.
- Status · Proposed. Individual grants await Phase 02.11 review.

### PERM-122 · `price_lists.view`

- Resource · price_lists.
- Action · view.
- Actors · Explicitly authorized role holders.
- Applicable Data Scope · Organization.
- Sensitivity · Standard.
- Source feature · F-08-07 (Price Lists).
- Requirements · FR-113, AC-247, AC-248.
- Rules · BR-070, BR-071.
- Dependencies · Current grants, eligible scope and independent related-action authority. Financial overrides require separate permission.
- Policy decisions · OQ-067, OQ-087, OQ-075.
- Status · Proposed. Individual grants await Phase 02.11 review.

### PERM-123 · `price_lists.manage`

- Resource · price_lists.
- Action · manage.
- Actors · Explicitly authorized role holders.
- Applicable Data Scope · Organization.
- Sensitivity · High impact.
- Source feature · F-08-07 (Price Lists).
- Requirements · FR-113, AC-247, AC-248.
- Rules · BR-070, BR-071.
- Dependencies · Current grants, eligible scope and independent related-action authority. Financial overrides require separate permission.
- Policy decisions · OQ-067, OQ-087, OQ-075.
- Status · Proposed. Individual grants await Phase 02.11 review.

### PERM-124 · `discounts.view`

- Resource · discounts.
- Action · view.
- Actors · Explicitly authorized role holders.
- Applicable Data Scope · Organization.
- Sensitivity · Standard.
- Source feature · F-08-09 (Discount Rules).
- Requirements · FR-115, AC-251, AC-252.
- Rules · BR-073, BR-074.
- Dependencies · Current grants, eligible scope and independent related-action authority. Financial overrides require separate permission.
- Policy decisions · OQ-067, OQ-087, OQ-077.
- Status · Proposed. Individual grants await Phase 02.11 review.

### PERM-125 · `discounts.manage`

- Resource · discounts.
- Action · manage.
- Actors · Explicitly authorized role holders.
- Applicable Data Scope · Organization.
- Sensitivity · High impact.
- Source feature · F-08-09 (Discount Rules).
- Requirements · FR-115, AC-251, AC-252.
- Rules · BR-073, BR-074.
- Dependencies · Current grants, eligible scope and independent related-action authority. Financial overrides require separate permission.
- Policy decisions · OQ-067, OQ-087, OQ-077.
- Status · Proposed. Individual grants await Phase 02.11 review.

### PERM-126 · `discounts.override`

- Resource · discounts.
- Action · override.
- Actors · Explicitly authorized role holders.
- Applicable Data Scope · Organization.
- Sensitivity · High impact.
- Source feature · F-09-06 (Discounts & Taxes).
- Requirements · FR-124, AC-269, AC-270.
- Rules · BR-073, BR-074, BR-075, BR-076.
- Dependencies · Current grants, eligible scope and independent related-action authority. Financial overrides require separate permission.
- Policy decisions · OQ-067, OQ-087, OQ-077, OQ-078.
- Status · Proposed. Individual grants await Phase 02.11 review.

### PERM-127 · `taxes.view`

- Resource · taxes.
- Action · view.
- Actors · Explicitly authorized role holders.
- Applicable Data Scope · Organization.
- Sensitivity · Standard.
- Source feature · F-08-10 (Tax Configuration).
- Requirements · FR-116, AC-253, AC-254.
- Rules · BR-075, BR-076.
- Dependencies · Current grants, eligible scope and independent related-action authority. Financial overrides require separate permission.
- Policy decisions · OQ-067, OQ-087, OQ-078.
- Status · Proposed. Individual grants await Phase 02.11 review.

### PERM-128 · `taxes.manage`

- Resource · taxes.
- Action · manage.
- Actors · Explicitly authorized role holders.
- Applicable Data Scope · Organization.
- Sensitivity · High impact.
- Source feature · F-08-10 (Tax Configuration).
- Requirements · FR-116, AC-253, AC-254.
- Rules · BR-075, BR-076.
- Dependencies · Current grants, eligible scope and independent related-action authority. Financial overrides require separate permission.
- Policy decisions · OQ-067, OQ-087, OQ-078.
- Status · Proposed. Individual grants await Phase 02.11 review.

### PERM-129 · `taxes.override`

- Resource · taxes.
- Action · override.
- Actors · Explicitly authorized role holders.
- Applicable Data Scope · Organization.
- Sensitivity · High impact.
- Source feature · F-09-06 (Discounts & Taxes).
- Requirements · FR-124, AC-269, AC-270.
- Rules · BR-073, BR-074, BR-075, BR-076.
- Dependencies · Current grants, eligible scope and independent related-action authority. Financial overrides require separate permission.
- Policy decisions · OQ-067, OQ-087, OQ-077, OQ-078.
- Status · Proposed. Individual grants await Phase 02.11 review.

### PERM-130 · `quotes.view`

- Resource · quotes.
- Action · view.
- Actors · Explicitly authorized role holders.
- Applicable Data Scope · Own, Assigned, Team, Organization.
- Sensitivity · Standard.
- Source feature · F-09-01 (Quotes List).
- Requirements · FR-119, AC-259, AC-260.
- Rules · BR-080, BR-089.
- Dependencies · Current grants, eligible scope and independent related-action authority. Financial overrides require separate permission.
- Policy decisions · OQ-067, OQ-087.
- Status · Proposed. Individual grants await Phase 02.11 review.

### PERM-131 · `quotes.create`

- Resource · quotes.
- Action · create.
- Actors · Explicitly authorized role holders.
- Applicable Data Scope · Own, Assigned, Team, Organization.
- Sensitivity · High impact.
- Source feature · F-09-02 (Quote Builder).
- Requirements · FR-120, AC-261, AC-262.
- Rules · BR-080, BR-078.
- Dependencies · Current grants, eligible scope and independent related-action authority. Financial overrides require separate permission.
- Policy decisions · OQ-067, OQ-087, OQ-081, OQ-080.
- Status · Proposed. Individual grants await Phase 02.11 review.

### PERM-132 · `quotes.update`

- Resource · quotes.
- Action · update.
- Actors · Explicitly authorized role holders.
- Applicable Data Scope · Own, Assigned, Team, Organization.
- Sensitivity · High impact.
- Source feature · F-09-02 (Quote Builder).
- Requirements · FR-120, AC-261, AC-262.
- Rules · BR-080, BR-078.
- Dependencies · Current grants, eligible scope and independent related-action authority. Financial overrides require separate permission.
- Policy decisions · OQ-067, OQ-087, OQ-081, OQ-080.
- Status · Proposed. Individual grants await Phase 02.11 review.

### PERM-133 · `quotes.issue`

- Resource · quotes.
- Action · issue.
- Actors · Explicitly authorized role holders.
- Applicable Data Scope · Own, Assigned, Team, Organization.
- Sensitivity · High impact.
- Source feature · F-09-08 (Quote Status).
- Requirements · FR-126, AC-273, AC-274.
- Rules · BR-082, BR-083.
- Dependencies · Current grants, eligible scope and independent related-action authority. Financial overrides require separate permission.
- Policy decisions · OQ-067, OQ-087, OQ-082.
- Status · Proposed. Individual grants await Phase 02.11 review.

### PERM-134 · `quotes.revise`

- Resource · quotes.
- Action · revise.
- Actors · Explicitly authorized role holders.
- Applicable Data Scope · Own, Assigned, Team, Organization.
- Sensitivity · Standard.
- Source feature · F-09-10 (Quote Version History).
- Requirements · FR-128, AC-277, AC-278.
- Rules · BR-081.
- Dependencies · Current grants, eligible scope and independent related-action authority. Financial overrides require separate permission.
- Policy decisions · OQ-067, OQ-087, OQ-082.
- Status · Proposed. Individual grants await Phase 02.11 review.

### PERM-135 · `quotes.record_acceptance`

- Resource · quotes.
- Action · record_acceptance.
- Actors · Explicitly authorized role holders.
- Applicable Data Scope · Own, Assigned, Team, Organization.
- Sensitivity · High impact.
- Source feature · F-09-08 (Quote Status).
- Requirements · FR-126, AC-273, AC-274.
- Rules · BR-082, BR-083.
- Dependencies · Current grants, eligible scope and independent related-action authority. Financial overrides require separate permission.
- Policy decisions · OQ-067, OQ-087, OQ-082.
- Status · Proposed. Individual grants await Phase 02.11 review.

### PERM-136 · `quotes.record_rejection`

- Resource · quotes.
- Action · record_rejection.
- Actors · Explicitly authorized role holders.
- Applicable Data Scope · Own, Assigned, Team, Organization.
- Sensitivity · High impact.
- Source feature · F-09-08 (Quote Status).
- Requirements · FR-126, AC-273, AC-274.
- Rules · BR-082, BR-083.
- Dependencies · Current grants, eligible scope and independent related-action authority. Financial overrides require separate permission.
- Policy decisions · OQ-067, OQ-087, OQ-082.
- Status · Proposed. Individual grants await Phase 02.11 review.

### PERM-137 · `quotes.cancel`

- Resource · quotes.
- Action · cancel.
- Actors · Explicitly authorized role holders.
- Applicable Data Scope · Own, Assigned, Team, Organization.
- Sensitivity · High impact.
- Source feature · F-09-08 (Quote Status).
- Requirements · FR-126, AC-273, AC-274.
- Rules · BR-082, BR-083.
- Dependencies · Current grants, eligible scope and independent related-action authority. Financial overrides require separate permission.
- Policy decisions · OQ-067, OQ-087, OQ-082.
- Status · Proposed. Individual grants await Phase 02.11 review.

### PERM-138 · `quotes.override_price`

- Resource · quotes.
- Action · override_price.
- Actors · Explicitly authorized role holders.
- Applicable Data Scope · Own, Assigned, Team, Organization.
- Sensitivity · High impact.
- Source feature · F-09-05 (Quantity & Unit Price).
- Requirements · FR-123, AC-267, AC-268.
- Rules · BR-072, BR-069.
- Dependencies · Current grants, eligible scope and independent related-action authority. Financial overrides require separate permission.
- Policy decisions · OQ-067, OQ-087, OQ-080, OQ-075.
- Status · Proposed. Individual grants await Phase 02.11 review.

### PERM-139 · `quotes.override_discount`

- Resource · quotes.
- Action · override_discount.
- Actors · Explicitly authorized role holders.
- Applicable Data Scope · Own, Assigned, Team, Organization.
- Sensitivity · High impact.
- Source feature · F-09-06 (Discounts & Taxes).
- Requirements · FR-124, AC-269, AC-270.
- Rules · BR-073, BR-074, BR-075, BR-076.
- Dependencies · Current grants, eligible scope and independent related-action authority. Financial overrides require separate permission.
- Policy decisions · OQ-067, OQ-087, OQ-077, OQ-078.
- Status · Proposed. Individual grants await Phase 02.11 review.

### PERM-140 · `quotes.generate_pdf`

- Resource · quotes.
- Action · generate_pdf.
- Actors · Explicitly authorized role holders.
- Applicable Data Scope · Own, Assigned, Team, Organization.
- Sensitivity · Standard.
- Source feature · F-09-11 (PDF Generation).
- Requirements · FR-129, AC-279, AC-280.
- Rules · BR-079, BR-094.
- Dependencies · Current grants, eligible scope and independent related-action authority. Financial overrides require separate permission.
- Policy decisions · OQ-067, OQ-087, OQ-088.
- Status · Proposed. Individual grants await Phase 02.11 review.

### PERM-141 · `quotes.view_versions`

- Resource · quotes.
- Action · view_versions.
- Actors · Explicitly authorized role holders.
- Applicable Data Scope · Own, Assigned, Team, Organization.
- Sensitivity · Standard.
- Source feature · F-09-10 (Quote Version History).
- Requirements · FR-128, AC-277, AC-278.
- Rules · BR-081.
- Dependencies · Current grants, eligible scope and independent related-action authority. Financial overrides require separate permission.
- Policy decisions · OQ-067, OQ-087, OQ-082.
- Status · Proposed. Individual grants await Phase 02.11 review.

### PERM-142 · `quotes.convert`

- Resource · quotes.
- Action · convert.
- Actors · Explicitly authorized role holders.
- Applicable Data Scope · Own, Assigned, Team, Organization.
- Sensitivity · High impact.
- Source feature · F-09-12 (Convert Quote to Order).
- Requirements · FR-130, AC-281, AC-282.
- Rules · BR-079, BR-083, BR-084, BR-088.
- Dependencies · Current grants, eligible scope and independent related-action authority. Financial overrides require separate permission.
- Policy decisions · OQ-067, OQ-087, OQ-083, OQ-089.
- Status · Proposed. Individual grants await Phase 02.11 review.

### PERM-143 · `orders.view`

- Resource · orders.
- Action · view.
- Actors · Explicitly authorized role holders.
- Applicable Data Scope · Own, Assigned, Team, Organization.
- Sensitivity · Standard.
- Source feature · F-10-01 (Orders List).
- Requirements · FR-131, AC-283, AC-284.
- Rules · BR-085, BR-089.
- Dependencies · Current grants, eligible scope and independent related-action authority. Financial overrides require separate permission.
- Policy decisions · OQ-067, OQ-087.
- Status · Proposed. Individual grants await Phase 02.11 review.

### PERM-144 · `orders.create_from_quote`

- Resource · orders.
- Action · create_from_quote.
- Actors · Explicitly authorized role holders.
- Applicable Data Scope · Own, Assigned, Team, Organization.
- Sensitivity · High impact.
- Source feature · F-10-03 (Create from Quote).
- Requirements · FR-133, AC-287, AC-288.
- Rules · BR-084, BR-085, BR-088, BR-090.
- Dependencies · Current grants, eligible scope and independent related-action authority. Financial overrides require separate permission.
- Policy decisions · OQ-067, OQ-087, OQ-083, OQ-089.
- Status · Proposed. Individual grants await Phase 02.11 review.

### PERM-145 · `orders.confirm`

- Resource · orders.
- Action · confirm.
- Actors · Explicitly authorized role holders.
- Applicable Data Scope · Own, Assigned, Team, Organization.
- Sensitivity · High impact.
- Source feature · F-10-05 (Order Status).
- Requirements · FR-135, AC-291, AC-292.
- Rules · BR-086, BR-087.
- Dependencies · Current grants, eligible scope and independent related-action authority. Financial overrides require separate permission.
- Policy decisions · OQ-067, OQ-087, OQ-084.
- Status · Proposed. Individual grants await Phase 02.11 review.

### PERM-146 · `orders.complete`

- Resource · orders.
- Action · complete.
- Actors · Explicitly authorized role holders.
- Applicable Data Scope · Own, Assigned, Team, Organization.
- Sensitivity · High impact.
- Source feature · F-10-05 (Order Status).
- Requirements · FR-135, AC-291, AC-292.
- Rules · BR-086, BR-087.
- Dependencies · Current grants, eligible scope and independent related-action authority. Financial overrides require separate permission.
- Policy decisions · OQ-067, OQ-087, OQ-084.
- Status · Proposed. Individual grants await Phase 02.11 review.

### PERM-147 · `orders.cancel`

- Resource · orders.
- Action · cancel.
- Actors · Explicitly authorized role holders.
- Applicable Data Scope · Own, Assigned, Team, Organization.
- Sensitivity · High impact.
- Source feature · F-10-10 (Cancel Order).
- Requirements · FR-140, AC-301, AC-302.
- Rules · BR-086, BR-087, BR-090.
- Dependencies · Current grants, eligible scope and independent related-action authority. Financial overrides require separate permission.
- Policy decisions · OQ-067, OQ-087, OQ-085, OQ-089.
- Status · Proposed. Individual grants await Phase 02.11 review.

### PERM-148 · `orders.view_history`

- Resource · orders.
- Action · view_history.
- Actors · Explicitly authorized role holders.
- Applicable Data Scope · Own, Assigned, Team, Organization.
- Sensitivity · Standard.
- Source feature · F-10-07 (Order History).
- Requirements · FR-137, AC-295, AC-296.
- Rules · BR-089.
- Dependencies · Current grants, eligible scope and independent related-action authority. Financial overrides require separate permission.
- Policy decisions · OQ-067, OQ-087.
- Status · Proposed. Individual grants await Phase 02.11 review.

### PERM-149 · `orders.export`

- Resource · orders.
- Action · export.
- Actors · Explicitly authorized role holders.
- Applicable Data Scope · Own, Assigned, Team, Organization.
- Sensitivity · High impact.
- Source feature · F-10-11 (Export Order).
- Requirements · FR-141, AC-303, AC-304.
- Rules · BR-094.
- Dependencies · Current grants, eligible scope and independent related-action authority. Financial overrides require separate permission.
- Policy decisions · OQ-067, OQ-087, OQ-088.
- Status · Proposed. Individual grants await Phase 02.11 review.


### PERM-150 · `tasks.view`

- Resource · tasks.
- Action · view.
- Actors · Explicitly authorized role holders.
- Applicable Data Scope · Own, Assigned, Team, Organization.
- Sensitivity · Standard.
- Source feature · F-11-01.
- Requirements · FR-142.
- Rules · BR-095.
- Dependencies · Current grants, eligible scope and independent related-record access.
- Status · Proposed. Individual grants await Phase 02.11 review.


### PERM-151 · `tasks.create`

- Resource · tasks.
- Action · create.
- Actors · Explicitly authorized role holders.
- Applicable Data Scope · Own, Assigned, Team, Organization.
- Sensitivity · Standard.
- Source feature · F-11-01.
- Requirements · FR-142.
- Rules · BR-095.
- Dependencies · Current grants, eligible scope and independent related-record access.
- Status · Proposed. Individual grants await Phase 02.11 review.


### PERM-152 · `tasks.update`

- Resource · tasks.
- Action · update.
- Actors · Explicitly authorized role holders.
- Applicable Data Scope · Own, Assigned, Team, Organization.
- Sensitivity · High impact.
- Source feature · F-11-08.
- Requirements · FR-149.
- Rules · BR-095.
- Dependencies · Current grants, eligible scope and independent related-record access.
- Status · Proposed. Individual grants await Phase 02.11 review.


### PERM-153 · `tasks.assign`

- Resource · tasks.
- Action · assign.
- Actors · Explicitly authorized role holders.
- Applicable Data Scope · Own, Assigned, Team, Organization.
- Sensitivity · High impact.
- Source feature · F-11-07.
- Requirements · FR-148.
- Rules · BR-095.
- Dependencies · Current grants, eligible scope and independent related-record access.
- Status · Proposed. Individual grants await Phase 02.11 review.


### PERM-154 · `tasks.manage_recurrence`

- Resource · tasks.
- Action · manage_recurrence.
- Actors · Explicitly authorized role holders.
- Applicable Data Scope · Own, Assigned, Team, Organization.
- Sensitivity · High impact.
- Source feature · F-11-09.
- Requirements · FR-150.
- Rules · BR-096.
- Dependencies · Current grants, eligible scope and independent related-record access.
- Status · Proposed. Individual grants await Phase 02.11 review.


### PERM-155 · `tasks.manage_reminders`

- Resource · tasks.
- Action · manage_reminders.
- Actors · Explicitly authorized role holders.
- Applicable Data Scope · Own, Assigned, Team, Organization.
- Sensitivity · Standard.
- Source feature · F-11-10.
- Requirements · FR-151.
- Rules · BR-096.
- Dependencies · Current grants, eligible scope and independent related-record access.
- Status · Proposed. Individual grants await Phase 02.11 review.


### PERM-156 · `activities.view`

- Resource · activities.
- Action · view.
- Actors · Explicitly authorized role holders.
- Applicable Data Scope · Own, Assigned, Team, Organization.
- Sensitivity · Standard.
- Source feature · F-11-13.
- Requirements · FR-154.
- Rules · BR-098.
- Dependencies · Current grants, eligible scope and independent related-record access.
- Status · Proposed. Individual grants await Phase 02.11 review.


### PERM-157 · `activities.manage`

- Resource · activities.
- Action · manage.
- Actors · Explicitly authorized role holders.
- Applicable Data Scope · Own, Assigned, Team, Organization.
- Sensitivity · High impact.
- Source feature · F-11-11.
- Requirements · FR-152.
- Rules · BR-098.
- Dependencies · Current grants, eligible scope and independent related-record access.
- Status · Proposed. Individual grants await Phase 02.11 review.


### PERM-158 · `calendar.view`

- Resource · calendar.
- Action · view.
- Actors · Explicitly authorized role holders.
- Applicable Data Scope · Own, Assigned, Team, Organization.
- Sensitivity · Standard.
- Source feature · F-12-01.
- Requirements · FR-156.
- Rules · BR-097.
- Dependencies · Current grants, eligible scope and independent related-record access.
- Status · Proposed. Individual grants await Phase 02.11 review.


### PERM-159 · `calendar.manage`

- Resource · calendar.
- Action · manage.
- Actors · Explicitly authorized role holders.
- Applicable Data Scope · Own, Assigned, Team, Organization.
- Sensitivity · High impact.
- Source feature · F-12-07.
- Requirements · FR-162.
- Rules · BR-097.
- Dependencies · Current grants, eligible scope and independent related-record access.
- Status · Proposed. Individual grants await Phase 02.11 review.


### PERM-160 · `calendar.manage_categories`

- Resource · calendar.
- Action · manage_categories.
- Actors · Explicitly authorized role holders.
- Applicable Data Scope · Organization.
- Sensitivity · High impact.
- Source feature · F-12-10.
- Requirements · FR-165.
- Rules · BR-098.
- Dependencies · Current grants, eligible scope and independent related-record access.
- Status · Proposed. Individual grants await Phase 02.11 review.


### PERM-161 · `dashboard.view`

- Resource · dashboard.
- Action · view.
- Actors · Explicitly authorized role holders.
- Applicable Data Scope · Own, Assigned, Team, Organization.
- Sensitivity · Standard.
- Source feature · F-02-03.
- Requirements · FR-170.
- Rules · BR-099.
- Dependencies · Current grants, eligible scope and independent related-record access.
- Status · Proposed. Individual grants await Phase 02.11 review.


### PERM-162 · `dashboard.manage_layout`

- Resource · dashboard.
- Action · manage_layout.
- Actors · Explicitly authorized role holders.
- Applicable Data Scope · Own.
- Sensitivity · Standard.
- Source feature · F-02-09.
- Requirements · FR-176.
- Rules · BR-101.
- Dependencies · Current grants, eligible scope and independent related-record access.
- Status · Proposed. Individual grants await Phase 02.11 review.


### PERM-163 · `analytics.view`

- Resource · analytics.
- Action · view.
- Actors · Explicitly authorized role holders.
- Applicable Data Scope · Own, Assigned, Team, Organization.
- Sensitivity · Standard.
- Source feature · F-02-01.
- Requirements · FR-168.
- Rules · BR-100.
- Dependencies · Current grants, eligible scope and independent related-record access.
- Status · Proposed. Individual grants await Phase 02.11 review.


### PERM-164 · `analytics.view_financial`

- Resource · analytics.
- Action · view_financial.
- Actors · Explicitly authorized role holders.
- Applicable Data Scope · Own, Assigned, Team, Organization.
- Sensitivity · High impact.
- Source feature · F-02-04.
- Requirements · FR-171.
- Rules · BR-099.
- Dependencies · Current grants, eligible scope and independent related-record access.
- Status · Proposed. Individual grants await Phase 02.11 review.


### PERM-165 · `reports.view`

- Resource · reports.
- Action · view.
- Actors · Explicitly authorized role holders.
- Applicable Data Scope · Own, Assigned, Team, Organization.
- Sensitivity · Standard.
- Source feature · F-13-01.
- Requirements · FR-181.
- Rules · BR-099.
- Dependencies · Current grants, eligible scope and independent related-record access.
- Status · Proposed. Individual grants await Phase 02.11 review.


### PERM-166 · `reports.manage`

- Resource · reports.
- Action · manage.
- Actors · Explicitly authorized role holders.
- Applicable Data Scope · Own, Team, Organization.
- Sensitivity · Standard.
- Source feature · F-13-11.
- Requirements · FR-191.
- Rules · BR-099.
- Dependencies · Current grants, eligible scope and independent related-record access.
- Status · Proposed. Individual grants await Phase 02.11 review.


### PERM-167 · `reports.export`

- Resource · reports.
- Action · export.
- Actors · Explicitly authorized role holders.
- Applicable Data Scope · Own, Assigned, Team, Organization.
- Sensitivity · High impact.
- Source feature · F-13-12.
- Requirements · FR-192.
- Rules · BR-099.
- Dependencies · Current grants, eligible scope and independent related-record access.
- Status · Proposed. Individual grants await Phase 02.11 review.


### PERM-168 · `reports.build`

- Resource · reports.
- Action · build.
- Actors · Explicitly authorized role holders.
- Applicable Data Scope · Own, Team, Organization.
- Sensitivity · High impact.
- Source feature · F-13-13.
- Requirements · FR-193.
- Rules · BR-099.
- Dependencies · Current grants, eligible scope and independent related-record access.
- Status · Proposed. Individual grants await Phase 02.11 review.


### PERM-169 · `notifications.view`

- Resource · notifications.
- Action · view.
- Actors · Explicitly authorized role holders.
- Applicable Data Scope · Own.
- Sensitivity · Standard.
- Source feature · F-17-01.
- Requirements · FR-194.
- Rules · BR-103.
- Dependencies · Current grants, eligible scope and independent related-record access.
- Status · Proposed. Individual grants await Phase 02.11 review.


### PERM-170 · `notifications.mark_read`

- Resource · notifications.
- Action · mark_read.
- Actors · Explicitly authorized role holders.
- Applicable Data Scope · Own.
- Sensitivity · Standard.
- Source feature · F-17-04.
- Requirements · FR-197.
- Rules · BR-104.
- Dependencies · Current grants, eligible scope and independent related-record access.
- Status · Proposed. Individual grants await Phase 02.11 review.


### PERM-171 · `notifications.preferences`

- Resource · notifications.
- Action · preferences.
- Actors · Explicitly authorized role holders.
- Applicable Data Scope · Own.
- Sensitivity · Standard.
- Source feature · F-17-07.
- Requirements · FR-200.
- Rules · BR-103.
- Dependencies · Current grants, eligible scope and independent related-record access.
- Status · Proposed. Individual grants await Phase 02.11 review.


### PERM-172 · `audit.view`

- Resource · audit.
- Action · view.
- Actors · Explicitly authorized role holders.
- Applicable Data Scope · Team, Organization.
- Sensitivity · High impact.
- Source feature · F-18-01.
- Requirements · FR-203.
- Rules · BR-105.
- Dependencies · Current grants, eligible scope and independent related-record access.
- Status · Proposed. Individual grants await Phase 02.11 review.


### PERM-173 · `audit.view_security`

- Resource · audit.
- Action · view_security.
- Actors · Explicitly authorized role holders.
- Applicable Data Scope · Organization.
- Sensitivity · High impact.
- Source feature · F-18-08.
- Requirements · FR-210.
- Rules · BR-105.
- Dependencies · Current grants, eligible scope and independent related-record access.
- Status · Proposed. Individual grants await Phase 02.11 review.


### PERM-174 · `audit.export`

- Resource · audit.
- Action · export.
- Actors · Explicitly authorized role holders.
- Applicable Data Scope · Team, Organization.
- Sensitivity · High impact.
- Source feature · F-18-10.
- Requirements · FR-212.
- Rules · BR-105.
- Dependencies · Current grants, eligible scope and independent related-record access.
- Status · Proposed. Individual grants await Phase 02.11 review.


### PERM-175 · `settings.view`

- Resource · settings.
- Action · view.
- Actors · Explicitly authorized role holders.
- Applicable Data Scope · Organization.
- Sensitivity · Standard.
- Source feature · F-19-02.
- Requirements · FR-215.
- Rules · BR-107.
- Dependencies · Current grants, eligible scope and independent related-record access.
- Status · Proposed. Individual grants await Phase 02.11 review.


### PERM-176 · `settings.manage`

- Resource · settings.
- Action · manage.
- Actors · Explicitly authorized role holders.
- Applicable Data Scope · Organization.
- Sensitivity · High impact.
- Source feature · F-19-01.
- Requirements · FR-214.
- Rules · BR-107.
- Dependencies · Current grants, eligible scope and independent related-record access.
- Status · Proposed. Individual grants await Phase 02.11 review.


### PERM-177 · `settings.manage_currency`

- Resource · settings.
- Action · manage_currency.
- Actors · Explicitly authorized role holders.
- Applicable Data Scope · Organization.
- Sensitivity · High impact.
- Source feature · F-19-06.
- Requirements · FR-219.
- Rules · BR-107.
- Dependencies · Current grants, eligible scope and independent related-record access.
- Status · Proposed. Individual grants await Phase 02.11 review.


### PERM-178 · `settings.manage_notifications`

- Resource · settings.
- Action · manage_notifications.
- Actors · Explicitly authorized role holders.
- Applicable Data Scope · Organization.
- Sensitivity · High impact.
- Source feature · F-19-11.
- Requirements · FR-224.
- Rules · BR-107.
- Dependencies · Current grants, eligible scope and independent related-record access.
- Status · Proposed. Individual grants await Phase 02.11 review.


### PERM-179 · `settings.manage_security`

- Resource · settings.
- Action · manage_security.
- Actors · Explicitly authorized role holders.
- Applicable Data Scope · Organization.
- Sensitivity · High impact.
- Source feature · F-19-12.
- Requirements · FR-225.
- Rules · BR-107.
- Dependencies · Current grants, eligible scope and independent related-record access.
- Status · Proposed. Individual grants await Phase 02.11 review.


### PERM-180 · `custom_fields.manage`

- Resource · custom_fields.
- Action · manage.
- Actors · Explicitly authorized role holders.
- Applicable Data Scope · Organization.
- Sensitivity · High impact.
- Source feature · F-19-09.
- Requirements · FR-222.
- Rules · BR-108.
- Dependencies · Current grants, eligible scope and independent related-record access.
- Status · Proposed. Individual grants await Phase 02.11 review.


### PERM-181 · `tags.manage`

- Resource · tags.
- Action · manage.
- Actors · Explicitly authorized role holders.
- Applicable Data Scope · Organization.
- Sensitivity · Standard.
- Source feature · F-19-10.
- Requirements · FR-223.
- Rules · BR-108.
- Dependencies · Current grants, eligible scope and independent related-record access.
- Status · Proposed. Individual grants await Phase 02.11 review.


### PERM-182 · `profile.update`

- Resource · profile.
- Action · update.
- Actors · Explicitly authorized role holders.
- Applicable Data Scope · Own.
- Sensitivity · Standard.
- Source feature · F-20-01.
- Requirements · FR-226.
- Rules · BR-107.
- Dependencies · Current grants, eligible scope and independent related-record access.
- Status · Proposed. Individual grants await Phase 02.11 review.


### PERM-183 · `profile.update_preferences`

- Resource · profile.
- Action · update_preferences.
- Actors · Explicitly authorized role holders.
- Applicable Data Scope · Own.
- Sensitivity · Standard.
- Source feature · F-20-04.
- Requirements · FR-229.
- Rules · BR-107.
- Dependencies · Current grants, eligible scope and independent related-record access.
- Status · Proposed. Individual grants await Phase 02.11 review.


### PERM-184 · `search.use`

- Resource · search.
- Action · use.
- Actors · Explicitly authorized role holders.
- Applicable Data Scope · Own.
- Sensitivity · Standard.
- Source feature · F-21-01.
- Requirements · FR-235.
- Rules · BR-109.
- Dependencies · Current grants, eligible scope and independent related-record access.
- Status · Proposed. Individual grants await Phase 02.11 review.


### PERM-185 · `favorites.manage`

- Resource · favorites.
- Action · manage.
- Actors · Explicitly authorized role holders.
- Applicable Data Scope · Own.
- Sensitivity · Standard.
- Source feature · F-21-04.
- Requirements · FR-238.
- Rules · BR-109.
- Dependencies · Current grants, eligible scope and independent related-record access.
- Status · Proposed. Individual grants await Phase 02.11 review.


### PERM-186 · `imports.execute`

- Resource · imports.
- Action · execute.
- Actors · Explicitly authorized role holders.
- Applicable Data Scope · Own, Team, Organization.
- Sensitivity · High impact.
- Source feature · F-22-01.
- Requirements · FR-244.
- Rules · BR-110.
- Dependencies · Current grants, eligible scope and independent related-record access.
- Status · Proposed. Individual grants await Phase 02.11 review.


### PERM-187 · `imports.view_history`

- Resource · imports.
- Action · view_history.
- Actors · Explicitly authorized role holders.
- Applicable Data Scope · Own, Team, Organization.
- Sensitivity · High impact.
- Source feature · F-22-07.
- Requirements · FR-250.
- Rules · BR-110.
- Dependencies · Current grants, eligible scope and independent related-record access.
- Status · Proposed. Individual grants await Phase 02.11 review.


### PERM-188 · `exports.execute`

- Resource · exports.
- Action · execute.
- Actors · Explicitly authorized role holders.
- Applicable Data Scope · Own, Team, Organization.
- Sensitivity · High impact.
- Source feature · F-22-08.
- Requirements · FR-251.
- Rules · BR-110.
- Dependencies · Current grants, eligible scope and independent related-record access.
- Status · Proposed. Individual grants await Phase 02.11 review.

## Approved policy boundaries

PD-027 preserves action-specific grants and current Data Scope checks for reporting, notification recovery, audit access, search and export. Individual permission records and role grants remain Proposed. Audit visibility requires an explicit field allowlist. Settings changes cannot override mandatory policy.

## Phase 02.11 review boundary

All 188 permission identities remain distinct. Review sensitive commercial actions PERM-133, PERM-135–139, PERM-142, PERM-144–147 and PERM-149 independently. The [role matrix](role-permission-matrix.md) records pending Sales Manager grants. No grant follows implicitly from view, assignment, conversion or access to a related record.

## Final policy application

Scoring configuration, score override, probability override and bulk closure require independent current grants. OQ-070–072 do not approve individual permissions. OQ-046 permits safe warnings and explicitly authorized overrides without disclosing inaccessible matches. Note editing follows OQ-045 and current parent access.
