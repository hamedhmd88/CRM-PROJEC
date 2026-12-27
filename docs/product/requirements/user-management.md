# User management

**Status** — Approved Product Owner policies are integrated. Detailed requirements remain proposed where not directly approved. Approved scope remains in the [feature catalog](../feature-catalog.md). Shared authorization rules live in [organization and access](organization-and-access.md), and open decisions in [open questions](open-questions.md). Primary module MOD-14.

Each FR states the expected behavior under its conditions. Related BR and OQ records qualify the proposal. AC scenarios are proposed verification criteria and have not been executed.

## Account administration

Administrators may list, search, filter and sort only authorized user records. Pagination and counts must use the same scope. User details and activity expose only permitted fields and events. Changes to roles and teams require their respective grants and current delegation checks.

Pending Activation, Active, Suspended and Deactivated are candidate account states. Invitation, session and temporary attempt restrictions have independent lifecycles. ST-005 through ST-009 describe candidate transitions. Suspension and deactivation invalidate protected access. Reactivation requires current authority and does not revive revoked sessions.

Deactivation preserves historical ownership and attribution. Review active owned records for reassignment under the owning module's rules before removal from active work. Hard deletion of referenced users is restricted. Privacy-related anonymization requires a separate decision under OQ-010. Concurrent changes must preserve the last effective recovery authority.

## FR-010 — Users List

**Feature and module** — F-14-01, MOD-14

**Sources** — PD-002, PD-003, PD-004; STD-001, STD-010, STD-019

**Actor** — An authorized administrator

**Precondition** — A valid administrative session.

**Trigger** — The actor browses users.

**Requirement** — The system MUST list only users within the administrator's permitted scope.

**Access and dependencies** — Apply BR-002, BR-012, BR-018. Related approved decisions are recorded in OQ-001, OQ-008.

**Acceptance** — AC-019, AC-020

**Status** — Proposed.

### AC-019 — Users List permitted outcome

**Related record** — FR-010, F-14-01

**Given** — A valid administrative session and the actor has the required authority.

**When** — The actor browses users.

**Then** — The system does list only users within the administrator's permitted scope. No access beyond the applicable grant is provided.

**Verification** — Scenario review and future acceptance testing. Not executed.

**Status** — Proposed.

### AC-020 — Users List guarded outcome

**Related record** — FR-010, F-14-01

**Given** — A relevant eligibility or authorization guard fails.

**When** — The actor browses users.

**Then** — Unauthorized callers receive no user records.

**Verification** — Negative scenario review and future acceptance testing. Not executed.

**Status** — Proposed.

## FR-011 — User Details

**Feature and module** — F-14-02, MOD-14

**Sources** — PD-002, PD-003, PD-004; STD-001, STD-010, STD-019

**Actor** — An authorized administrator

**Precondition** — A permitted user reference.

**Trigger** — The actor opens user details.

**Requirement** — The system MUST show only permitted user attributes and assignments.

**Access and dependencies** — Apply BR-002, BR-012, BR-018. Related approved decisions are recorded in OQ-001, OQ-008.

**Acceptance** — AC-021, AC-022

**Status** — Proposed.

### AC-021 — User Details permitted outcome

**Related record** — FR-011, F-14-02

**Given** — A permitted user reference and the actor has the required authority.

**When** — The actor opens user details.

**Then** — The system does show only permitted user attributes and assignments. No access beyond the applicable grant is provided.

**Verification** — Scenario review and future acceptance testing. Not executed.

**Status** — Proposed.

### AC-022 — User Details guarded outcome

**Related record** — FR-011, F-14-02

**Given** — A relevant eligibility or authorization guard fails.

**When** — The actor opens user details.

**Then** — Unknown or inaccessible users do not expose details.

**Verification** — Negative scenario review and future acceptance testing. Not executed.

**Status** — Proposed.

## FR-012 — Create User

**Feature and module** — F-14-03, MOD-14

**Sources** — PD-002, PD-003, PD-004; STD-001, STD-010, STD-019

**Actor** — An authorized administrator

**Precondition** — Required account information is valid.

**Trigger** — The actor creates a user.

**Requirement** — The system MUST create an administrator-managed account in the Pending Activation without public registration.

**Access and dependencies** — Apply BR-001, BR-005, BR-006, BR-012. Related approved decisions are recorded in OQ-009, OQ-010, OQ-011.

**Acceptance** — AC-023, AC-024

**Status** — Proposed.

### AC-023 — Create User permitted outcome

