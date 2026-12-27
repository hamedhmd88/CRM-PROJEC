# Roles and permissions

**Status** — Approved Product Owner policies are integrated. Detailed requirements remain proposed where not directly approved. Approved scope remains in the [feature catalog](../feature-catalog.md). Shared authorization rules live in [organization and access](organization-and-access.md), and open decisions in [open questions](open-questions.md). Primary module MOD-15.

Each FR states the expected behavior under its conditions. Related BR and OQ records qualify the proposal. AC scenarios are proposed verification criteria and have not been executed.

## Role administration

System roles have stable protected identifiers. Review candidate definitions and grants in the [role-permission matrix](role-permission-matrix.md). The proposal prevents deletion or unrestricted editing of system roles. A custom role may be created from an eligible template with independent grants.

Custom role creation requires a unique name, description and eligible permission and scope selections. Before editing an assigned role, review affected users and resulting access. Assignment and removal require current delegation authority. A custom role with active assignments requires reassignment or removal of those assignments before deletion. Historical references remain attributable.

The [shared authorization model](organization-and-access.md) owns grant combination and recovery safeguards. Effective access must be recalculated for protected decisions after assignment or scope changes. Proposed system role definitions and delegation boundaries remain subject to OQ-001, OQ-002 and OQ-008.

## FR-021 — System Roles

**Feature and module** — F-15-01, MOD-15

**Sources** — PD-002, PD-003, PD-004; STD-001, STD-010, STD-019

**Actor** — An authorized role administrator

**Precondition** — System roles exist.

**Trigger** — The actor reviews system roles.

**Requirement** — The system MUST identify protected system roles and their permitted inspection details.

**Access and dependencies** — Apply BR-005, BR-017. Related approved decisions are recorded in OQ-001, OQ-009.

**Acceptance** — AC-041, AC-042

**Status** — Proposed.

### AC-041 — System Roles permitted outcome

**Related record** — FR-021, F-15-01

**Given** — System roles exist and the actor has the required authority.

**When** — The actor reviews system roles.

**Then** — The system does identify protected system roles and their permitted inspection details. No access beyond the applicable grant is provided.

**Verification** — Scenario review and future acceptance testing. Not executed.

**Status** — Proposed.

### AC-042 — System Roles guarded outcome

**Related record** — FR-021, F-15-01

**Given** — A relevant eligibility or authorization guard fails.

**When** — The actor reviews system roles.

**Then** — Unauthorized viewers receive no restricted role details.

**Verification** — Negative scenario review and future acceptance testing. Not executed.

**Status** — Proposed.

## FR-022 — Custom Roles

**Feature and module** — F-15-02, MOD-15

**Sources** — PD-002, PD-003, PD-004; STD-001, STD-010, STD-019

**Actor** — An authorized role administrator

**Precondition** — Custom roles exist.

**Trigger** — The actor reviews custom roles.

**Requirement** — The system MUST distinguish custom roles from protected system roles.

**Access and dependencies** — Apply BR-004, BR-017, BR-019. Related approved decisions are recorded in OQ-001, OQ-002.

**Acceptance** — AC-043, AC-044

**Status** — Proposed.

### AC-043 — Custom Roles permitted outcome

**Related record** — FR-022, F-15-02

**Given** — Custom roles exist and the actor has the required authority.

**When** — The actor reviews custom roles.

**Then** — The system does distinguish custom roles from protected system roles. No access beyond the applicable grant is provided.

**Verification** — Scenario review and future acceptance testing. Not executed.

**Status** — Proposed.

### AC-044 — Custom Roles guarded outcome

**Related record** — FR-022, F-15-02

**Given** — A relevant eligibility or authorization guard fails.

**When** — The actor reviews custom roles.

**Then** — Unavailable roles are not exposed.

**Verification** — Negative scenario review and future acceptance testing. Not executed.

**Status** — Proposed.

## FR-023 — Role Creation

**Feature and module** — F-15-03, MOD-15

**Sources** — PD-002, PD-003, PD-004; STD-001, STD-010, STD-019

**Actor** — An authorized role administrator

**Precondition** — A unique valid role definition is supplied.

**Trigger** — The actor creates a custom role.

**Requirement** — The system MUST create a custom role only with delegable permissions and valid scopes.

**Access and dependencies** — Apply BR-004, BR-017, BR-019. Related approved decisions are recorded in OQ-001, OQ-008.

**Acceptance** — AC-045, AC-046

**Status** — Proposed.

### AC-045 — Role Creation permitted outcome

**Related record** — FR-023, F-15-03

**Given** — A unique valid role definition is supplied and the actor has the required authority.

**When** — The actor creates a custom role.

**Then** — The system does create a custom role only with delegable permissions and valid scopes. No access beyond the applicable grant is provided.

