# Notifications and auditability

Phase 02.8 proposes recipient-scoped notifications and read-only security audit access. Reuse [Product decisions](../product-decisions.md), [Organization and access](organization-and-access.md), [Productivity](productivity-and-collaboration.md) and [Commercial management](commercial-management.md). The shared registries own grants, feedback, questions and coverage.

## Event boundaries

A business operation can produce an attributed domain event, a business Timeline entry, a security Audit Event and an eligible persistent Notification. Correlate outputs to the same operation. A scheduled Reminder requests a future eligibility check. Immediate UI feedback describes the observed action. Connection state describes delivery availability. Each output has independent purpose and access. Avoid duplicate history, notices and Toasts.

A Notification has stable identity, recipient, category, type, related resource, event attribution, creation time, read state and read time. Use localized message parameters and minimal sensitive content. Assign priority only where justified. Task and Deal assignments go to eligible assignees. Reminder delivery requires current access and preferences. Quote expiry, acceptance, conversion and cancellation notify eligible owners where action is needed. Administrative and security events require separately eligible recipients. Routine edits do not create persistent notifications.

## Delivery and preferences

Recheck recipient activity and resource access before delivery and navigation. Previously delivered restricted content is redacted or unavailable. Marking read never completes the source action. Mark All uses a defined cutoff. Reconcile unread state after concurrent sessions, out-of-order arrival, duplicate delivery, logout and reconnect. Expired sessions stop delivery until fresh authentication. No transport guarantees exactly-once delivery. Restore from authoritative recipient state.

Organization defaults govern optional categories and reminders. User preferences cannot suppress mandatory security notices or grant access. Apply changes to future delivery and recheck pending reminders. Restore defaults explicitly. In-app delivery is in scope. External delivery providers remain optional future decisions.

## Audit events

An Audit Event has stable identity, actor type and historical identity where known, action, resource type and identity, outcome, timestamp, correlation and allowlisted changes. Human, system, background and unknown actors remain distinct. Preserve event instants and show localized dates. Restrict resource navigation separately. Exclude passwords, tokens, secrets, raw exceptions and unnecessary personal data. Redact before and after values by field sensitivity. Do not invent missing actors or timestamps.

Audit authentication and justified failures, password recovery and revocation, invitations, user and role changes, team membership, ownership transfer, sensitive customer changes, archives, conversions, Deal transitions, Pipeline configuration, pricing and tax changes, financial overrides, Quote issuance and acceptance, Order cancellation, Task assignment, sensitive settings, custom fields, imports and sensitive exports. Attribute audit export itself. Log minimal relevant changes. Audit records are read-only to ordinary users. Controlled retention and disposal remain under OQ-042. Append-only behavior does not establish cryptographic tamper evidence.

Sensitive mutations require an attributable audit outcome before business success under the proposed policy. Uncertain audit coordination requires reconciliation under OQ-104. The coordination mechanism remains an Architecture decision. No storage or transport mechanism is selected. Export requires current audit scope, field allowlists and independent download authorization. Keep security audit separate from business timelines and transient feedback.

## Cross-domain recovery

Deduplicate by source operation and recipient. Reconcile counts after reconnection and read changes. Permission revocation and account deactivation stop future delivery. Historical notifications retain safe attribution under reviewed retention. Redact restricted links. Notification preferences do not alter audit obligations. Security failures remain available through authorized audit review where justified. Audit retention and notification retention require policy review.


### BR-103 — Recipient isolation

- Status · Proposed.
- Rule · Notifications MUST belong to one eligible recipient. Revalidate current resource access before delivery and navigation. Deduplicate by event and recipient.
- Sources · PD-020, PD-026, STD-019, STD-021.
- Authorization · Current action-specific scope.

### BR-104 — Read consistency

- Status · Proposed.
- Rule · Read state and counts MUST reconcile across sessions. Mark All applies to a defined cutoff and preserves later arrivals.
- Sources · PD-020, PD-026, STD-019, STD-021.
- Authorization · Current action-specific scope.

### BR-105 — Audit attribution