**Related record** — FR-012, F-14-03

**Given** — Required account information is valid and the actor has the required authority.

**When** — The actor creates a user.

**Then** — The system does create an administrator-managed account in the Pending Activation without public registration. No access beyond the applicable grant is provided.

**Verification** — Scenario review and future acceptance testing. Not executed.

**Status** — Proposed.

### AC-024 — Create User guarded outcome

**Related record** — FR-012, F-14-03

**Given** — A relevant eligibility or authorization guard fails.

**When** — The actor creates a user.

**Then** — Duplicate identities or invalid assignments do not create accounts.

**Verification** — Negative scenario review and future acceptance testing. Not executed.

**Status** — Proposed.

## FR-013 — Invite User

**Feature and module** — F-14-04, MOD-14

**Sources** — PD-002, PD-003, PD-004; STD-001, STD-010, STD-019

**Actor** — An authorized administrator

**Precondition** — A recipient and permitted initial assignments.

**Trigger** — The actor issues an invitation.

**Requirement** — The system MUST create a pending invitation for the recipient within the inviter's delegation boundary.

**Access and dependencies** — Apply BR-006, BR-007, BR-008, BR-012. Related approved decisions are recorded in OQ-012, OQ-017.

**Acceptance** — AC-025, AC-026

**Status** — Proposed.

### AC-025 — Invite User permitted outcome

**Related record** — FR-013, F-14-04

**Given** — A recipient and permitted initial assignments and the actor has the required authority.

**When** — The actor issues an invitation.

**Then** — The system does create a pending invitation for the recipient within the inviter's delegation boundary. No access beyond the applicable grant is provided.

**Verification** — Scenario review and future acceptance testing. Not executed.

**Status** — Proposed.

### AC-026 — Invite User guarded outcome

**Related record** — FR-013, F-14-04

**Given** — A relevant eligibility or authorization guard fails.

**When** — The actor issues an invitation.

**Then** — Invalid assignments or duplicate pending invitations are rejected or handled through authorized resend that invalidates the prior credential.

**Verification** — Negative scenario review and future acceptance testing. Not executed.

**Status** — Proposed.

## FR-014 — Edit User

**Feature and module** — F-14-05, MOD-14

**Sources** — PD-002, PD-003, PD-004; STD-001, STD-010, STD-019

**Actor** — An authorized administrator

**Precondition** — A user is within management scope.

**Trigger** — The actor edits user information.

**Requirement** — The system MUST validate editable attributes and prevent changes to protected fields without the corresponding authority.

**Access and dependencies** — Apply BR-012, BR-024. Related approved decisions are recorded in OQ-019.

**Acceptance** — AC-027, AC-028

**Status** — Proposed.

### AC-027 — Edit User permitted outcome

**Related record** — FR-014, F-14-05

**Given** — A user is within management scope and the actor has the required authority.

**When** — The actor edits user information.

**Then** — The system does validate editable attributes and prevent changes to protected fields without the corresponding authority. No access beyond the applicable grant is provided.

**Verification** — Scenario review and future acceptance testing. Not executed.

**Status** — Proposed.

### AC-028 — Edit User guarded outcome

**Related record** — FR-014, F-14-05

**Given** — A relevant eligibility or authorization guard fails.

**When** — The actor edits user information.

**Then** — Rejected changes leave the record unchanged.

**Verification** — Negative scenario review and future acceptance testing. Not executed.

**Status** — Proposed.

## FR-015 — Activate / Deactivate

**Feature and module** — F-14-06, MOD-14

**Sources** — PD-002, PD-003, PD-004; STD-001, STD-010, STD-019

**Actor** — An authorized administrator

**Precondition** — The target account is eligible for a transition.

**Trigger** — The actor activates or deactivates an account.

**Requirement** — The system MUST enforce account transition guards and preserve administrative recovery access and historical attribution.

**Access and dependencies** — Apply BR-005, BR-010, BR-013, BR-020, BR-024. Related approved decisions are recorded in OQ-009, OQ-010, OQ-011, OQ-018.

**Acceptance** — AC-029, AC-030

**Status** — Proposed.

### AC-029 — Activate / Deactivate permitted outcome

**Related record** — FR-015, F-14-06

**Given** — The target account is eligible for a transition and the actor has the required authority.

**When** — The actor activates or deactivates an account.

**Then** — The system does enforce account transition guards and preserve administrative recovery access and historical attribution. No access beyond the applicable grant is provided.

**Verification** — Scenario review and future acceptance testing. Not executed.

