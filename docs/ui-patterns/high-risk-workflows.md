# High-risk workflow contracts

These are proposed interaction specifications. The [system state model](INDEX.md), [feedback matrix](interaction-patterns.md) and [recovery rules](data-and-workflow-patterns.md) apply throughout. Each workflow uses the referenced product rules and current action-specific grants. Business rules and open questions remain owned by the [requirements matrix](../product/requirements/traceability-matrix.md).

Before submission preserve valid input, check eligibility and request confirmation for consequential actions. During submission prevent duplicates and show local pending state. Confirm only authoritative outcomes. On conflict retain input and reconcile authorized current data. On a lost acknowledgement show a persistent unknown outcome and reconcile before retry. Cancellation of a request does not prove cancellation of the operation. Feature services own audit attribution and affected data refresh. Use localized safe feedback, keyboard focus restoration and reduced motion throughout.

## Login and logout

**References** F-01-01 · PAT-018 · BR-002, BR-008, BR-009, BR-010, BR-011, BR-021, BR-022 · PERM-001, PERM-002.

**Preconditions** Eligible credentials and current account state. **Interaction** Submit credentials once. Show a generic refusal on failure. Navigate only after session establishment. On logout clear protected client state after confirmation.

**Outcome and recovery** Authentication audit follows security policy. Never display credentials. Test invalid credentials and interrupted logout. **Acceptance focus** undefined

## Session expiration

**References** F-01-05, F-01-09 · PAT-018, PAT-017 · BR-002, BR-010, BR-020, BR-021, BR-022 · PERM-007, PERM-008.

**Preconditions** Session expired or revoked. **Interaction** Stop protected requests and remove protected cached data. Explain reauthentication safely. Preserve only policy-safe draft context.

**Outcome and recovery** Recheck access after sign-in. Never replay a mutation automatically. Test expiry during editing and another user signing in. **Acceptance focus** undefined

## Invitation and activation

**References** F-14-04, F-01-02, F-14-06 · PAT-006, PAT-018, PAT-005 · BR-006, BR-007, BR-008, BR-012, BR-014, BR-020, BR-005, BR-010, BR-013, BR-024 · PERM-015, PERM-003, PERM-017.

**Preconditions** Current invite authority and eligible recipient. **Interaction** Review delegable roles and teams. Confirm invitation. On acceptance validate credential, expiry, uniqueness and current grants. Activate only after confirmed completion.

**Outcome and recovery** Resend invalidates prior credentials. Concurrent acceptance may activate once. Audit without tokens. Test expired, reused and revoked invitations. **Acceptance focus** undefined

## Permission modification

**References** F-15-04, F-15-08 · PAT-003, PAT-006 · BR-004, BR-005, BR-017, BR-019, BR-024, BR-020 · PERM-025, PERM-028.

**Preconditions** Current delegation authority and eligible role. **Interaction** Show proposed scope changes and protected roles. Confirm significant changes. Recheck delegation and current grants on submit.

**Outcome and recovery** Refuse escalation or stale revisions. Refresh effective permissions after confirmation and audit the change. Test a grant revoked during editing. **Acceptance focus** undefined

## Last recovery administrator

**References** F-15-04, F-15-08, F-14-06 · PAT-003, PAT-006, PAT-005 · BR-004, BR-005, BR-017, BR-019, BR-024, BR-020, BR-010, BR-013 · PERM-025, PERM-028, PERM-017.

**Preconditions** Sensitive change could remove recovery authority. **Interaction** Explain the protected invariant. Submit only an eligible change. The server must protect the last effective recovery authority under concurrent changes.

**Outcome and recovery** Reject unsafe changes without exposing recovery credentials. Preserve prior state and record the refusal under audit policy. Test simultaneous deactivation and role removal. **Acceptance focus** undefined

## Customer archive and restore

**References** F-03-04, F-04-03 · PAT-005, PAT-003 · BR-029, BR-030, BR-040, BR-025, BR-031 · PERM-050, PERM-051, PERM-066, PERM-067, PERM-068, PERM-069, PERM-070.

**Preconditions** Current archive or restore grant and eligible record. **Interaction** Explain non-destructive archive and retained history. Confirm the intended action. Restore only where eligible. Refresh authorized lists after confirmation.

**Outcome and recovery** Do not cascade Company archive to Contacts. Keep dependencies and commercial history. Restricted permanent deletion requires separate policy. Test archive with linked records and restore denial. **Acceptance focus** undefined

## Duplicate resolution

**References** F-03-12, F-05-09 · PAT-004 · BR-031, BR-040, BR-048, BR-054, BR-041 · PERM-061, PERM-085, PERM-086.

**Preconditions** Authorized duplicate signals and scoped candidate visibility. **Interaction** Show only permitted matches. Review association or correction. Require authorized reasoned override where allowed. Confirm the chosen operation.

**Outcome and recovery** Do not reveal hidden matches or counts. Recheck matches on submit and retain input on conflict. Test shared channels and hidden candidates. **Acceptance focus** undefined

## Lead conversion

**References** F-05-08 · PAT-006 · BR-047, BR-048, BR-054, BR-063 · PERM-084.