- Status · Proposed.
- Rule · Audit Events MUST retain attributed action, outcome, time and resource with minimal redacted changes. Unknown actors remain unknown.
- Sources · PD-020, PD-026, STD-019, STD-021.
- Authorization · Current action-specific scope.

### BR-106 — Audit access

- Status · Proposed.
- Rule · Audit records MUST be read-only to ordinary users. Require independent sensitive-event and export grants. Retention follows OQ-042.
- Sources · PD-020, PD-026, STD-019, STD-021.
- Authorization · Current action-specific scope.

### NFR-019 — Private and recoverable delivery

- Status · Proposed.
- Requirement · Notification and audit views MUST prevent cross-user disclosure and reconcile after connection loss with accessible status.
- Verification · Review denied, revoked and reconnect outcomes in both locales.
- Acceptance · AC-461.

## F-17-01 — Notification Center

### FR-194 — Notification Center

- Status · Proposed.
- Feature · F-17-01.
- Sources · PD-020, PD-026, STD-019, STD-021.
- Actor · Authorized user or eligible system process.
- Preconditions · Valid session where applicable, current action-specific grant and eligible record state.
- Requirement · List current recipient notifications with pagination, read state, category, date and safe navigation. Provide loading, empty and denied states.
- Authorization · `notifications.view` with applicable data scope and independent related-record checks.
- Rules · BR-103, BR-104.
- Questions · OQ-105.
- Outcome · Preserve confirmed state on refusal and provide safe recovery.
- Acceptance · AC-421, AC-422.

### AC-421 — Notification Center permitted outcome

- Status · Proposed.
- Related · FR-194, F-17-01.
- Given · a recipient opens the center.
- When · The eligible operation is requested.
- Then · show only eligible notifications.

### AC-422 — Notification Center guarded outcome

- Status · Proposed.
- Related · FR-194, F-17-01.
- Given · another user requests the list.
- When · The operation or view is requested.
- Then · deny without revealing counts.

## F-17-02 — Real-time Notifications

### FR-195 — Real-time Notifications

- Status · Proposed.
- Feature · F-17-02.
- Sources · PD-020, PD-026, STD-019, STD-021.
- Actor · Authorized user or eligible system process.
- Preconditions · Valid session where applicable, current action-specific grant and eligible record state.
- Requirement · Deliver timely in-app updates with recipient isolation, deduplication and reconciliation after reconnect. Transport remains open.
- Authorization · `notifications.view` with applicable data scope and independent related-record checks.
- Rules · BR-103, BR-104.
- Questions · OQ-105.
- Outcome · Preserve confirmed state on refusal and provide safe recovery.
- Acceptance · AC-423, AC-424.

### AC-423 — Real-time Notifications permitted outcome

- Status · Proposed.
- Related · FR-195, F-17-02.
- Given · a recipient receives an eligible event.
- When · The eligible operation is requested.
- Then · show one notification and update the count.

### AC-424 — Real-time Notifications guarded outcome

- Status · Proposed.
- Related · FR-195, F-17-02.
- Given · the same event arrives twice.
- When · The operation or view is requested.
- Then · retain one notification without duplicate feedback.

## F-17-03 — Unread Counter

### FR-196 — Unread Counter

- Status · Proposed.
- Feature · F-17-03.
- Sources · PD-020, PD-026, STD-019, STD-021.
- Actor · Authorized user or eligible system process.
- Preconditions · Valid session where applicable, current action-specific grant and eligible record state.
- Requirement · Count current eligible unread notifications for the recipient and reconcile across sessions.
- Authorization · `notifications.view` with applicable data scope and independent related-record checks.
- Rules · BR-104, BR-103.
- Questions · OQ-105.
- Outcome · Preserve confirmed state on refusal and provide safe recovery.
- Acceptance · AC-425, AC-426.

### AC-425 — Unread Counter permitted outcome

- Status · Proposed.
- Related · FR-196, F-17-03.
- Given · a notification becomes read.
- When · The eligible operation is requested.
- Then · refresh the authoritative unread count.

### AC-426 — Unread Counter guarded outcome