**Status** — Proposed.

### AC-030 — Activate / Deactivate guarded outcome

**Related record** — FR-015, F-14-06

**Given** — A relevant eligibility or authorization guard fails.

**When** — The actor activates or deactivates an account.

**Then** — Unsafe transitions are rejected without changing access.

**Verification** — Negative scenario review and future acceptance testing. Not executed.

**Status** — Proposed.

## FR-016 — Assign Roles

**Feature and module** — F-14-07, MOD-14

**Sources** — PD-002, PD-003, PD-004; STD-001, STD-010, STD-019

**Actor** — An authorized administrator

**Precondition** — The target user and role are eligible.

**Trigger** — The actor assigns a role.

**Requirement** — The system MUST grant only roles within the actor's delegation boundary and recalculate effective access.

**Access and dependencies** — Apply BR-004, BR-005, BR-019, BR-020. Related approved decisions are recorded in OQ-002, OQ-008, OQ-009, OQ-018.

**Acceptance** — AC-031, AC-032

**Status** — Proposed.

### AC-031 — Assign Roles permitted outcome

**Related record** — FR-016, F-14-07

**Given** — The target user and role are eligible and the actor has the required authority.

**When** — The actor assigns a role.

**Then** — The system does grant only roles within the actor's delegation boundary and recalculate effective access. No access beyond the applicable grant is provided.

**Verification** — Scenario review and future acceptance testing. Not executed.

**Status** — Proposed.

### AC-032 — Assign Roles guarded outcome

**Related record** — FR-016, F-14-07

**Given** — A relevant eligibility or authorization guard fails.

**When** — The actor assigns a role.

**Then** — Unauthorized or self-escalating grants are rejected.

**Verification** — Negative scenario review and future acceptance testing. Not executed.

**Status** — Proposed.

## FR-017 — Assign Teams

**Feature and module** — F-14-08, MOD-14

**Sources** — PD-002, PD-003, PD-004; STD-001, STD-010, STD-019

**Actor** — An authorized administrator

**Precondition** — The target user and team are eligible.

**Trigger** — The actor assigns a team.

**Requirement** — The system MUST validate team membership authority and avoid duplicate memberships.

**Access and dependencies** — Apply BR-004, BR-014, BR-019, BR-020. Related approved decisions are recorded in OQ-003, OQ-004, OQ-005, OQ-018.

**Acceptance** — AC-033, AC-034

**Status** — Proposed.

### AC-033 — Assign Teams permitted outcome

**Related record** — FR-017, F-14-08

**Given** — The target user and team are eligible and the actor has the required authority.

**When** — The actor assigns a team.

**Then** — The system does validate team membership authority and avoid duplicate memberships. No access beyond the applicable grant is provided.

**Verification** — Scenario review and future acceptance testing. Not executed.

**Status** — Proposed.

### AC-034 — Assign Teams guarded outcome

**Related record** — FR-017, F-14-08

**Given** — A relevant eligibility or authorization guard fails.

**When** — The actor assigns a team.

**Then** — Invalid or archived team assignments are rejected.

**Verification** — Negative scenario review and future acceptance testing. Not executed.

**Status** — Proposed.

## FR-018 — User Activity

**Feature and module** — F-14-09, MOD-14

**Sources** — PD-002, PD-003, PD-004; STD-001, STD-010, STD-019

**Actor** — An authorized administrator

**Precondition** — The actor may inspect user activity.

**Trigger** — The actor reviews user activity.

**Requirement** — The system MUST expose only permitted activity attributable to the selected user with sensitive values redacted.

**Access and dependencies** — Apply BR-002, BR-020. Related approved decisions are recorded in OQ-010.

**Acceptance** — AC-035, AC-036

**Status** — Proposed.

### AC-035 — User Activity permitted outcome

**Related record** — FR-018, F-14-09

**Given** — The actor may inspect user activity and the actor has the required authority.

**When** — The actor reviews user activity.

**Then** — The system does expose only permitted activity attributable to the selected user with sensitive values redacted. No access beyond the applicable grant is provided.

**Verification** — Scenario review and future acceptance testing. Not executed.

**Status** — Proposed.

### AC-036 — User Activity guarded outcome

**Related record** — FR-018, F-14-09

**Given** — A relevant eligibility or authorization guard fails.

**When** — The actor reviews user activity.

**Then** — Inaccessible activity is withheld.

**Verification** — Negative scenario review and future acceptance testing. Not executed.

**Status** — Proposed.

## FR-019 — Session Revocation