**Verification** — Scenario review and future acceptance testing. Not executed.

**Status** — Proposed.

### AC-046 — Role Creation guarded outcome

**Related record** — FR-023, F-15-03

**Given** — A relevant eligibility or authorization guard fails.

**When** — The actor creates a custom role.

**Then** — Duplicate names or excessive grants are rejected.

**Verification** — Negative scenario review and future acceptance testing. Not executed.

**Status** — Proposed.

## FR-024 — Role Editing

**Feature and module** — F-15-04, MOD-15

**Sources** — PD-002, PD-003, PD-004; STD-001, STD-010, STD-019

**Actor** — An authorized role administrator

**Precondition** — A custom role is manageable.

**Trigger** — The actor edits a role.

**Requirement** — The system MUST validate proposed changes against delegation and recovery safeguards before updating effective grants.

**Access and dependencies** — Apply BR-004, BR-005, BR-017, BR-019, BR-024. Related approved decisions are recorded in OQ-001, OQ-008, OQ-009.

**Acceptance** — AC-047, AC-048

**Status** — Proposed.

### AC-047 — Role Editing permitted outcome

**Related record** — FR-024, F-15-04

**Given** — A custom role is manageable and the actor has the required authority.

**When** — The actor edits a role.

**Then** — The system does validate proposed changes against delegation and recovery safeguards before updating effective grants. No access beyond the applicable grant is provided.

**Verification** — Scenario review and future acceptance testing. Not executed.

**Status** — Proposed.

### AC-048 — Role Editing guarded outcome

**Related record** — FR-024, F-15-04

**Given** — A relevant eligibility or authorization guard fails.

**When** — The actor edits a role.

**Then** — Invalid changes leave existing grants intact.

**Verification** — Negative scenario review and future acceptance testing. Not executed.

**Status** — Proposed.

## FR-025 — Permission Matrix

**Feature and module** — F-15-05, MOD-15

**Sources** — PD-002, PD-003, PD-004; STD-001, STD-010, STD-019

**Actor** — An authorized role administrator

**Precondition** — The actor may inspect grants.

**Trigger** — The actor reviews the permission matrix.

**Requirement** — The system MUST present role grants and scope restrictions without treating absent grants as explicit denies.

**Access and dependencies** — Apply BR-003, BR-019. Related approved decisions are recorded in OQ-001, OQ-007.

**Acceptance** — AC-049, AC-050

**Status** — Proposed.

### AC-049 — Permission Matrix permitted outcome

**Related record** — FR-025, F-15-05

**Given** — The actor may inspect grants and the actor has the required authority.

**When** — The actor reviews the permission matrix.

**Then** — The system does present role grants and scope restrictions without treating absent grants as explicit denies. No access beyond the applicable grant is provided.

**Verification** — Scenario review and future acceptance testing. Not executed.

**Status** — Proposed.

### AC-050 — Permission Matrix guarded outcome

**Related record** — FR-025, F-15-05

**Given** — A relevant eligibility or authorization guard fails.

**When** — The actor reviews the permission matrix.

**Then** — Restricted grant details remain inaccessible.

**Verification** — Negative scenario review and future acceptance testing. Not executed.

**Status** — Proposed.

## FR-026 — Permission Groups

**Feature and module** — F-15-06, MOD-15

**Sources** — PD-002, PD-003, PD-004; STD-001, STD-010, STD-019

**Actor** — An authorized role administrator

**Precondition** — Permission categories are available.

**Trigger** — The actor reviews permission groups.

**Requirement** — The system MUST group permissions consistently while preserving each action's independent grant and scope.

**Access and dependencies** — Apply BR-003, BR-019. Related approved decisions are recorded in OQ-001, OQ-007.

**Acceptance** — AC-051, AC-052

**Status** — Proposed.

### AC-051 — Permission Groups permitted outcome

**Related record** — FR-026, F-15-06

**Given** — Permission categories are available and the actor has the required authority.

**When** — The actor reviews permission groups.

**Then** — The system does group permissions consistently while preserving each action's independent grant and scope. No access beyond the applicable grant is provided.

**Verification** — Scenario review and future acceptance testing. Not executed.

**Status** — Proposed.

### AC-052 — Permission Groups guarded outcome

**Related record** — FR-026, F-15-06

**Given** — A relevant eligibility or authorization guard fails.

**When** — The actor reviews permission groups.

**Then** — Grouping must not expand permissions.

**Verification** — Negative scenario review and future acceptance testing. Not executed.

**Status** — Proposed.

## FR-027 — Data Scope

**Feature and module** — F-15-07, MOD-15

**Sources** — PD-002, PD-003, PD-004; STD-001, STD-010, STD-019