- Status · Proposed.
- Related · FR-196, F-17-03.
- Given · a stale update arrives.
- When · The operation or view is requested.
- Then · reconcile rather than decrement twice.

## F-17-04 — Mark as Read

### FR-197 — Mark as Read

- Status · Proposed.
- Feature · F-17-04.
- Sources · PD-020, PD-026, STD-019, STD-021.
- Actor · Authorized user or eligible system process.
- Preconditions · Valid session where applicable, current action-specific grant and eligible record state.
- Requirement · Mark one eligible notification read with attributed time. Repeated requests preserve the read state.
- Authorization · `notifications.mark_read` with applicable data scope and independent related-record checks.
- Rules · BR-104, BR-103.
- Questions · None specific.
- Outcome · Preserve confirmed state on refusal and provide safe recovery.
- Acceptance · AC-427, AC-428.

### AC-427 — Mark as Read permitted outcome

- Status · Proposed.
- Related · FR-197, F-17-04.
- Given · a recipient marks an unread item.
- When · The eligible operation is requested.
- Then · record read state and time.

### AC-428 — Mark as Read guarded outcome

- Status · Proposed.
- Related · FR-197, F-17-04.
- Given · another user owns the item.
- When · The operation or view is requested.
- Then · deny without exposing the item.

## F-17-05 — Mark All as Read

### FR-198 — Mark All as Read

- Status · Proposed.
- Feature · F-17-05.
- Sources · PD-020, PD-026, STD-019, STD-021.
- Actor · Authorized user or eligible system process.
- Preconditions · Valid session where applicable, current action-specific grant and eligible record state.
- Requirement · Mark the eligible recipient population read at a defined cutoff. New arrivals remain unread.
- Authorization · `notifications.mark_read` with applicable data scope and independent related-record checks.
- Rules · BR-104, BR-103.
- Questions · OQ-105.
- Outcome · Preserve confirmed state on refusal and provide safe recovery.
- Acceptance · AC-429, AC-430.

### AC-429 — Mark All as Read permitted outcome

- Status · Proposed.
- Related · FR-198, F-17-05.
- Given · a recipient confirms mark all.
- When · The eligible operation is requested.
- Then · mark eligible items at the cutoff.

### AC-430 — Mark All as Read guarded outcome

- Status · Proposed.
- Related · FR-198, F-17-05.
- Given · a new notification arrives afterward.
- When · The operation or view is requested.
- Then · retain its unread state.

## F-17-06 — Notification Filters

### FR-199 — Notification Filters

- Status · Proposed.
- Feature · F-17-06.
- Sources · PD-020, PD-026, STD-019, STD-021.
- Actor · Authorized user or eligible system process.
- Preconditions · Valid session where applicable, current action-specific grant and eligible record state.
- Requirement · Filter by category, read state and date within the recipient population with stable pagination.
- Authorization · `notifications.view` with applicable data scope and independent related-record checks.
- Rules · BR-104, BR-103.
- Questions · None specific.
- Outcome · Preserve confirmed state on refusal and provide safe recovery.
- Acceptance · AC-431, AC-432.

### AC-431 — Notification Filters permitted outcome

- Status · Proposed.
- Related · FR-199, F-17-06.
- Given · a recipient filters unread items.
- When · The eligible operation is requested.
- Then · show matching eligible items.

### AC-432 — Notification Filters guarded outcome

- Status · Proposed.
- Related · FR-199, F-17-06.
- Given · a category is restricted.
- When · The operation or view is requested.
- Then · do not reveal restricted options.

## F-17-07 — Notification Preferences

### FR-200 — Notification Preferences

- Status · Proposed.
- Feature · F-17-07.
- Sources · PD-020, PD-026, STD-019, STD-021.
- Actor · Authorized user or eligible system process.
- Preconditions · Valid session where applicable, current action-specific grant and eligible record state.
- Requirement · Allow eligible users to change optional categories and reminders within organization policy. Mandatory security notices cannot be disabled.
- Authorization · `notifications.preferences` with applicable data scope and independent related-record checks.
- Rules · BR-103, BR-104.
- Questions · OQ-103.
- Outcome · Preserve confirmed state on refusal and provide safe recovery.
- Acceptance · AC-433, AC-434.