**Feature and module** — F-14-10, MOD-14

**Sources** — PD-002, PD-003, PD-004; STD-001, STD-010, STD-019

**Actor** — An authorized administrator

**Precondition** — The actor can revoke target sessions.

**Trigger** — The actor revokes sessions.

**Requirement** — The system MUST invalidate the selected user's permitted sessions and prevent their further use.

**Access and dependencies** — Apply BR-010, BR-012, BR-020. Related approved decisions are recorded in OQ-015, OQ-018.

**Acceptance** — AC-037, AC-038

**Status** — Proposed.

### AC-037 — Session Revocation permitted outcome

**Related record** — FR-019, F-14-10

**Given** — The actor can revoke target sessions and the actor has the required authority.

**When** — The actor revokes sessions.

**Then** — The system does invalidate the selected user's permitted sessions and prevent their further use. No access beyond the applicable grant is provided.

**Verification** — Scenario review and future acceptance testing. Not executed.

**Status** — Proposed.

### AC-038 — Session Revocation guarded outcome

**Related record** — FR-019, F-14-10

**Given** — A relevant eligibility or authorization guard fails.

**When** — The actor revokes sessions.

**Then** — Unauthorized requests leave sessions unchanged.

**Verification** — Negative scenario review and future acceptance testing. Not executed.

**Status** — Proposed.

## FR-020 — Invitation Management

**Feature and module** — F-14-11, MOD-14

**Sources** — PD-002, PD-003, PD-004; STD-001, STD-010, STD-019

**Actor** — An authorized administrator

**Precondition** — A manageable invitation exists.

**Trigger** — The actor reviews, resends or revokes an invitation.

**Requirement** — The system MUST apply the invitation lifecycle and invalidate superseded credentials according to the approved resend policy.

**Access and dependencies** — Apply BR-007, BR-008, BR-012. Related approved decisions are recorded in OQ-012, OQ-017.

**Acceptance** — AC-039, AC-040

**Status** — Proposed.

### AC-039 — Invitation Management permitted outcome

**Related record** — FR-020, F-14-11

**Given** — A manageable invitation exists and the actor has the required authority.

**When** — The actor reviews, resends or revokes an invitation.

**Then** — The system does apply the invitation lifecycle and invalidate superseded credentials according to the approved resend policy. No access beyond the applicable grant is provided.

**Verification** — Scenario review and future acceptance testing. Not executed.

**Status** — Proposed.

### AC-040 — Invitation Management guarded outcome

**Related record** — FR-020, F-14-11

**Given** — A relevant eligibility or authorization guard fails.

**When** — The actor reviews, resends or revokes an invitation.

**Then** — Used or revoked credentials cannot be reactivated by replay.

**Verification** — Negative scenario review and future acceptance testing. Not executed.

**Status** — Proposed.

## BR-012 — Administrative access

**Features** — F-14-01, F-14-02, F-14-03, F-14-04, F-14-05, F-14-10, F-14-11, F-16-03

**Sources** — PD-002, PD-003, PD-004; STD-019. **Actors** — Authorized users, administrators or system processes as applicable to the linked features.

**Rule** — Administrative actions MUST require explicit grants and MUST NOT permit unauthorized changes to protected accounts or roles. High-impact changes MUST require confirmation without replacing authorization.

**Related requirements** — FR-010, FR-011, FR-012, FR-013, FR-014, FR-019, FR-020, FR-034

**Conditions** — Apply when the linked operation affects the described resource or access relationship. Reject violations without changing protected data.

**Rationale** — Preserve identity, access boundaries and accountable CRM records.

**Status** — Approved. Product Owner policy in Phase 02.3 instructions.

## BR-013 — Historical attribution

**Features** — F-14-06, F-16-06

**Sources** — PD-002, PD-003, PD-004; STD-019. **Actors** — Authorized users, administrators or system processes as applicable to the linked features.

**Rule** — Deactivation MUST preserve historical ownership and audit attribution. Hard deletion and anonymization require separate explicit rules and authorization. Historical business records MUST NOT be silently cascaded.

**Related requirements** — FR-015, FR-037

**Conditions** — Apply when the linked operation affects the described resource or access relationship. Reject violations without changing protected data.

**Rationale** — Preserve identity, access boundaries and accountable CRM records.

**Status** — Approved. Product Owner policy in Phase 02.3 instructions.

## US-004 — manage account eligibility

**Story** — As an administrator, I want to manage account eligibility, so that I can maintain safe access.

