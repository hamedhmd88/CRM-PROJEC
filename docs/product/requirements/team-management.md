# Team management

**Status** — Approved Product Owner policies are integrated. Detailed requirements remain proposed where not directly approved. Approved scope remains in the [feature catalog](../feature-catalog.md). Shared authorization rules live in [organization and access](organization-and-access.md), and open decisions in [open questions](open-questions.md). Primary module MOD-16.

Each FR states the expected behavior under its conditions. Related BR and OQ records qualify the proposal. AC scenarios are proposed verification criteria and have not been executed.

## Team lifecycle and membership

The initial team model is flat. An active user may belong to multiple active teams under approved OQ-003. A membership is unique for the user and team pair. A primary team is optional and confers no additional access under approved OQ-004. Preserve historical membership when access ends.

Manager assignment requires an eligible active member and explicit authority. Removing a manager requires review of the team's management coverage. Membership changes affect only eligible grants. Cross-team collaboration requires authorization for both the action and the affected records.

ST-014 and ST-015 describe archiving and restoration. Before archiving, identify outstanding ownership, active deals, open tasks and assigned users within authorized visibility. The owning modules decide reassignment and outstanding-work rules. Archiving removes the team from new assignments and changes eligible scope. Restoration requires current eligibility checks and does not silently restore former access. Team transfers require authority over source and destination and preserve history. See OQ-005, OQ-006 and OQ-018.

## FR-032 — Teams List

**Feature and module** — F-16-01, MOD-16

**Sources** — PD-002, PD-003, PD-004; STD-001, STD-010, STD-019

**Actor** — An authorized team administrator

**Precondition** — The actor has team visibility.

**Trigger** — The actor browses teams.

**Requirement** — The system MUST list teams within the actor's permitted scope.

**Access and dependencies** — Apply BR-002, BR-018. Related approved decisions are recorded in OQ-003, OQ-005.

**Acceptance** — AC-063, AC-064

**Status** — Proposed.

### AC-063 — Teams List permitted outcome

**Related record** — FR-032, F-16-01

**Given** — The actor has team visibility and the actor has the required authority.

**When** — The actor browses teams.

**Then** — The system does list teams within the actor's permitted scope. No access beyond the applicable grant is provided.

**Verification** — Scenario review and future acceptance testing. Not executed.

**Status** — Proposed.

### AC-064 — Teams List guarded outcome

**Related record** — FR-032, F-16-01

**Given** — A relevant eligibility or authorization guard fails.

**When** — The actor browses teams.

**Then** — Inaccessible teams are excluded from counts and results.

**Verification** — Negative scenario review and future acceptance testing. Not executed.

**Status** — Proposed.

## FR-033 — Team Details

**Feature and module** — F-16-02, MOD-16

**Sources** — PD-002, PD-003, PD-004; STD-001, STD-010, STD-019

**Actor** — An authorized team administrator

**Precondition** — A permitted team reference exists.

**Trigger** — The actor opens team details.

**Requirement** — The system MUST show authorized team attributes and membership information.

**Access and dependencies** — Apply BR-002, BR-018. Related approved decisions are recorded in OQ-005.

**Acceptance** — AC-065, AC-066

**Status** — Proposed.

### AC-065 — Team Details permitted outcome

**Related record** — FR-033, F-16-02

**Given** — A permitted team reference exists and the actor has the required authority.

**When** — The actor opens team details.

**Then** — The system does show authorized team attributes and membership information. No access beyond the applicable grant is provided.

**Verification** — Scenario review and future acceptance testing. Not executed.

**Status** — Proposed.

### AC-066 — Team Details guarded outcome

**Related record** — FR-033, F-16-02

**Given** — A relevant eligibility or authorization guard fails.

**When** — The actor opens team details.

**Then** — Inaccessible team details are withheld.

**Verification** — Negative scenario review and future acceptance testing. Not executed.

**Status** — Proposed.

## FR-034 — Create / Edit Team

**Feature and module** — F-16-03, MOD-16

**Sources** — PD-002, PD-003, PD-004; STD-001, STD-010, STD-019