### AC-433 — Notification Preferences permitted outcome

- Status · Proposed.
- Related · FR-200, F-17-07.
- Given · a user disables optional reminders.
- When · The eligible operation is requested.
- Then · apply the preference to future eligible delivery.
- Review scenario · Given A mandatory security category is enabled, when A user disables optional notices, then Keep the mandatory category enabled.


### AC-434 — Notification Preferences guarded outcome

- Status · Proposed.
- Related · FR-200, F-17-07.
- Given · a user disables mandatory security notices.
- When · The operation or view is requested.
- Then · refuse the change.

## F-17-08 — Related Record Navigation

### FR-201 — Related Record Navigation

- Status · Proposed.
- Feature · F-17-08.
- Sources · PD-020, PD-026, STD-019, STD-021.
- Actor · Authorized user or eligible system process.
- Preconditions · Valid session where applicable, current action-specific grant and eligible record state.
- Requirement · Resolve a notification target under current resource access. Redact restricted names and details after revocation.
- Authorization · `notifications.view` with applicable data scope and independent related-record checks.
- Rules · BR-103, BR-104.
- Questions · OQ-103.
- Outcome · Preserve confirmed state on refusal and provide safe recovery.
- Acceptance · AC-435, AC-436.

### AC-435 — Related Record Navigation permitted outcome

- Status · Proposed.
- Related · FR-201, F-17-08.
- Given · a recipient opens an accessible target.
- When · The eligible operation is requested.
- Then · navigate to the authorized record.

### AC-436 — Related Record Navigation guarded outcome

- Status · Proposed.
- Related · FR-201, F-17-08.
- Given · access has been revoked.
- When · The operation or view is requested.
- Then · show a safe unavailable target.

## F-17-09 — Connection Recovery

### FR-202 — Connection Recovery

- Status · Proposed.
- Feature · F-17-09.
- Sources · PD-020, PD-026, STD-019, STD-021.
- Actor · Authorized user or eligible system process.
- Preconditions · Valid session where applicable, current action-specific grant and eligible record state.
- Requirement · Represent disconnected and recovering states. Reconcile missed notifications, read state and counts on reconnect, session renewal or tab changes.
- Authorization · `notifications.view` with applicable data scope and independent related-record checks.
- Rules · BR-103, BR-104.
- Questions · OQ-105.
- Outcome · Preserve confirmed state on refusal and provide safe recovery.
- Acceptance · AC-437, AC-438.

### AC-437 — Connection Recovery permitted outcome

- Status · Proposed.
- Related · FR-202, F-17-09.
- Given · a session reconnects after interruption.
- When · The eligible operation is requested.
- Then · restore current eligible state without duplicates.
- Review scenario · Given A recipient reconnects after access was revoked, when Missed notifications are reconciled, then Do not expose inaccessible related records or duplicate logical notifications.


### AC-438 — Connection Recovery guarded outcome

- Status · Proposed.
- Related · FR-202, F-17-09.
- Given · the session expired.
- When · The operation or view is requested.
- Then · stop delivery and require authentication.

## F-18-01 — Audit Log Table

### FR-203 — Audit Log Table

- Status · Proposed.
- Feature · F-18-01.
- Sources · PD-020, PD-026, STD-019, STD-021.
- Actor · Authorized user or eligible system process.
- Preconditions · Valid session where applicable, current action-specific grant and eligible record state.
- Requirement · List authorized security audit records with search, sorting, pagination, actor, action, resource, outcome and date filters.
- Authorization · `audit.view` with applicable data scope and independent related-record checks.
- Rules · BR-105, BR-106.
- Questions · OQ-106.
- Outcome · Preserve confirmed state on refusal and provide safe recovery.
- Acceptance · AC-439, AC-440.

### AC-439 — Audit Log Table permitted outcome

- Status · Proposed.
- Related · FR-203, F-18-01.
- Given · an auditor filters an eligible period.
- When · The eligible operation is requested.
- Then · show only permitted events and counts.