**Actor** — An authorized role administrator

**Precondition** — A resource action supports record scope.

**Trigger** — The actor sets a data scope.

**Requirement** — The system MUST associate each scope with its permission grant and reject unsupported combinations.

**Access and dependencies** — Apply BR-003, BR-018, BR-019. Related approved decisions are recorded in OQ-006, OQ-007.

**Acceptance** — AC-053, AC-054

**Status** — Approved. Product Owner policy in Phase 02.3 instructions.

### AC-053 — Data Scope permitted outcome

**Related record** — FR-027, F-15-07

**Given** — A resource action supports record scope and the actor has the required authority.

**When** — The actor sets a data scope.

**Then** — The system does associate each scope with its permission grant and reject unsupported combinations. No access beyond the applicable grant is provided.

**Verification** — Scenario review and future acceptance testing. Not executed.

**Status** — Proposed.

### AC-054 — Data Scope guarded outcome

**Related record** — FR-027, F-15-07

**Given** — A relevant eligibility or authorization guard fails.

**When** — The actor sets a data scope.

**Then** — A broad view scope cannot expand update access.

**Verification** — Negative scenario review and future acceptance testing. Not executed.

**Status** — Proposed.

## FR-028 — Role Assignment

**Feature and module** — F-15-08, MOD-15

**Sources** — PD-002, PD-003, PD-004; STD-001, STD-010, STD-019

**Actor** — An authorized role administrator

**Precondition** — A role and recipient are eligible.

**Trigger** — The actor assigns or removes a role.

**Requirement** — The system MUST validate delegation and administrative recovery before changing assignments.

**Access and dependencies** — Apply BR-004, BR-005, BR-019, BR-020, BR-024. Related approved decisions are recorded in OQ-002, OQ-008, OQ-009.

**Acceptance** — AC-055, AC-056

**Status** — Proposed.

### AC-055 — Role Assignment permitted outcome

**Related record** — FR-028, F-15-08

**Given** — A role and recipient are eligible and the actor has the required authority.

**When** — The actor assigns or removes a role.

**Then** — The system does validate delegation and administrative recovery before changing assignments. No access beyond the applicable grant is provided.

**Verification** — Scenario review and future acceptance testing. Not executed.

**Status** — Proposed.

### AC-056 — Role Assignment guarded outcome

**Related record** — FR-028, F-15-08

**Given** — A relevant eligibility or authorization guard fails.

**When** — The actor assigns or removes a role.

**Then** — Concurrent changes cannot remove the last recovery authority.

**Verification** — Negative scenario review and future acceptance testing. Not executed.

**Status** — Proposed.

## FR-029 — Effective Permissions

**Feature and module** — F-15-09, MOD-15

**Sources** — PD-002, PD-003, PD-004; STD-001, STD-010, STD-019

**Actor** — An authorized administrator or user

**Precondition** — The actor may inspect effective access.

**Trigger** — The actor reviews effective permissions.

**Requirement** — The system MUST show effective grants with their applicable scopes and distinguish proposed grants.

**Access and dependencies** — Apply BR-003, BR-018, BR-019. Related approved decisions are recorded in OQ-002, OQ-007, OQ-018.

**Acceptance** — AC-057, AC-058

**Status** — Proposed.

### AC-057 — Effective Permissions permitted outcome

**Related record** — FR-029, F-15-09

**Given** — The actor may inspect effective access and the actor has the required authority.

**When** — The actor reviews effective permissions.

**Then** — The system does show effective grants with their applicable scopes and distinguish proposed grants. No access beyond the applicable grant is provided.

**Verification** — Scenario review and future acceptance testing. Not executed.

**Status** — Proposed.

### AC-058 — Effective Permissions guarded outcome

**Related record** — FR-029, F-15-09

**Given** — A relevant eligibility or authorization guard fails.

**When** — The actor reviews effective permissions.

**Then** — The view must not imply access absent from grants.

**Verification** — Negative scenario review and future acceptance testing. Not executed.

**Status** — Proposed.

## FR-030 — Protected System Roles

**Feature and module** — F-15-10, MOD-15

**Sources** — PD-002, PD-003, PD-004; STD-001, STD-010, STD-019

**Actor** — An authorized role administrator

**Precondition** — A protected role is targeted.

**Trigger** — The actor attempts to edit or remove it.

**Requirement** — The system MUST prevent deletion or unsafe modification of protected system roles.

**Access and dependencies** — Apply BR-005, BR-017. Related approved decisions are recorded in OQ-001, OQ-009.

**Acceptance** — AC-059, AC-060

**Status** — Approved. Product Owner policy in Phase 02.3 instructions.

### AC-059 — Protected System Roles permitted outcome