**Actor** — An authorized team administrator

**Precondition** — Valid team information is supplied.

**Trigger** — The actor creates or edits a team.

**Requirement** — The system MUST validate team information and prevent invalid assignments during changes.

**Access and dependencies** — Apply BR-012, BR-024. Related approved decisions are recorded in OQ-003, OQ-019.

**Acceptance** — AC-067, AC-068

**Status** — Proposed.

### AC-067 — Create / Edit Team permitted outcome

**Related record** — FR-034, F-16-03

**Given** — Valid team information is supplied and the actor has the required authority.

**When** — The actor creates or edits a team.

**Then** — The system does validate team information and prevent invalid assignments during changes. No access beyond the applicable grant is provided.

**Verification** — Scenario review and future acceptance testing. Not executed.

**Status** — Proposed.

### AC-068 — Create / Edit Team guarded outcome

**Related record** — FR-034, F-16-03

**Given** — A relevant eligibility or authorization guard fails.

**When** — The actor creates or edits a team.

**Then** — Invalid changes leave the team unchanged.

**Verification** — Negative scenario review and future acceptance testing. Not executed.

**Status** — Proposed.

## FR-035 — Team Manager

**Feature and module** — F-16-04, MOD-16

**Sources** — PD-002, PD-003, PD-004; STD-001, STD-010, STD-019

**Actor** — An authorized team administrator

**Precondition** — An eligible team member is available.

**Trigger** — The actor assigns a team manager.

**Requirement** — The system MUST require an active eligible team member and an explicit teams.assign_manager grant within the actor's current scope before changing the manager. Designation alone MUST NOT grant access.

**Access and dependencies** — Apply BR-015, BR-024. Related approved decisions are recorded in OQ-005.

**Acceptance** — AC-069, AC-070

**Status** — Proposed.

### AC-069 — Team Manager permitted outcome

**Given** — A team has an active eligible member and the actor has teams.assign_manager within scope.
**When** — The actor confirms the manager change.
**Then** — Record the eligible manager and audit attribution without granting implicit permissions.
**Status** — Proposed. Not executed.

### AC-070 — Team Manager guarded outcome

**Given** — The target is inactive or the actor lacks the team grant.
**When** — The actor attempts manager assignment.
**Then** — Reject the assignment and preserve the current manager.
**Status** — Proposed. Not executed.


## FR-036 — Team Members

**Feature and module** — F-16-05, MOD-16

**Sources** — PD-002, PD-003, PD-004; STD-001, STD-010, STD-019

**Actor** — An authorized team administrator

**Precondition** — A manageable active team exists.

**Trigger** — The actor adds or removes members.

**Requirement** — The system MUST validate membership changes, prevent duplicates and recalculate applicable access.

**Access and dependencies** — Apply BR-014, BR-015, BR-019, BR-020, BR-024. Related approved decisions are recorded in OQ-003, OQ-004, OQ-005, OQ-018.

**Acceptance** — AC-071, AC-072

**Status** — Proposed.

### AC-071 — Team Members permitted outcome

**Related record** — FR-036, F-16-05

**Given** — A manageable active team exists and the actor has the required authority.

**When** — The actor adds or removes members.

**Then** — The system does validate membership changes, prevent duplicates and recalculate applicable access. No access beyond the applicable grant is provided.

**Verification** — Scenario review and future acceptance testing. Not executed.

**Status** — Proposed.

### AC-072 — Team Members guarded outcome

**Related record** — FR-036, F-16-05

**Given** — A relevant eligibility or authorization guard fails.

**When** — The actor adds or removes members.

**Then** — Unauthorized or conflicting changes are rejected.

**Verification** — Negative scenario review and future acceptance testing. Not executed.

**Status** — Proposed.

## FR-037 — Team Assignment

**Feature and module** — F-16-06, MOD-16

**Sources** — PD-002, PD-003, PD-004; STD-001, STD-010, STD-019

**Actor** — An authorized team administrator

**Precondition** — A permitted user and team are selected.

**Trigger** — The actor assigns a user to a team.

**Requirement** — The system MUST enforce membership eligibility and preserve historical membership attribution.