### AC-440 — Audit Log Table guarded outcome

- Status · Proposed.
- Related · FR-203, F-18-01.
- Given · a user lacks audit authority.
- When · The operation or view is requested.
- Then · deny without revealing records.

## F-18-02 — Actor Information

### FR-204 — Actor Information

- Status · Proposed.
- Feature · F-18-02.
- Sources · PD-020, PD-026, STD-019, STD-021.
- Actor · Authorized user or eligible system process.
- Preconditions · Valid session where applicable, current action-specific grant and eligible record state.
- Requirement · Show attributed human, system, background or unknown actors with historical identity and redaction.
- Authorization · `audit.view` with applicable data scope and independent related-record checks.
- Rules · BR-105, BR-106.
- Questions · None specific.
- Outcome · Preserve confirmed state on refusal and provide safe recovery.
- Acceptance · AC-441, AC-442.

### AC-441 — Actor Information permitted outcome

- Status · Proposed.
- Related · FR-204, F-18-02.
- Given · an actor has been deactivated.
- When · The eligible operation is requested.
- Then · preserve permitted historical attribution.

### AC-442 — Actor Information guarded outcome

- Status · Proposed.
- Related · FR-204, F-18-02.
- Given · actor identity was unavailable.
- When · The operation or view is requested.
- Then · show unknown without inventing a user.

## F-18-03 — Action Type

### FR-205 — Action Type

- Status · Proposed.
- Feature · F-18-03.
- Sources · PD-020, PD-026, STD-019, STD-021.
- Actor · Authorized user or eligible system process.
- Preconditions · Valid session where applicable, current action-specific grant and eligible record state.
- Requirement · Use stable action identifiers and localized labels for audit operations and outcomes.
- Authorization · `audit.view` with applicable data scope and independent related-record checks.
- Rules · BR-105, BR-106.
- Questions · None specific.
- Outcome · Preserve confirmed state on refusal and provide safe recovery.
- Acceptance · AC-443, AC-444.

### AC-443 — Action Type permitted outcome

- Status · Proposed.
- Related · FR-205, F-18-03.
- Given · an auditor filters a role change.
- When · The eligible operation is requested.
- Then · show matching authorized events.

### AC-444 — Action Type guarded outcome

- Status · Proposed.
- Related · FR-205, F-18-03.
- Given · an unknown action is submitted.
- When · The operation or view is requested.
- Then · reject the invalid filter safely.

## F-18-04 — Entity Information

### FR-206 — Entity Information

- Status · Proposed.
- Feature · F-18-04.
- Sources · PD-020, PD-026, STD-019, STD-021.
- Actor · Authorized user or eligible system process.
- Preconditions · Valid session where applicable, current action-specific grant and eligible record state.
- Requirement · Show authorized resource type and stable identity with historical context. Navigation requires independent access.
- Authorization · `audit.view` with applicable data scope and independent related-record checks.
- Rules · BR-105, BR-106.
- Questions · None specific.
- Outcome · Preserve confirmed state on refusal and provide safe recovery.
- Acceptance · AC-445, AC-446.

### AC-445 — Entity Information permitted outcome

- Status · Proposed.
- Related · FR-206, F-18-04.
- Given · a resource is archived.
- When · The eligible operation is requested.
- Then · show permitted historical attribution.

### AC-446 — Entity Information guarded outcome

- Status · Proposed.
- Related · FR-206, F-18-04.
- Given · the live resource is restricted.
- When · The operation or view is requested.
- Then · omit its live details.

## F-18-05 — Change Details

### FR-207 — Change Details

- Status · Proposed.
- Feature · F-18-05.
- Sources · PD-020, PD-026, STD-019, STD-021.
- Actor · Authorized user or eligible system process.
- Preconditions · Valid session where applicable, current action-specific grant and eligible record state.
- Requirement · Show allowlisted relevant changes and correlation with redaction. Avoid full snapshots for ordinary actions.
- Authorization · `audit.view` with applicable data scope and independent related-record checks.
- Rules · BR-105, BR-106.
- Questions · OQ-106.
- Outcome · Preserve confirmed state on refusal and provide safe recovery.
- Acceptance · AC-447, AC-448.

