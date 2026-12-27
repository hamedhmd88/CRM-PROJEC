# Organization and access

**Status** — Proposed, with approved policies integrated and detailed specifications under review. PD-002 and PD-003 establish one organization, multiple teams and server-enforced granular access. PD-004 governs administrator-managed onboarding. STD-019 and STD-010 provide security and accessibility direction.

## Organization model

The initial structure is flat. Users may hold multiple eligible team memberships. An optional primary team must be an eligible membership and may provide defaults without expanding access. Team management requires explicit authority. No organization switch or inherited team hierarchy is assumed. Organization settings remain owned by MOD-19 and are specified in Phase 02.9.

## Effective authorization

For each action, establish whether authentication is required, validate identity, account and session eligibility, recognize the resource and action, then evaluate the matching grant and its eligible records. Check organization and team relationships, business guards and sensitive-operation safeguards. Deny when context is absent or invalid. Record applicable audit outcomes. Public authentication has separate eligibility checks.

Evaluate the same rules for direct record access, bulk actions, imports, exports, search, autocomplete, counts, pagination, reports, charts, maps, notifications, favorites and recent records. Filter before returning data or aggregates. Cache reuse must preserve current authorization and isolate user-specific information. UI visibility never grants access. RISK-005 remains open.

## Scope semantics

| Scope | Proposed meaning |
|---|---|
| None | No applicable grant for the action. |
| Own | Records linked by a defined ownership relationship to the actor. |
| Assigned | Records linked by an explicit assignment to the actor. |
| Team | Records associated with an eligible team covered by the action grant. |
| Organization | Eligible records in the single organization, subject to business guards. |

Own and Assigned are independent relationships. None is absence of a grant. Apply only meaningful scopes for each resource and action. Self-service and organization settings use identity or administrative authority as appropriate; record scope is inapplicable where no meaningful record relationship exists. Aggregates must use authorized underlying records.

## Combining grants

For a given resource and action, union only the eligible record sets of grants for that pair. If one role grants organization-wide view and another grants team update, updates remain team-limited. A second team contributes only when an applicable grant covers it. No grant means no access. No explicit deny precedence applies. See approved OQ-002, OQ-003, OQ-006 and OQ-007.

## Delegation and recovery

Role management does not automatically authorize every grant. Compare proposed permissions and scopes with the actor's explicit delegation boundary. Prevent self-escalation, protected-role changes and concurrent changes that remove the last effective recovery authority. Emergency recovery implementation remains a separate technical decision. See OQ-008 and OQ-009.

## Shared business rules

## BR-001 — Single organization

**Features** — F-14-03

**Sources** — PD-002, PD-003, PD-004; STD-019. **Actors** — Authorized users, administrators or system processes as applicable to the linked features.

**Rule** — The product MUST maintain one organization with multiple teams. Organization switching is outside scope.

**Related requirements** — FR-012

**Conditions** — Apply when the linked operation affects the described resource or access relationship. Reject violations without changing protected data.

**Rationale** — Preserve identity, access boundaries and accountable CRM records.

**Status** — Approved. Product Owner policy in Phase 02.3 instructions.

## BR-002 — Server authorization

**Features** — F-01-01, F-01-05, F-01-08, F-01-09, F-14-01, F-14-02, F-14-09, F-16-01, F-16-02, F-16-07

**Sources** — PD-002, PD-003, PD-004; STD-019. **Actors** — Authorized users, administrators or system processes as applicable to the linked features.

**Rule** — Protected operations MUST use current server-side permission and record-scope decisions. UI visibility cannot grant access.

**Related requirements** — FR-001, FR-005, FR-008, FR-009, FR-010, FR-011, FR-018, FR-032, FR-033, FR-038

**Conditions** — Apply when the linked operation affects the described resource or access relationship. Reject violations without changing protected data.

**Rationale** — Preserve identity, access boundaries and accountable CRM records.

**Status** — Approved. Product Owner policy in Phase 02.3 instructions.