**Access and dependencies** — Apply BR-014, BR-016, BR-013, BR-020. Related approved decisions are recorded in OQ-003, OQ-006, OQ-010.

**Acceptance** — AC-073, AC-074

**Status** — Proposed.

### AC-073 — Team Assignment permitted outcome

**Related record** — FR-037, F-16-06

**Given** — A permitted user and team are selected and the actor has the required authority.

**When** — The actor assigns a user to a team.

**Then** — The system does enforce membership eligibility and preserve historical membership attribution. No access beyond the applicable grant is provided.

**Verification** — Scenario review and future acceptance testing. Not executed.

**Status** — Proposed.

### AC-074 — Team Assignment guarded outcome

**Related record** — FR-037, F-16-06

**Given** — A relevant eligibility or authorization guard fails.

**When** — The actor assigns a user to a team.

**Then** — An archived team cannot receive new memberships.

**Verification** — Negative scenario review and future acceptance testing. Not executed.

**Status** — Proposed.

## FR-038 — Team Performance

**Feature and module** — F-16-07, MOD-16

**Sources** — PD-002, PD-003, PD-004; STD-001, STD-010, STD-019

**Actor** — An authorized manager or analyst

**Precondition** — A permitted team and reporting scope exist.

**Trigger** — The actor reviews team performance.

**Requirement** — The system MUST limit performance results to authorized records and approved aggregates.

**Access and dependencies** — Apply BR-002, BR-003, BR-018. Related approved decisions are recorded in OQ-005, OQ-006.

**Acceptance** — AC-075, AC-076

**Status** — Proposed.

### AC-075 — Team Performance permitted outcome

**Related record** — FR-038, F-16-07

**Given** — A permitted team and reporting scope exist and the actor has the required authority.

**When** — The actor reviews team performance.

**Then** — The system does limit performance results to authorized records and approved aggregates. No access beyond the applicable grant is provided.

**Verification** — Scenario review and future acceptance testing. Not executed.

**Status** — Proposed.

### AC-076 — Team Performance guarded outcome

**Related record** — FR-038, F-16-07

**Given** — A relevant eligibility or authorization guard fails.

**When** — The actor reviews team performance.

**Then** — No restricted member or record details are disclosed.

**Verification** — Negative scenario review and future acceptance testing. Not executed.

**Status** — Proposed.

## FR-039 — Team Data Scope

**Feature and module** — F-16-08, MOD-16

**Sources** — PD-002, PD-003, PD-004; STD-001, STD-010, STD-019

**Actor** — An authorized administrator

**Precondition** — A team scope grant exists.

**Trigger** — The actor reviews or changes team scope.

**Requirement** — The system MUST apply team access only to records associated with eligible granted teams for the action.

**Access and dependencies** — Apply BR-003, BR-014, BR-016, BR-018, BR-019. Related approved decisions are recorded in OQ-003, OQ-006, OQ-007, OQ-018.

**Acceptance** — AC-077, AC-078

**Status** — Proposed.

### AC-077 — Team Data Scope permitted outcome

**Related record** — FR-039, F-16-08

**Given** — A team scope grant exists and the actor has the required authority.

**When** — The actor reviews or changes team scope.

**Then** — The system does apply team access only to records associated with eligible granted teams for the action. No access beyond the applicable grant is provided.

**Verification** — Scenario review and future acceptance testing. Not executed.

**Status** — Proposed.

### AC-078 — Team Data Scope guarded outcome

**Related record** — FR-039, F-16-08

**Given** — A relevant eligibility or authorization guard fails.

**When** — The actor reviews or changes team scope.

**Then** — Membership alone cannot grant an unrelated permission.

**Verification** — Negative scenario review and future acceptance testing. Not executed.

**Status** — Proposed.

## BR-014 — Membership eligibility

**Features** — F-01-02, F-14-08, F-16-05, F-16-06, F-16-08

**Sources** — PD-002, PD-003, PD-004; STD-019. **Actors** — Authorized users, administrators or system processes as applicable to the linked features.