**Related** — F-14-06, FR-015, AC-029. **Source** — PD-003, STD-019. **Status** — Proposed.

## UC-004 — manage account eligibility

**Primary actor** — An administrator. **Secondary actor** — System.

**Precondition** — An authorized administrator and eligible target.

**Trigger** — The actor requests to manage account eligibility.

**Main flow** — Review account; request transition; validate safeguards; confirm outcome.

**Alternative or exception** — Refuse a change that removes recovery authority. Preserve protected data and provide safe recovery guidance.

**Postcondition** — The authorized outcome is confirmed or no unauthorized change occurs.

**Related** — F-14-06, FR-015, AC-029. Apply the linked business rules in FR-015. **Status** — Proposed.

## US-005 — assign roles within my authority

**Story** — As an authorized administrator, I want to assign roles within my authority, so that I can give colleagues appropriate access.

**Related** — F-14-07, FR-016, AC-031. **Source** — PD-003, STD-019. **Status** — Proposed.

## UC-005 — assign roles within my authority

**Primary actor** — An authorized administrator. **Secondary actor** — System.

**Precondition** — An eligible target and delegable role.

**Trigger** — The actor requests to assign roles within my authority.

**Main flow** — Inspect grants; validate delegation; apply assignment; review effective access.

**Alternative or exception** — Reject an excessive grant. Preserve protected data and provide safe recovery guidance.

**Postcondition** — The authorized outcome is confirmed or no unauthorized change occurs.

**Related** — F-14-07, FR-016, AC-031. Apply the linked business rules in FR-016. **Status** — Proposed.

## ST-003 — Invitation · Revoke

**Feature / requirement** — F-14-11, FR-020. **Sources** — PD-003, STD-019.

**Current state** — Pending. **Trigger** — Revoke. **Target state** — Revoked.

**Authorized actor** — Authorized inviter. **Permission** — Current actor authority for this resource and action, or valid self-service credential where applicable.

**Preconditions and guards** — Current invitation management authority. Recheck current eligibility at the point of change.

**Side effects** — Invalidate acceptance and audit revocation. **Invalid transition** — Refuse without changing protected state; provide safe recovery guidance.

**Concurrency** — Competing changes must preserve the guard and consume single-use credentials at most once. **Audit** — Attribute sensitive changes and redact secrets. **Notification** — Notify only eligible recipients where a persistent event is required; delivery rules await Phase 02.8. **Feedback** — Confirm only the observed outcome.

**Acceptance** — AC-039, AC-040. **Status** — Proposed.

## ST-004 — Invitation · Resend

**Feature / requirement** — F-14-11, FR-020. **Sources** — PD-003, STD-019.

**Current state** — Pending. **Trigger** — Resend. **Target state** — Pending.

**Authorized actor** — Authorized inviter. **Permission** — Current actor authority for this resource and action, or valid self-service credential where applicable.

**Preconditions and guards** — An authorized resend replaces the previous credential. Recheck current eligibility at the point of change.

**Side effects** — Invalidate the previous credential and issue a new single-use credential under the 72-hour policy. **Invalid transition** — Refuse without changing protected state; provide safe recovery guidance.

**Concurrency** — Competing changes must preserve the guard and consume single-use credentials at most once. **Audit** — Attribute sensitive changes and redact secrets. **Notification** — Notify only eligible recipients where a persistent event is required; delivery rules await Phase 02.8. **Feedback** — Confirm only the observed outcome.

**Acceptance** — AC-039, AC-040. **Status** — Proposed.

## ST-005 — Account · Complete activation

**Feature / requirement** — F-14-03, FR-012. **Sources** — PD-003, STD-019.

**Current state** — Pending Activation. **Trigger** — Complete activation. **Target state** — Active.

**Authorized actor** — Invited recipient or authorized administrator. **Permission** — Current actor authority for this resource and action, or valid self-service credential where applicable.

**Preconditions and guards** — Valid activation evidence and eligible assignments. Recheck current eligibility at the point of change.

**Side effects** — Preserve attribution and audit activation. **Invalid transition** — Refuse without changing protected state; provide safe recovery guidance.

**Concurrency** — Competing changes must preserve the guard and consume single-use credentials at most once. **Audit** — Attribute sensitive changes and redact secrets. **Notification** — Notify only eligible recipients where a persistent event is required; delivery rules await Phase 02.8. **Feedback** — Confirm only the observed outcome.

**Acceptance** — AC-023, AC-024. **Status** — Proposed.

## ST-006 — Account · Suspend