## BR-003 — Action-scoped grants

**Features** — F-15-05, F-15-06, F-15-07, F-15-09, F-16-07, F-16-08

**Sources** — PD-002, PD-003, PD-004; STD-019. **Actors** — Authorized users, administrators or system processes as applicable to the linked features.

**Rule** — Each grant MUST retain its resource, action and scope. A view grant MUST NOT broaden update access.

**Related requirements** — FR-025, FR-026, FR-027, FR-029, FR-038, FR-039

**Conditions** — Apply when the linked operation affects the described resource or access relationship. Reject violations without changing protected data.

**Rationale** — Preserve identity, access boundaries and accountable CRM records.

**Status** — Approved. Product Owner policy in Phase 02.3 instructions.

## BR-004 — Delegation boundary

**Features** — F-14-07, F-14-08, F-15-02, F-15-03, F-15-04, F-15-08

**Sources** — PD-002, PD-003, PD-004; STD-019. **Actors** — Authorized users, administrators or system processes as applicable to the linked features.

**Rule** — Role, permission, scope and membership changes MUST remain within explicit delegation authority. Self-escalation and bulk or import bypasses MUST be rejected.

**Related requirements** — FR-016, FR-017, FR-022, FR-023, FR-024, FR-028

**Conditions** — Apply when the linked operation affects the described resource or access relationship. Reject violations without changing protected data.

**Rationale** — Preserve identity, access boundaries and accountable CRM records.

**Status** — Approved. Product Owner policy in Phase 02.3 instructions.

## BR-005 — Recovery authority

**Features** — F-14-03, F-14-06, F-14-07, F-15-01, F-15-04, F-15-08, F-15-10

**Sources** — PD-002, PD-003, PD-004; STD-019. **Actors** — Authorized users, administrators or system processes as applicable to the linked features.

**Rule** — An operation MUST NOT remove the last active account with effective administrative recovery authority. Evaluate concurrent changes and effective grants rather than role names.

**Related requirements** — FR-012, FR-015, FR-016, FR-021, FR-024, FR-028, FR-030

**Conditions** — Apply when the linked operation affects the described resource or access relationship. Reject violations without changing protected data.

**Rationale** — Preserve identity, access boundaries and accountable CRM records.

**Status** — Approved. Product Owner policy in Phase 02.3 instructions.

## BR-018 — Scope applicability

**Features** — F-14-01, F-14-02, F-15-07, F-15-09, F-16-01, F-16-02, F-16-07, F-16-08

**Sources** — PD-002, PD-003, PD-004; STD-019. **Actors** — Authorized users, administrators or system processes as applicable to the linked features.

**Rule** — None means no grant. Own requires ownership, Assigned requires assignment, Team requires a team authorized for the action, and Organization covers eligible records in the single organization. Apply only meaningful scopes.

**Related requirements** — FR-010, FR-011, FR-027, FR-029, FR-032, FR-033, FR-038, FR-039

**Conditions** — Apply when the linked operation affects the described resource or access relationship. Reject violations without changing protected data.

**Rationale** — Preserve identity, access boundaries and accountable CRM records.

**Status** — Approved. Product Owner policy in Phase 02.3 instructions.

## BR-019 — Grant combination

**Features** — F-14-07, F-14-08, F-15-02, F-15-03, F-15-04, F-15-05, F-15-06, F-15-07, F-15-08, F-15-09, F-16-05, F-16-08

**Sources** — PD-002, PD-003, PD-004; STD-019. **Actors** — Authorized users, administrators or system processes as applicable to the linked features.

**Rule** — Positive grants MUST combine by union of eligible records for the same resource and action. No grant means deny. Cross-action scope promotion and explicit deny precedence MUST NOT apply.

**Related requirements** — FR-016, FR-017, FR-022, FR-023, FR-024, FR-025, FR-026, FR-027, FR-028, FR-029, FR-036, FR-039