**Rule** — A membership MUST reference an eligible user and active team. Duplicate active memberships MUST be rejected. A primary team MUST reference an eligible membership and MUST NOT expand access.

**Related requirements** — FR-002, FR-017, FR-036, FR-037, FR-039

**Conditions** — Apply when the linked operation affects the described resource or access relationship. Reject violations without changing protected data.

**Rationale** — Preserve identity, access boundaries and accountable CRM records.

**Status** — Approved. Product Owner policy in Phase 02.3 instructions.

## BR-015 — Team manager

**Features** — F-16-04, F-16-05

**Sources** — PD-002, PD-003, PD-004; STD-019. **Actors** — Authorized users, administrators or system processes as applicable to the linked features.

**Rule** — Manager designation MUST NOT confer access. Each management action requires an explicit grant, eligible scope and delegation safeguards.

**Related requirements** — FR-035, FR-036

**Conditions** — Apply when the linked operation affects the described resource or access relationship. Reject violations without changing protected data.

**Rationale** — Preserve identity, access boundaries and accountable CRM records.

**Status** — Approved. Product Owner policy in Phase 02.3 instructions.

## BR-016 — Archived team access

**Features** — F-16-06, F-16-08

**Sources** — PD-002, PD-003, PD-004; STD-019. **Actors** — Authorized users, administrators or system processes as applicable to the linked features.

**Rule** — An archived team MUST NOT confer new active membership grants. Existing record ownership and reassignment follow independently reviewed customer and sales policies.

**Related requirements** — FR-037, FR-039

**Conditions** — Apply when the linked operation affects the described resource or access relationship. Reject violations without changing protected data.

**Rationale** — Preserve identity, access boundaries and accountable CRM records.

**Status** — Proposed.

## US-007 — manage membership

**Story** — As a team administrator, I want to manage membership, so that I can keep team access current.

**Related** — F-16-05, FR-036, AC-071. **Source** — PD-003, STD-019. **Status** — Proposed.

## UC-007 — manage membership

**Primary actor** — A team administrator. **Secondary actor** — System.

**Precondition** — An active team and eligible users.

**Trigger** — The actor requests to manage membership.

**Main flow** — Review membership; validate changes; update access; preserve history.

**Alternative or exception** — Reject duplicate or unauthorized assignments. Preserve protected data and provide safe recovery guidance.

**Postcondition** — The authorized outcome is confirmed or no unauthorized change occurs.

**Related** — F-16-05, FR-036, AC-071. Apply the linked business rules in FR-036. **Status** — Proposed.

## US-008 — understand my effective access

**Story** — As an authorized user, I want to understand my effective access, so that I can avoid actions outside my scope.

**Related** — F-16-08, FR-039, AC-077. **Source** — PD-003, STD-019. **Status** — Proposed.

## UC-008 — understand my effective access

**Primary actor** — An authorized user. **Secondary actor** — System.

**Precondition** — A valid scoped grant.

**Trigger** — The actor requests to understand my effective access.

**Main flow** — Inspect action and scope; compare available records.

**Alternative or exception** — Withhold unauthorized records. Preserve protected data and provide safe recovery guidance.

**Postcondition** — The authorized outcome is confirmed or no unauthorized change occurs.

**Related** — F-16-08, FR-039, AC-077. Apply the linked business rules in FR-039. **Status** — Proposed.

## ST-014 — Team · Archive

**Feature / requirement** — F-16-03, FR-034. **Sources** — PD-003, STD-019.

**Current state** — Active. **Trigger** — Archive. **Target state** — Archived.

**Authorized actor** — Authorized team administrator. **Permission** — Current actor authority for this resource and action, or valid self-service credential where applicable.

**Preconditions and guards** — Outstanding relationships meet applicable archival guards. Recheck current eligibility at the point of change.

**Side effects** — Remove new membership eligibility; preserve history. **Invalid transition** — Refuse without changing protected state; provide safe recovery guidance.

**Concurrency** — Competing changes must preserve the guard and consume single-use credentials at most once. **Audit** — Attribute sensitive changes and redact secrets. **Notification** — Notify only eligible recipients where a persistent event is required; delivery rules await Phase 02.8. **Feedback** — Confirm only the observed outcome.