**Preconditions** Qualified Lead and independent target permissions. **Interaction** Review duplicates and required Contact association. Select eligible Company or Deal options. Confirm conversion and await the atomic outcome.

**Outcome and recovery** A failed conversion leaves no partial business result. Reconcile uncertain outcomes before retry. Retain source links and audit. Test concurrent conversion and target denial. **Acceptance focus** undefined

## Deal stage transition

**References** F-07-04 · PAT-021 · BR-059, BR-063, BR-064 · PERM-099, PERM-100.

**Preconditions** Open Deal and valid destination grant. **Interaction** Move by handle or keyboard. Show provisional destination and required fields. Submit the stage transition. Await server confirmation.

**Outcome and recovery** Reject invalid transitions and restore confirmed position. Apply approved probability reset and historical override rules. Audit the move. Test keyboard cancellation and stale stage. **Acceptance focus** undefined

## Bulk Won or Lost

**References** F-06-11, F-06-14 · PAT-006, PAT-010 · BR-056, BR-052, BR-058, BR-063, BR-062 · PERM-101, PERM-102, PERM-103.

**Preconditions** Eligible selected Deals and outcome-specific grants. **Interaction** Show selection scope and per-record eligibility. Collect required outcome reasons. Confirm the intended closure. Submit bounded operations.

**Outcome and recovery** Report authorized per-item results. Retain eligible failures. Reconcile unknown items before retry and preserve outcome history. Test mixed grants and partial completion. **Acceptance focus** undefined

## Quote issuance

**References** F-09-08 · PAT-006 · BR-082, BR-083 · PERM-133, PERM-135, PERM-136, PERM-137.

**Preconditions** Eligible draft, valid lines and current issue grant. **Interaction** Review exact totals, currency, tax and validity. Confirm issuance of the current version. Wait for the authoritative result.

**Outcome and recovery** Preserve issued terms as immutable. On conflict reload authorized version details. Audit issuance and keep uncertain status visible. Test rounding and simultaneous issuance. **Acceptance focus** undefined

## Quote revision

**References** F-09-10 · PAT-006 · BR-081 · PERM-134, PERM-141.

**Preconditions** Eligible version and revision authority. **Interaction** Start a revision through the approved action. Preserve prior issued terms. Validate changed lines and confirm the new version.

**Outcome and recovery** Keep historical versions visible only with permission. Preserve edits on conflict and reconcile unknown submission. Test historical immutability and denied revision. **Acceptance focus** undefined

## Accepted Quote to Order

**References** F-09-12 · PAT-006 · BR-079, BR-083, BR-084, BR-088 · PERM-142.

**Preconditions** Accepted eligible Quote version and current conversion authority. **Interaction** Review the source version and eligible customer. Confirm conversion. Wait for the authoritative Order identity.

**Outcome and recovery** Preserve accepted snapshots and unique linkage. Reconcile a lost acknowledgement before retry. Audit the confirmed result. Test duplicate conversion and expired eligibility. **Acceptance focus** undefined

## Order cancellation

**References** F-10-10 · PAT-005 · BR-086, BR-087, BR-090 · PERM-147.

**Preconditions** Eligible Order state and cancellation grant. **Interaction** Show cancellation impact and required reason. Confirm explicitly. Await the authoritative cancellation result.

**Outcome and recovery** Preserve historical lines and number. Do not imply payment reversal. Refresh confirmed state and record actor and reason. Test denied cancellation and concurrent status change. **Acceptance focus** undefined

## File upload and import

**References** F-03-09, F-22-01, F-22-05 · PAT-023, PAT-024 · BR-033, BR-040, BR-110 · PERM-057, PERM-058, PERM-186.

**Preconditions** Authorized attachment or Contacts-first import. **Interaction** Validate visible limits, select files and show actual transfer progress. For import map and preview validated rows and duplicates. Confirm approved overwrite choices explicitly.

**Outcome and recovery** Server checks content and scope. Report partial rows and retain mapping. Cancel only when supported and reconcile unknown job state. Audit authorized results. Test unsafe file, duplicate rows and partial import. **Acceptance focus** undefined

## Dashboard widget persistence

**References** F-02-12, F-02-09, F-02-10 · PAT-022 · BR-101 · PERM-162.

**Preconditions** Eligible widget and bounded user layout. **Interaction** Adjust with pointer or keyboard. Validate grid constraints. Save the user-owned layout with revision context.

**Outcome and recovery** Revalidate widget access on save and restore. On conflict retain the proposal and offer reload. Do not reveal inaccessible widgets. Test permission loss and concurrent layout saves. **Acceptance focus** undefined

## Permission-aware notifications

**References** F-17-02, F-17-05 · PAT-008, PAT-006 · BR-103, BR-104 · Current action grant.

**Preconditions** Eligible recipient and current resource access. **Interaction** Deliver only authorized notices. Deduplicate event and recipient. Reconnect with scoped refresh. Mark all read using a defined cutoff.

**Outcome and recovery** Preserve later arrivals and reconcile counts. Recheck access on navigation. Separate durable notification from transient feedback and audit. Test revoked access, reconnect and arriving notices. **Acceptance focus** undefined