**Given** — A protected system role exists.
**When** — An authorized administrator inspects its protection.
**Then** — Identify the system role and its protected status.
**Status** — Proposed. Not executed.

### AC-060 — Protected System Roles guarded outcome

**Given** — A protected system role is assigned.
**When** — An actor attempts deletion or unauthorized modification.
**Then** — Reject the change and preserve the role and effective assignments.
**Status** — Proposed. Not executed.


## FR-031 — Permission Change Audit

**Feature and module** — F-15-11, MOD-15

**Sources** — PD-002, PD-003, PD-004; STD-001, STD-010, STD-019

**Actor** — An authorized auditor

**Precondition** — A permission change has occurred.

**Trigger** — The actor reviews permission change history.

**Requirement** — The system MUST attribute sensitive grant changes to the actor and resource with redacted change information.

**Access and dependencies** — Apply BR-020. Related approved decisions are recorded in OQ-019.

**Acceptance** — AC-061, AC-062

**Status** — Proposed.

### AC-061 — Permission Change Audit permitted outcome

**Related record** — FR-031, F-15-11

**Given** — A permission change has occurred and the actor has the required authority.

**When** — The actor reviews permission change history.

**Then** — The system does attribute sensitive grant changes to the actor and resource with redacted change information. No access beyond the applicable grant is provided.

**Verification** — Scenario review and future acceptance testing. Not executed.

**Status** — Proposed.

### AC-062 — Permission Change Audit guarded outcome

**Related record** — FR-031, F-15-11

**Given** — A relevant eligibility or authorization guard fails.

**When** — The actor reviews permission change history.

**Then** — Unauthorized audit access is refused.

**Verification** — Negative scenario review and future acceptance testing. Not executed.

**Status** — Proposed.

## BR-017 — Role protection

**Features** — F-15-01, F-15-02, F-15-03, F-15-04, F-15-10

**Sources** — PD-002, PD-003, PD-004; STD-019. **Actors** — Authorized users, administrators or system processes as applicable to the linked features.

**Rule** — Seven fixed system roles are Super Admin, Administrator, Sales Manager, Sales Representative, Account Manager, Analyst and Viewer. Protect system roles from unauthorized modification and deletion. Custom roles remain supported.

**Related requirements** — FR-021, FR-022, FR-023, FR-024, FR-030

**Conditions** — Apply when the linked operation affects the described resource or access relationship. Reject violations without changing protected data.

**Rationale** — Preserve identity, access boundaries and accountable CRM records.

**Status** — Approved. Product Owner policy in Phase 02.3 instructions.

## US-006 — edit a custom role

**Story** — As a role administrator, I want to edit a custom role, so that I can maintain appropriate permissions.

**Related** — F-15-04, FR-024, AC-047. **Source** — PD-003, STD-019. **Status** — Proposed.

## UC-006 — edit a custom role

**Primary actor** — A role administrator. **Secondary actor** — System.

**Precondition** — A manageable custom role.

**Trigger** — The actor requests to edit a custom role.

**Main flow** — Review impact; validate scopes; confirm changes; inspect effective access.

**Alternative or exception** — Reject changes affecting protected recovery authority. Preserve protected data and provide safe recovery guidance.

**Postcondition** — The authorized outcome is confirmed or no unauthorized change occurs.

**Related** — F-15-04, FR-024, AC-047. Apply the linked business rules in FR-024. **Status** — Proposed.

## ST-018 — Custom role · Retire or delete

**Feature / requirement** — F-15-04, FR-024. **Sources** — PD-003, STD-019.

**Current state** — Active. **Trigger** — Retire or delete. **Target state** — Retired.

**Authorized actor** — Authorized role administrator. **Permission** — Current actor authority for this resource and action, or valid self-service credential where applicable.

**Preconditions and guards** — Assignments and recovery safeguards permit retirement. Recheck current eligibility at the point of change.

**Side effects** — Remove future grants under reviewed assignment policy. **Invalid transition** — Refuse without changing protected state; provide safe recovery guidance.

**Concurrency** — Competing changes must preserve the guard and consume single-use credentials at most once. **Audit** — Attribute sensitive changes and redact secrets. **Notification** — Notify only eligible recipients where a persistent event is required; delivery rules await Phase 02.8. **Feedback** — Confirm only the observed outcome.

**Acceptance** — AC-047, AC-048. **Status** — Proposed.

## EC-008 — Role edited while assigned

**Related** — F-15-04, FR-024, AC-048. **Source** — STD-019.

**Trigger** — An assigned role changes concurrently. **Expected** — Prevent stale changes from expanding grants. **Recovery** — Review current role impact and retry.

**Integrity** — No unauthorized or duplicate protected change may be committed. **Status** — Proposed.