### AC-447 — Change Details permitted outcome

- Status · Proposed.
- Related · FR-207, F-18-05.
- Given · an authorized auditor reviews a sensitive change.
- When · The eligible operation is requested.
- Then · show permitted change details.

### AC-448 — Change Details guarded outcome

- Status · Proposed.
- Related · FR-207, F-18-05.
- Given · a secret was involved.
- When · The operation or view is requested.
- Then · omit secret values.

## F-18-06 — Before / After Values

### FR-208 — Before / After Values

- Status · Proposed.
- Feature · F-18-06.
- Sources · PD-020, PD-026, STD-019, STD-021.
- Actor · Authorized user or eligible system process.
- Preconditions · Valid session where applicable, current action-specific grant and eligible record state.
- Requirement · Present eligible before and after values with explicit missing and redacted states. Exclude passwords, tokens and secrets.
- Authorization · `audit.view` with applicable data scope and independent related-record checks.
- Rules · BR-105, BR-106.
- Questions · None specific.
- Outcome · Preserve confirmed state on refusal and provide safe recovery.
- Acceptance · AC-449, AC-450.

### AC-449 — Before / After Values permitted outcome

- Status · Proposed.
- Related · FR-208, F-18-06.
- Given · a permitted field changed.
- When · The eligible operation is requested.
- Then · show attributed prior and resulting values.
- Review scenario · Given An audit change contains a credential and an allowed field, when An authorized auditor opens its detail, then Exclude the credential and show only authorized allowlisted values.


### AC-450 — Before / After Values guarded outcome

- Status · Proposed.
- Related · FR-208, F-18-06.
- Given · a credential changed.
- When · The operation or view is requested.
- Then · show the action without credential values.

## F-18-07 — Timestamp

### FR-209 — Timestamp

- Status · Proposed.
- Feature · F-18-07.
- Sources · PD-020, PD-026, STD-019, STD-021.
- Actor · Authorized user or eligible system process.
- Preconditions · Valid session where applicable, current action-specific grant and eligible record state.
- Requirement · Preserve the event instant and display it in the chosen timezone and Gregorian or Jalali calendar.
- Authorization · `audit.view` with applicable data scope and independent related-record checks.
- Rules · BR-105, BR-106.
- Questions · OQ-106.
- Outcome · Preserve confirmed state on refusal and provide safe recovery.
- Acceptance · AC-451, AC-452.

### AC-451 — Timestamp permitted outcome

- Status · Proposed.
- Related · FR-209, F-18-07.
- Given · an auditor changes display timezone.
- When · The eligible operation is requested.
- Then · show the same instant in the new zone.

### AC-452 — Timestamp guarded outcome

- Status · Proposed.
- Related · FR-209, F-18-07.
- Given · a timestamp is unknown.
- When · The operation or view is requested.
- Then · show unavailable without fabricating a time.

## F-18-08 — Security Events

### FR-210 — Security Events

- Status · Proposed.
- Feature · F-18-08.
- Sources · PD-020, PD-026, STD-019, STD-021.
- Actor · Authorized user or eligible system process.
- Preconditions · Valid session where applicable, current action-specific grant and eligible record state.
- Requirement · Restrict security events to separately authorized auditors. Include justified authentication, revocation, role and permission outcomes with minimal context.
- Authorization · `audit.view_security` with applicable data scope and independent related-record checks.
- Rules · BR-105, BR-106.
- Questions · OQ-106.
- Outcome · Preserve confirmed state on refusal and provide safe recovery.
- Acceptance · AC-453, AC-454.

### AC-453 — Security Events permitted outcome

- Status · Proposed.
- Related · FR-210, F-18-08.
- Given · an authorized auditor reviews failed authentication.
- When · The eligible operation is requested.
- Then · show redacted event context.

### AC-454 — Security Events guarded outcome