**Conditions** — Apply when the linked operation affects the described resource or access relationship. Reject violations without changing protected data.

**Rationale** — Preserve identity, access boundaries and accountable CRM records.

**Status** — Approved. Product Owner policy in Phase 02.3 instructions.

## BR-020 — Sensitive audit

**Features** — F-01-02, F-01-04, F-01-05, F-01-08, F-14-06, F-14-07, F-14-08, F-14-09, F-14-10, F-15-08, F-15-11, F-16-05, F-16-06

**Sources** — PD-002, PD-003, PD-004; STD-019. **Actors** — Authorized users, administrators or system processes as applicable to the linked features.

**Rule** — Sensitive access changes MUST record actor, resource, action, outcome and timestamp with redacted values. Passwords and tokens MUST NOT be recorded.

**Related requirements** — FR-002, FR-004, FR-005, FR-008, FR-015, FR-016, FR-017, FR-018, FR-019, FR-028, FR-031, FR-036, FR-037

**Conditions** — Apply when the linked operation affects the described resource or access relationship. Reject violations without changing protected data.

**Rationale** — Preserve identity, access boundaries and accountable CRM records.

**Status** — Proposed.

## BR-021 — Revocation

**Features** — F-01-01, F-01-03, F-01-07, F-01-09

**Sources** — PD-002, PD-003, PD-004; STD-019. **Actors** — Authorized users, administrators or system processes as applicable to the linked features.

**Rule** — Current effective grants and eligibility MUST govern every subsequent server authorization decision. Permission changes MUST NOT wait for a new login. Cached access must respect revocation and isolation.

**Related requirements** — FR-001, FR-003, FR-007, FR-009

**Conditions** — Apply when the linked operation affects the described resource or access relationship. Reject violations without changing protected data.

**Rationale** — Preserve identity, access boundaries and accountable CRM records.

**Status** — Approved. Product Owner policy in Phase 02.3 instructions.

## BR-022 — Public feedback

**Features** — F-01-01, F-01-09

**Sources** — PD-002, PD-003, PD-004; STD-019. **Actors** — Authorized users, administrators or system processes as applicable to the linked features.

**Rule** — Public authentication and recovery feedback MUST be non-enumerating. Sensitive errors MUST omit internal details.

**Related requirements** — FR-001, FR-009

**Conditions** — Apply when the linked operation affects the described resource or access relationship. Reject violations without changing protected data.

**Rationale** — Preserve identity, access boundaries and accountable CRM records.

**Status** — Proposed.

## BR-023 — Feedback integrity

**Features** —

**Sources** — PD-002, PD-003, PD-004; STD-019. **Actors** — Authorized users, administrators or system processes as applicable to the linked features.

**Rule** — Feedback MUST distinguish confirmed success, confirmed failure and uncertain outcomes. Reconcile uncertain outcomes where possible and check before safe retry to prevent duplicates. Critical guidance MUST persist.

**Related requirements** —

**Conditions** — Apply when the linked operation affects the described resource or access relationship. Reject violations without changing protected data.

**Rationale** — Preserve identity, access boundaries and accountable CRM records.

**Status** — Approved. Product Owner policy in Phase 02.3 instructions.

## BR-024 — Concurrent changes

**Features** — F-14-05, F-14-06, F-15-04, F-15-08, F-16-03, F-16-04, F-16-05

**Sources** — PD-002, PD-003, PD-004; STD-019. **Actors** — Authorized users, administrators or system processes as applicable to the linked features.

**Rule** — A sensitive change MUST preserve recovery and membership invariants under concurrent requests. Retries MUST NOT duplicate completed actions.

**Related requirements** — FR-014, FR-015, FR-024, FR-028, FR-034, FR-035, FR-036

**Conditions** — Apply when the linked operation affects the described resource or access relationship. Reject violations without changing protected data.

**Rationale** — Preserve identity, access boundaries and accountable CRM records.

**Status** — Proposed.

## Non-functional requirements

### NFR-001 — Security