**Feature / requirement** — F-14-06, FR-015. **Sources** — PD-003, STD-019.

**Current state** — Active. **Trigger** — Suspend. **Target state** — Suspended.

**Authorized actor** — Authorized administrator. **Permission** — Current actor authority for this resource and action, or valid self-service credential where applicable.

**Preconditions and guards** — Recovery authority remains available. Recheck current eligibility at the point of change.

**Side effects** — Invalidate sessions and retain ownership history. **Invalid transition** — Refuse without changing protected state; provide safe recovery guidance.

**Concurrency** — Competing changes must preserve the guard and consume single-use credentials at most once. **Audit** — Attribute sensitive changes and redact secrets. **Notification** — Notify only eligible recipients where a persistent event is required; delivery rules await Phase 02.8. **Feedback** — Confirm only the observed outcome.

**Acceptance** — AC-029, AC-030. **Status** — Proposed.

## ST-007 — Account · Deactivate

**Feature / requirement** — F-14-06, FR-015. **Sources** — PD-003, STD-019.

**Current state** — Active. **Trigger** — Deactivate. **Target state** — Deactivated.

**Authorized actor** — Authorized administrator. **Permission** — Current actor authority for this resource and action, or valid self-service credential where applicable.

**Preconditions and guards** — Recovery authority remains available. Recheck current eligibility at the point of change.

**Side effects** — Invalidate sessions and preserve historical attribution. **Invalid transition** — Refuse without changing protected state; provide safe recovery guidance.

**Concurrency** — Competing changes must preserve the guard and consume single-use credentials at most once. **Audit** — Attribute sensitive changes and redact secrets. **Notification** — Notify only eligible recipients where a persistent event is required; delivery rules await Phase 02.8. **Feedback** — Confirm only the observed outcome.

**Acceptance** — AC-029, AC-030. **Status** — Proposed.

## ST-008 — Account · Reactivate

**Feature / requirement** — F-14-06, FR-015. **Sources** — PD-003, STD-019.

**Current state** — Suspended. **Trigger** — Reactivate. **Target state** — Active.

**Authorized actor** — Authorized administrator. **Permission** — Current actor authority for this resource and action, or valid self-service credential where applicable.

**Preconditions and guards** — Current eligibility and recovery safeguards pass. Recheck current eligibility at the point of change.

**Side effects** — Require a new session; audit reactivation. **Invalid transition** — Refuse without changing protected state; provide safe recovery guidance.

**Concurrency** — Competing changes must preserve the guard and consume single-use credentials at most once. **Audit** — Attribute sensitive changes and redact secrets. **Notification** — Notify only eligible recipients where a persistent event is required; delivery rules await Phase 02.8. **Feedback** — Confirm only the observed outcome.

**Acceptance** — AC-029, AC-030. **Status** — Proposed.

## ST-009 — Account · Reactivate

**Feature / requirement** — F-14-06, FR-015. **Sources** — PD-003, STD-019.

**Current state** — Deactivated. **Trigger** — Reactivate. **Target state** — Active.

**Authorized actor** — Authorized administrator. **Permission** — Current actor authority for this resource and action, or valid self-service credential where applicable.

**Preconditions and guards** — Reactivation policy and assignments permit it. Recheck current eligibility at the point of change.

**Side effects** — Preserve history and require fresh authentication. **Invalid transition** — Refuse without changing protected state; provide safe recovery guidance.

**Concurrency** — Competing changes must preserve the guard and consume single-use credentials at most once. **Audit** — Attribute sensitive changes and redact secrets. **Notification** — Notify only eligible recipients where a persistent event is required; delivery rules await Phase 02.8. **Feedback** — Confirm only the observed outcome.

**Acceptance** — AC-029, AC-030. **Status** — Proposed.

## EC-006 — Concurrent administrator changes

**Related** — F-14-06, FR-015, AC-030. **Source** — STD-019.

**Trigger** — Two changes would remove recovery authority. **Expected** — Preserve at least one effective recovery authority. **Recovery** — Refresh access and involve an authorized administrator.

**Integrity** — No unauthorized or duplicate protected change may be committed. **Status** — Proposed.

## EC-007 — Grant revoked during assignment

**Related** — F-14-07, FR-016, AC-032. **Source** — STD-019.

**Trigger** — The actor loses delegation authority before completion. **Expected** — Reject the grant using current authority. **Recovery** — Refresh permissions before retry.

**Integrity** — No unauthorized or duplicate protected change may be committed. **Status** — Proposed.