- Status · Proposed.
- Related · FR-210, F-18-08.
- Given · a general viewer requests security events.
- When · The operation or view is requested.
- Then · deny without revealing counts.

## F-18-09 — Advanced Filters

### FR-211 — Advanced Filters

- Status · Proposed.
- Feature · F-18-09.
- Sources · PD-020, PD-026, STD-019, STD-021.
- Actor · Authorized user or eligible system process.
- Preconditions · Valid session where applicable, current action-specific grant and eligible record state.
- Requirement · Combine compatible actor, action, resource, outcome and date filters with permission-aware options.
- Authorization · `audit.view` with applicable data scope and independent related-record checks.
- Rules · BR-105, BR-106.
- Questions · OQ-106.
- Outcome · Preserve confirmed state on refusal and provide safe recovery.
- Acceptance · AC-455, AC-456.

### AC-455 — Advanced Filters permitted outcome

- Status · Proposed.
- Related · FR-211, F-18-09.
- Given · an auditor selects an action and date.
- When · The eligible operation is requested.
- Then · show the intersected authorized events.

### AC-456 — Advanced Filters guarded outcome

- Status · Proposed.
- Related · FR-211, F-18-09.
- Given · a saved actor filter is no longer eligible.
- When · The operation or view is requested.
- Then · refuse or remove it without disclosure.

## F-18-10 — Audit Export

### FR-212 — Audit Export

- Status · Proposed.
- Feature · F-18-10.
- Sources · PD-020, PD-026, STD-019, STD-021.
- Actor · Authorized user or eligible system process.
- Preconditions · Valid session where applicable, current action-specific grant and eligible record state.
- Requirement · Require separate export authority and current field allowlists. Redact sensitive values and attribute the export itself.
- Authorization · `audit.export` with applicable data scope and independent related-record checks.
- Rules · BR-105, BR-106.
- Questions · OQ-104, OQ-106.
- Outcome · Preserve confirmed state on refusal and provide safe recovery.
- Acceptance · AC-457, AC-458.

### AC-457 — Audit Export permitted outcome

- Status · Proposed.
- Related · FR-212, F-18-10.
- Given · an authorized auditor exports selected events.
- When · The eligible operation is requested.
- Then · include only permitted fields and record the export.

### AC-458 — Audit Export guarded outcome

- Status · Proposed.
- Related · FR-212, F-18-10.
- Given · export authority is revoked.
- When · The operation or view is requested.
- Then · deny the download safely.

## F-18-11 — Read-only Audit Records

### FR-213 — Read-only Audit Records

- Status · Proposed.
- Feature · F-18-11.
- Sources · PD-020, PD-026, STD-019, STD-021.
- Actor · Authorized user or eligible system process.
- Preconditions · Valid session where applicable, current action-specific grant and eligible record state.
- Requirement · Prevent ordinary edit or delete of audit records. Preserve attributed history and controlled retention boundaries.
- Authorization · `audit.view` with applicable data scope and independent related-record checks.
- Rules · BR-105, BR-106.
- Questions · None specific.
- Outcome · Preserve confirmed state on refusal and provide safe recovery.
- Acceptance · AC-459, AC-460.

### AC-459 — Read-only Audit Records permitted outcome

- Status · Proposed.
- Related · FR-213, F-18-11.
- Given · an auditor opens an event.
- When · The eligible operation is requested.
- Then · show read-only permitted data.
- Review scenario · Given A sensitive operation has an uncertain audit outcome, when Recovery is requested, then Reconcile the attributable durable outcome before reporting success.


### AC-460 — Read-only Audit Records guarded outcome

- Status · Proposed.
- Related · FR-213, F-18-11.
- Given · an ordinary edit is requested.
- When · The operation or view is requested.
- Then · refuse without altering history.

### AC-461 — Private and recoverable delivery verification

- Status · Proposed.
- Given · A session expires during delivery.
- When · The applicable view or action is requested.
- Then · Stop delivery and announce the need for authentication.

## State transitions

### ST-070 — Mark read