**Scope** — F-01-01, F-01-02, F-01-03, F-01-04, F-01-05, F-01-06, F-01-07, F-01-08, F-01-09, F-14-01, F-14-02, F-14-03, F-14-04, F-14-05, F-14-06, F-14-07, F-14-08, F-14-09, F-14-10, F-14-11, F-15-01, F-15-02, F-15-03, F-15-04, F-15-05, F-15-06, F-15-07, F-15-08, F-15-09, F-15-10, F-15-11, F-16-01, F-16-02, F-16-03, F-16-04, F-16-05, F-16-06, F-16-07, F-16-08

**Source** — STD-019

**Actors** — Users and system processes handling protected access.

**Requirement** — Protected operations MUST reject requests without current permission and eligible record scope.

**Verification method** — Review negative authorization scenarios across direct and indirect access. No execution is claimed.

**Threshold** — Qualitative criteria; no numeric threshold approved.

**Acceptance** — AC-079. **Policy decision** — OQ-018.

**Status** — Proposed.

### AC-079 — Security review

**Related** — NFR-001

**Given** — A representative security scenario.

**When** — The scenario is reviewed against NFR-001.

**Then** — Evidence demonstrates the stated obligation or records a gap requiring review.

**Verification** — Future review and testing; not executed. **Status** — Proposed.

### NFR-002 — Privacy

**Scope** — F-01-01, F-01-02, F-01-03, F-01-04, F-01-05, F-01-06, F-01-07, F-01-08, F-01-09, F-14-01, F-14-02, F-14-03, F-14-04, F-14-05, F-14-06, F-14-07, F-14-08, F-14-09, F-14-10, F-14-11, F-15-01, F-15-02, F-15-03, F-15-04, F-15-05, F-15-06, F-15-07, F-15-08, F-15-09, F-15-10, F-15-11, F-16-01, F-16-02, F-16-03, F-16-04, F-16-05, F-16-06, F-16-07, F-16-08

**Source** — STD-019

**Actors** — Users and system processes handling protected access.

**Requirement** — Authentication secrets MUST be excluded from logs, audit records, analytics and unauthorized feedback.

**Verification method** — Inspect proposed event and feedback fields for secret exposure. No execution is claimed.

**Threshold** — Qualitative criteria; no numeric threshold approved.

**Acceptance** — AC-080. **Policy decision** — OQ-014.

**Status** — Proposed.

### AC-080 — Privacy review

**Related** — NFR-002

**Given** — A representative privacy scenario.

**When** — The scenario is reviewed against NFR-002.

**Then** — Evidence demonstrates the stated obligation or records a gap requiring review.

**Verification** — Future review and testing; not executed. **Status** — Proposed.

### NFR-003 — Localization

**Scope** — F-01-01, F-01-02, F-01-03, F-01-04, F-01-05, F-01-06, F-01-07, F-01-08, F-01-09, F-14-01, F-14-02, F-14-03, F-14-04, F-14-05, F-14-06, F-14-07, F-14-08, F-14-09, F-14-10, F-14-11, F-15-01, F-15-02, F-15-03, F-15-04, F-15-05, F-15-06, F-15-07, F-15-08, F-15-09, F-15-10, F-15-11, F-16-01, F-16-02, F-16-03, F-16-04, F-16-05, F-16-06, F-16-07, F-16-08

**Source** — STD-001

**Actors** — Users and system processes handling protected access.

**Requirement** — User-facing access feedback MUST support English and Persian, including RTL/LTR and mixed text. Canonical identifiers and email addresses MUST remain unchanged.

**Verification method** — Review bilingual scenarios with names, emails, dates and permission keys. No execution is claimed.

**Threshold** — Qualitative criteria; no numeric threshold approved.

**Acceptance** — AC-081. **Policy decision** — OQ-020.

**Status** — Proposed.

### AC-081 — Localization review

**Related** — NFR-003

**Given** — A representative localization scenario.