**Acceptance** — AC-067, AC-068. **Status** — Proposed.

## ST-015 — Team · Restore

**Feature / requirement** — F-16-03, FR-034. **Sources** — PD-003, STD-019.

**Current state** — Archived. **Trigger** — Restore. **Target state** — Active.

**Authorized actor** — Authorized team administrator. **Permission** — Current actor authority for this resource and action, or valid self-service credential where applicable.

**Preconditions and guards** — Restoration and assignment policy permits it. Recheck current eligibility at the point of change.

**Side effects** — Restore eligibility without assuming previous grants. **Invalid transition** — Refuse without changing protected state; provide safe recovery guidance.

**Concurrency** — Competing changes must preserve the guard and consume single-use credentials at most once. **Audit** — Attribute sensitive changes and redact secrets. **Notification** — Notify only eligible recipients where a persistent event is required; delivery rules await Phase 02.8. **Feedback** — Confirm only the observed outcome.

**Acceptance** — AC-067, AC-068. **Status** — Proposed.

## ST-016 — Membership · Assign

**Feature / requirement** — F-16-05, FR-036. **Sources** — PD-003, STD-019.

**Current state** — Absent. **Trigger** — Assign. **Target state** — Active.

**Authorized actor** — Authorized team administrator. **Permission** — Current actor authority for this resource and action, or valid self-service credential where applicable.

**Preconditions and guards** — User and team eligible; no duplicate active membership. Recheck current eligibility at the point of change.

**Side effects** — Recalculate scoped access and record attribution. **Invalid transition** — Refuse without changing protected state; provide safe recovery guidance.

**Concurrency** — Competing changes must preserve the guard and consume single-use credentials at most once. **Audit** — Attribute sensitive changes and redact secrets. **Notification** — Notify only eligible recipients where a persistent event is required; delivery rules await Phase 02.8. **Feedback** — Confirm only the observed outcome.

**Acceptance** — AC-071, AC-072. **Status** — Proposed.

## ST-017 — Membership · Remove

**Feature / requirement** — F-16-05, FR-036. **Sources** — PD-003, STD-019.

**Current state** — Active. **Trigger** — Remove. **Target state** — Ended.

**Authorized actor** — Authorized team administrator. **Permission** — Current actor authority for this resource and action, or valid self-service credential where applicable.

**Preconditions and guards** — Manager and recovery safeguards remain satisfied. Recheck current eligibility at the point of change.

**Side effects** — Recalculate access and preserve membership history. **Invalid transition** — Refuse without changing protected state; provide safe recovery guidance.

**Concurrency** — Competing changes must preserve the guard and consume single-use credentials at most once. **Audit** — Attribute sensitive changes and redact secrets. **Notification** — Notify only eligible recipients where a persistent event is required; delivery rules await Phase 02.8. **Feedback** — Confirm only the observed outcome.

**Acceptance** — AC-071, AC-072. **Status** — Proposed.

## EC-009 — Duplicate membership

**Related** — F-16-05, FR-036, AC-072. **Source** — STD-019.

**Trigger** — Two membership additions target the same pair. **Expected** — Keep one active membership and no duplicate grant. **Recovery** — Refresh membership.

**Integrity** — No unauthorized or duplicate protected change may be committed. **Status** — Proposed.

## EC-010 — Team archived during assignment

**Related** — F-16-03, FR-034, AC-068. **Source** — STD-019.

**Trigger** — An assignment races with archival. **Expected** — Reject assignment to an archived team. **Recovery** — Choose an eligible team after refresh.

**Integrity** — No unauthorized or duplicate protected change may be committed. **Status** — Proposed.

## EC-011 — Archived team in scope

**Related** — F-16-08, FR-039, AC-078. **Source** — STD-019.

**Trigger** — A query uses an archived team grant. **Expected** — Do not expose records through an ineligible grant. **Recovery** — Refresh current access.

**Integrity** — No unauthorized or duplicate protected change may be committed. **Status** — Proposed.