- Status · Proposed.
- Source and target · Unread → Read.
- Actor and permission · Authorized actor with `notifications.mark_read`.
- Guard · Current recipient and revision.
- Effects · Preserve attributed history and refresh eligible views.
- Invalid or concurrent change · Preserve confirmed state, recheck access and revision, reconcile before retry.
- Audit and feedback · Attribute sensitive changes with redaction. Announce confirmed outcomes and retain actionable failures.
- Acceptance · AC-427.

### ST-071 — Mark all read

- Status · Proposed.
- Source and target · Unread population → Read population.
- Actor and permission · Authorized actor with `notifications.mark_read`.
- Guard · Use a fixed cutoff.
- Effects · Preserve attributed history and refresh eligible views.
- Invalid or concurrent change · Preserve confirmed state, recheck access and revision, reconcile before retry.
- Audit and feedback · Attribute sensitive changes with redaction. Announce confirmed outcomes and retain actionable failures.
- Acceptance · AC-429.

### ST-072 — Disable optional category

- Status · Proposed.
- Source and target · Optional category enabled → Optional category disabled.
- Actor and permission · Authorized actor with `notifications.preferences`.
- Guard · Mandatory security categories remain enabled.
- Effects · Preserve attributed history and refresh eligible views.
- Invalid or concurrent change · Preserve confirmed state, recheck access and revision, reconcile before retry.
- Audit and feedback · Attribute sensitive changes with redaction. Announce confirmed outcomes and retain actionable failures.
- Acceptance · AC-433.

### ST-073 — Restore preference default

- Status · Proposed.
- Source and target · User preference override → Organization default.
- Actor and permission · Authorized actor with `notifications.preferences`.
- Guard · Apply current organization policy.
- Effects · Preserve attributed history and refresh eligible views.
- Invalid or concurrent change · Preserve confirmed state, recheck access and revision, reconcile before retry.
- Audit and feedback · Attribute sensitive changes with redaction. Announce confirmed outcomes and retain actionable failures.
- Acceptance · AC-433.

## User stories and use cases

### US-035 — read my notifications

- Status · Proposed.
- As Viewer, I want to read my notifications so that eligible work is consistent.

### UC-035 — read my notifications

- Status · Proposed.
- Actor · Viewer.
- Preconditions · Current permission and eligible scope.
- Main flow · Open the center and mark an eligible item read.
- Result · Read state and count agree.
- Alternative · Preserve confirmed state and reconcile uncertain results.

### US-036 — review security events

- Status · Proposed.
- As Administrator, I want to review security events so that eligible work is consistent.

### UC-036 — review security events

- Status · Proposed.
- Actor · Administrator.
- Preconditions · Current permission and eligible scope.
- Main flow · Filter authorized audit records and inspect redacted changes.
- Result · Historical attribution remains available.
- Alternative · Preserve confirmed state and reconcile uncertain results.

## Edge cases

### EC-057 — Duplicate delivery

- Status · Proposed.
- Expected · Retain one recipient notification.
- Recovery · Refresh eligible state and retain valid input.

### EC-058 — Revoked access

- Status · Proposed.
- Expected · Redact restricted targets and stop delivery.
- Recovery · Refresh eligible state and retain valid input.

### EC-059 — Audit failure

- Status · Proposed.
- Expected · Reconcile the sensitive operation before reporting success.
- Recovery · Refresh eligible state and retain valid input.

### EC-060 — Concurrent read

- Status · Proposed.
- Expected · Reconcile the count without negative values.
- Recovery · Refresh eligible state and retain valid input.

## Final approved policy integration

PD-027 records the approved product boundaries. The following policies govern the related detailed proposals. Technical decisions and individual requirement approvals remain separate.

- [OQ-098](open-questions.md) — Support limited recovery of missed reminders that remain valid.

- [OQ-103](open-questions.md) — Essential security notifications cannot be disabled by ordinary user notification preferences.

- [OQ-104](open-questions.md) — Sensitive operations require durable, attributable recording of their outcomes.

- [OQ-105](open-questions.md) — Recover valid missed notifications where appropriate.

- [OQ-106](open-questions.md) — Audit records must use an explicit allowlist of permitted fields.