**When** — The scenario is reviewed against NFR-003.

**Then** — Evidence demonstrates the stated obligation or records a gap requiring review.

**Verification** — Future review and testing; not executed. **Status** — Proposed.

### NFR-004 — Accessibility

**Scope** — F-01-01, F-01-02, F-01-03, F-01-04, F-01-05, F-01-06, F-01-07, F-01-08, F-01-09, F-14-01, F-14-02, F-14-03, F-14-04, F-14-05, F-14-06, F-14-07, F-14-08, F-14-09, F-14-10, F-14-11, F-15-01, F-15-02, F-15-03, F-15-04, F-15-05, F-15-06, F-15-07, F-15-08, F-15-09, F-15-10, F-15-11, F-16-01, F-16-02, F-16-03, F-16-04, F-16-05, F-16-06, F-16-07, F-16-08

**Source** — STD-010

**Actors** — Users and system processes handling protected access.

**Requirement** — Authentication and administration MUST support keyboard operation, visible focus, accessible labels and announced errors without relying on color.

**Verification method** — Review keyboard and screen reader scenarios against the WCAG 2.2 AA target. No execution is claimed.

**Threshold** — Qualitative criteria; no numeric threshold approved.

**Acceptance** — AC-082. **Policy decision** — OQ-020.

**Status** — Proposed.

### AC-082 — Accessibility review

**Related** — NFR-004

**Given** — A representative accessibility scenario.

**When** — The scenario is reviewed against NFR-004.

**Then** — Evidence demonstrates the stated obligation or records a gap requiring review.

**Verification** — Future review and testing; not executed. **Status** — Proposed.

### NFR-005 — Reliability

**Scope** — F-01-01, F-01-02, F-01-03, F-01-04, F-01-05, F-01-06, F-01-07, F-01-08, F-01-09, F-14-01, F-14-02, F-14-03, F-14-04, F-14-05, F-14-06, F-14-07, F-14-08, F-14-09, F-14-10, F-14-11, F-15-01, F-15-02, F-15-03, F-15-04, F-15-05, F-15-06, F-15-07, F-15-08, F-15-09, F-15-10, F-15-11, F-16-01, F-16-02, F-16-03, F-16-04, F-16-05, F-16-06, F-16-07, F-16-08

**Source** — STD-012

**Actors** — Users and system processes handling protected access.

**Requirement** — Concurrent or repeated sensitive operations MUST preserve recovery authority and avoid duplicate completed changes.

**Verification method** — Review simultaneous assignment, invitation and deactivation scenarios. No execution is claimed.

**Threshold** — Qualitative criteria; no numeric threshold approved.

**Acceptance** — AC-083. **Policy decision** — OQ-009.

**Status** — Proposed.

### AC-083 — Reliability review

**Related** — NFR-005

**Given** — A representative reliability scenario.

**When** — The scenario is reviewed against NFR-005.

**Then** — Evidence demonstrates the stated obligation or records a gap requiring review.

**Verification** — Future review and testing; not executed. **Status** — Proposed.

### NFR-006 — Performance

**Scope** — F-01-01, F-01-02, F-01-03, F-01-04, F-01-05, F-01-06, F-01-07, F-01-08, F-01-09, F-14-01, F-14-02, F-14-03, F-14-04, F-14-05, F-14-06, F-14-07, F-14-08, F-14-09, F-14-10, F-14-11, F-15-01, F-15-02, F-15-03, F-15-04, F-15-05, F-15-06, F-15-07, F-15-08, F-15-09, F-15-10, F-15-11, F-16-01, F-16-02, F-16-03, F-16-04, F-16-05, F-16-06, F-16-07, F-16-08

**Source** — STD-013

**Actors** — Users and system processes handling protected access.

**Requirement** — User and team listings SHOULD support scoped pagination for large datasets. The quantitative response target remains pending.

**Verification method** — Measure scoped list behavior with representative datasets after targets are approved. No execution is claimed.

**Threshold** — Pending product and engineering review.

**Acceptance** — AC-084. **Policy decision** — OQ-020.

**Status** — Proposed.

### AC-084 — Performance review

**Related** — NFR-006

**Given** — A representative performance scenario.

**When** — The scenario is reviewed against NFR-006.

**Then** — Evidence demonstrates the stated obligation or records a gap requiring review.

**Verification** — Future review and testing; not executed. **Status** — Proposed.

## Shared feedback obligations

### FR-040 — Consistent feedback outcomes

**Features** — The 39 Phase 02.2 features in the [feedback matrix](feedback-coverage-matrix.md). **Sources** — STD-001, STD-008, STD-010, STD-019.

**Actors** — Users and system processes reporting an operation outcome.

**Condition** — An operation is pending, completed, rejected, partially successful or uncertain.

**Requirement** — The system MUST present a consistent typed outcome with safe, localized information and an appropriate channel. It MUST suppress duplicate messages and preserve actionable errors inline. An uncertain outcome requires status confirmation before retry.

**Related** — BR-022, BR-023, NFR-003, NFR-004, AC-085. **Status** — Proposed.

### FR-041 — Design System consistency

**Features** — The 39 Phase 02.2 features. **Sources** — PD-013, PD-014, STD-002, STD-003, STD-007, STD-010.

**Actors** — Users receiving feedback.

**Condition** — A feedback surface is presented.

**Requirement** — Toasts, alerts, banners, confirmations, validation, loading, progress, empty and error states MUST follow STD-021 and the shared CRM Design System. Presentation must support themes, responsive layouts, RTL/LTR, contrast and reduced motion. Do not finalize visual tokens, positions, animation timing or a library here.

**Related** — NFR-003, NFR-004, AC-086. **Status** — Proposed.

### AC-085 — Confirmed feedback

**Given** — A pending operation with an uncertain outcome. **When** — The connection fails before confirmation. **Then** — No success is announced, and the user can check status before retrying.

**Related** — FR-040. **Status** — Approved policy under PD-022 and STD-021. Future testing not executed.

### AC-086 — Accessible consistent feedback

**Given** — A feedback surface in either locale and theme. **When** — It appears with reduced motion enabled. **Then** — Its meaning remains available through accessible text and the shared design conventions without unnecessary motion.

**Related** — FR-041. **Status** — Proposed. Future testing not executed.

## Audit and notification dependencies

BR-020 governs attribution and redaction. Record the acting identity or system process, affected resource, operation, relevant redacted changes, outcome and timezone-aware timestamp. Retain attribution when accounts or teams become inactive. Never record passwords, invitation or reset credentials, session secrets or secret-bearing links.

| Event family | Audit expectation | Candidate notification recipients |
| --- | --- | --- |
| Sign-in, sign-out, lockout and recovery | Record security outcomes with safe attribution where known | Eligible account owner for material security changes |
| Invitation and account lifecycle | Record creation, resend, revocation, activation and status changes | Intended recipient and authorized administrators as applicable |
| Sessions and password changes | Record revocation and security changes without credential values | Eligible account owner |
| Roles and scopes | Record creation, edits, assignment, removal and redacted grant changes | Affected user and authorized security administrators where warranted |
| Teams and memberships | Record manager, membership, transfer, archive and restore changes | Eligible managers and affected users within current scope |

Notification eligibility and delivery remain subject to Phase 02.8. Recheck recipient access before exposing details. Transient feedback follows FR-040 and FR-041.

## Phase 02.2 specification review

The Product Owner approved policy decisions OQ-001 through OQ-020. Detailed requirement approval is tracked separately. Specified means the behavior and acceptance outcomes are sufficiently defined for the feature. Other rows retain material gaps. Individual permission assignments remain proposed.

| Feature | Coverage | Evidence or remaining gap |
| --- | --- | --- |
| F-01-01 | Partially Specified | Session establishment and safe redirect details need security review. |
| F-01-02 | Partially Specified | Invitation policy is fixed, delivery and concurrent acceptance criteria need refinement. |
| F-01-03 | Specified | Single-use recovery and mandatory session revocation are specified. OQ-041 retains technical security design. |
| F-01-04 | Partially Specified | Password change session and reauthentication details remain open. |
| F-01-05 | Specified | Product outcome and guarded acceptance scenario are specified. Technical mechanisms retain their separate review status. |
| F-01-06 | Specified | Product outcome and guarded acceptance scenario are specified. Technical mechanisms retain their separate review status. |
| F-01-07 | Partially Specified | Attempt thresholds and recovery controls remain open. |
| F-01-08 | Specified | Current session and current grant guards are specified and observable. |
| F-01-09 | Specified | Authentication versus permission denial has explicit safe outcomes. |
| F-14-01 | Partially Specified | List filtering and pagination criteria need refinement. |
| F-14-02 | Partially Specified | Field visibility and related assignment presentation need refinement. |
| F-14-03 | Partially Specified | Account creation field and activation checks need refinement. |
| F-14-04 | Partially Specified | Delivery and duplicate invitation handling need refinement. |
| F-14-05 | Partially Specified | Editable field policy and confirmation boundaries need refinement. |
| F-14-06 | Partially Specified | Transition guards and concurrent recovery criteria need refinement. |
| F-14-07 | Partially Specified | Delegation is approved, assignment impact criteria need refinement. |
| F-14-08 | Partially Specified | Membership and primary selection criteria need refinement. |
| F-14-09 | Partially Specified | Activity visibility and event filtering need refinement. |
| F-14-10 | Partially Specified | All-device revocation and confirmation criteria need refinement. |
| F-14-11 | Partially Specified | Invitation resend and expiry criteria need refinement. |
| F-15-01 | Partially Specified | Role names are approved, inspection fields and protection criteria need refinement. |
| F-15-02 | Partially Specified | Custom role lifecycle and scope validation need refinement. |
| F-15-03 | Partially Specified | Creation and delegation impact criteria need refinement. |
| F-15-04 | Partially Specified | Editing assigned roles needs explicit impact scenarios. |
| F-15-05 | Partially Specified | Matrix display and scope presentation need refinement. |
| F-15-06 | Partially Specified | Permission grouping and visibility need refinement. |
| F-15-07 | Partially Specified | Resource-specific scope applicability needs refinement. |
| F-15-08 | Partially Specified | Assignment removal and concurrency criteria need refinement. |
| F-15-09 | Partially Specified | Effective grant explanations need multi-role scenarios. |
| F-15-10 | Specified | Protected role rejection and inspection criteria are specified. |
| F-15-11 | Partially Specified | Audit history visibility and redaction need refinement. |
| F-16-01 | Partially Specified | Team list filtering and count criteria need refinement. |
| F-16-02 | Partially Specified | Team detail visibility needs refinement. |
| F-16-03 | Partially Specified | Archive and restoration dependencies need refinement. |
| F-16-04 | Specified | Manager eligibility and explicit grant checks are specified. |
| F-16-05 | Partially Specified | Membership history and duplicate criteria need refinement. |
| F-16-06 | Partially Specified | Transfer source and destination criteria need refinement. |
| F-16-07 | Partially Specified | Performance metrics remain with analytics owners. |
| F-16-08 | Partially Specified | Team scope changes and multi-team criteria need refinement. |

Five features meet the specification gate. The other 34 require the refinements recorded above. No implementation or verification is implied.

## Final approved policy integration

PD-027 records the approved product boundaries. The following policies govern the related detailed proposals. Technical decisions and individual requirement approvals remain separate.

- [OQ-103](open-questions.md) — Essential security notifications cannot be disabled by ordinary user notification preferences.

- [OQ-106](open-questions.md) — Audit records must use an explicit allowlist of permitted fields.

- [OQ-107](open-questions.md) — Apply settings according to the following precedence:
