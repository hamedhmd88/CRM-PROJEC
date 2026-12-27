# Productivity and collaboration

Phase 02.6 proposals cover Tasks, Activities and Calendar. The [permission registry](permission-registry.md), [feedback matrix](feedback-coverage-matrix.md), [Open Questions](open-questions.md) and [traceability matrix](traceability-matrix.md) remain authoritative. Policies and mechanisms below await review.

## Domain and workflow

A Task has an accountable owner, one optional independent assignee, team applicability, title, description, priority, status, date-only due date, related records and attributed completion history. My Tasks uses assignment with current access. Team Tasks uses eligible membership and action scope. Overdue and upcoming are derived from the due date and local date. An unassigned Task remains owned. Reopening retains earlier completion.

A recurring series defines a rule, timezone, start and optional end date or count. Each occurrence has a stable identity within the series. Editing one occurrence preserves the series. Future and entire-series changes require explicit scope and preserve completed history. Propose bounded on-demand occurrence availability. Skip and cancel are distinct. Missing occurrences remain recoverable without duplication. Clamp invalid monthly dates without recurrence drift under OQ-095. Require explicit selection for ambiguous or nonexistent local times under OQ-096. Calendar-specific representation remains deferred.

Calls and Meetings represent attributed planned or completed activities. Record call outcome and duration where known. Meetings have participants, start and end, optional location or link and cancellation history. A Calendar view projects the same Meeting and Task due date identities. Related CRM records require independent access. The Activity Timeline orders business events and notes by event time with stable tie-breaking. Audit Logs retain separate security information. Archived actors and records retain permitted historical attribution.

Calendar views share canonical events. A timed interval uses instants and a display timezone. A date-only Task and an all-day interval preserve local dates. Propose an exclusive end for all-day intervals. Week start follows regional preferences. Month, week, day and agenda navigation must respect the selected display calendar. Overlap and cross-midnight events remain individually accessible. Moving or resizing requires current authorization and valid intervals. Show pending changes and restore the last confirmed state after rejection. A lost response requires reconciliation before retry.

Assignments require current delegation and eligible destinations. Deactivation flags affected work for authorized remediation without silent reassignment. Reminder recipients must remain eligible at delivery. Reschedule or suppress reminders when work changes or completes. Notification delivery belongs to Phase 02.8. No external calendar, telephony or video provider is required.

## Shared rules

### BR-095 — Task responsibility

- Status · Proposed.
- Rule · Tasks MUST retain an eligible owner at assignment and independently scoped assignee. Reassignment MUST validate delegation and preserve history. Overdue is derived.
- Sources · PD-020, PD-026, STD-019, STD-021.
- Authorization · Current action-specific scope.

### BR-096 — Occurrence identity

- Status · Proposed.
- Rule · Recurring occurrences MUST retain stable series attribution. Scoped changes MUST preserve completed history and prevent duplicate occurrences.
- Sources · PD-020, PD-026, STD-019, STD-021.
- Authorization · Current action-specific scope.

### BR-097 — Calendar time

- Status · Proposed.
- Rule · Timed events MUST retain instants. Date-only and all-day values MUST retain dates. Validate interval order and explicitly resolve ambiguous local times.
- Sources · PD-020, PD-026, STD-019, STD-021.
- Authorization · Current action-specific scope.

### BR-098 — Activity projection

- Status · Proposed.
- Rule · Calendar and Timeline MUST reference the authoritative activity. Related records require independent authorization. Security audit data MUST remain separate.
- Sources · PD-020, PD-026, STD-019, STD-021.
- Authorization · Current action-specific scope.

### NFR-017 — Accessible temporal interaction

- Status · Proposed.
- Requirement · Calendar and board actions MUST support keyboard and touch alternatives, visible focus, localized announcements and reduced motion.
- Verification · Review equivalent pointer and keyboard outcomes in Persian and English.
- Acceptance · AC-367.

## F-11-01 — Tasks List

### FR-142 — Tasks List

- Status · Proposed.
- Feature · F-11-01.
- Sources · PD-020, PD-026, STD-019, STD-021.
- Actor · Authorized user or eligible system process.
- Preconditions · Valid session where applicable, current action-specific grant and eligible record state.
- Requirement · List, create and edit scoped Tasks with title, description, status, priority, owner, assignee, due date and CRM filters. Support sorting, pagination and guarded archive. Bulk changes require independent authorization.
- Authorization · `tasks.view` with applicable data scope and independent related-record checks.
- Rules · BR-095.
- Questions · None specific.
- Outcome · Preserve confirmed state on refusal and provide safe recovery.
- Acceptance · AC-315, AC-316.

### AC-315 — Tasks List permitted outcome

- Status · Proposed.
- Related · FR-142, F-11-01.
- Given · a user filters eligible Tasks.
- When · The eligible operation is requested.
- Then · show matching rows and scoped counts.

### AC-316 — Tasks List guarded outcome

- Status · Proposed.
- Related · FR-142, F-11-01.
- Given · a hidden Task matches.
- When · The operation or view is requested.
- Then · exclude it from rows and counts.

## F-11-02 — My Tasks

### FR-143 — My Tasks

- Status · Proposed.
- Feature · F-11-02.
- Sources · PD-020, PD-026, STD-019, STD-021.
- Actor · Authorized user or eligible system process.
- Preconditions · Valid session where applicable, current action-specific grant and eligible record state.
- Requirement · Show Tasks assigned to the current user, with independent access checks and overdue and upcoming filters.
- Authorization · `tasks.view` with applicable data scope and independent related-record checks.
- Rules · BR-095.
- Questions · None specific.
- Outcome · Preserve confirmed state on refusal and provide safe recovery.
- Acceptance · AC-317, AC-318.

### AC-317 — My Tasks permitted outcome

- Status · Proposed.
- Related · FR-143, F-11-02.
- Given · an assignee opens My Tasks.
- When · The eligible operation is requested.
- Then · show currently accessible assigned work.

### AC-318 — My Tasks guarded outcome

- Status · Proposed.
- Related · FR-143, F-11-02.
- Given · an assignment is revoked.
- When · The operation or view is requested.
- Then · remove inaccessible work on refresh.

## F-11-03 — Team Tasks

### FR-144 — Team Tasks

- Status · Proposed.
- Feature · F-11-03.
- Sources · PD-020, PD-026, STD-019, STD-021.
- Actor · Authorized user or eligible system process.
- Preconditions · Valid session where applicable, current action-specific grant and eligible record state.
- Requirement · Show eligible Tasks for selected teams within current membership and action scope.
- Authorization · `tasks.view` with applicable data scope and independent related-record checks.
- Rules · BR-095.
- Questions · OQ-097.
- Outcome · Preserve confirmed state on refusal and provide safe recovery.
- Acceptance · AC-319, AC-320.

### AC-319 — Team Tasks permitted outcome

- Status · Proposed.
- Related · FR-144, F-11-03.
- Given · a manager selects an eligible team.
- When · The eligible operation is requested.
- Then · show authorized team work.

### AC-320 — Team Tasks guarded outcome

- Status · Proposed.
- Related · FR-144, F-11-03.
- Given · a team is outside scope.
- When · The operation or view is requested.
- Then · deny selection without disclosing members.

## F-11-04 — Task Board

### FR-145 — Task Board

- Status · Proposed.
- Feature · F-11-04.
- Sources · PD-020, PD-026, STD-019, STD-021.
- Actor · Authorized user or eligible system process.
- Preconditions · Valid session where applicable, current action-specific grant and eligible record state.
- Requirement · Group Tasks by persistent status with guarded pointer and keyboard movement.
- Authorization · `tasks.update` with applicable data scope and independent related-record checks.
- Rules · BR-095.
- Questions · None specific.
- Outcome · Preserve confirmed state on refusal and provide safe recovery.
- Acceptance · AC-321, AC-322.

### AC-321 — Task Board permitted outcome

- Status · Proposed.
- Related · FR-145, F-11-04.
- Given · an eligible user moves a Task to In Progress.
- When · The eligible operation is requested.
- Then · record the confirmed status once.

### AC-322 — Task Board guarded outcome

- Status · Proposed.
- Related · FR-145, F-11-04.
- Given · the revision is stale.
- When · The operation or view is requested.
- Then · restore confirmed position and offer refresh.

## F-11-05 — Task Priority

### FR-146 — Task Priority

- Status · Proposed.
- Feature · F-11-05.
- Sources · PD-020, PD-026, STD-019, STD-021.
- Actor · Authorized user or eligible system process.
- Preconditions · Valid session where applicable, current action-specific grant and eligible record state.
- Requirement · Support localized priority labels with stable identifiers and explicit change history.
- Authorization · `tasks.update` with applicable data scope and independent related-record checks.
- Rules · BR-095.
- Questions · None specific.
- Outcome · Preserve confirmed state on refusal and provide safe recovery.
- Acceptance · AC-323, AC-324.

### AC-323 — Task Priority permitted outcome

- Status · Proposed.
- Related · FR-146, F-11-05.
- Given · an authorized editor changes priority.
- When · The eligible operation is requested.
- Then · retain the prior value in history.

### AC-324 — Task Priority guarded outcome

- Status · Proposed.
- Related · FR-146, F-11-05.
- Given · an invalid priority is submitted.
- When · The operation or view is requested.
- Then · reject the value inline.

## F-11-06 — Due Date

### FR-147 — Due Date

- Status · Proposed.
- Feature · F-11-06.
- Sources · PD-020, PD-026, STD-019, STD-021.
- Actor · Authorized user or eligible system process.
- Preconditions · Valid session where applicable, current action-specific grant and eligible record state.
- Requirement · Use optional date-only due dates and derived overdue indicators without changing lifecycle.
- Authorization · `tasks.update` with applicable data scope and independent related-record checks.
- Rules · BR-095.
- Questions · OQ-096.
- Outcome · Preserve confirmed state on refusal and provide safe recovery.
- Acceptance · AC-325, AC-326.

### AC-325 — Due Date permitted outcome

- Status · Proposed.
- Related · FR-147, F-11-06.
- Given · a Task passes its due date.
- When · The eligible operation is requested.
- Then · show overdue in the applicable local date.

### AC-326 — Due Date guarded outcome

- Status · Proposed.
- Related · FR-147, F-11-06.
- Given · an invalid date is entered.
- When · The operation or view is requested.
- Then · retain input and request correction.

## F-11-07 — Assignment

### FR-148 — Assignment

- Status · Proposed.
- Feature · F-11-07.
- Sources · PD-020, PD-026, STD-019, STD-021.
- Actor · Authorized user or eligible system process.
- Preconditions · Valid session where applicable, current action-specific grant and eligible record state.
- Requirement · Require one eligible accountable owner and allow one optional independent execution assignee. Recheck delegation and retain assignment history.
- Authorization · `tasks.assign` with applicable data scope and independent related-record checks.
- Rules · BR-095.
- Questions · OQ-097.
- Outcome · Preserve confirmed state on refusal and provide safe recovery.
- Acceptance · AC-327, AC-328.

### AC-327 — Assignment permitted outcome

- Status · Proposed.
- Related · FR-148, F-11-07.
- Given · a manager reassigns eligible work.
- When · The eligible operation is requested.
- Then · record actor and destination.
- Review scenario · Given A Task has an eligible owner and one assignee, when An authorized user reassigns execution, then Preserve ownership and assignment history without granting unrelated access.


### AC-328 — Assignment guarded outcome

- Status · Proposed.
- Related · FR-148, F-11-07.
- Given · the destination is inactive.
- When · The operation or view is requested.
- Then · reject reassignment and flag remediation.

## F-11-08 — Task Status

### FR-149 — Task Status

- Status · Proposed.
- Feature · F-11-08.
- Sources · PD-020, PD-026, STD-019, STD-021.
- Actor · Authorized user or eligible system process.
- Preconditions · Valid session where applicable, current action-specific grant and eligible record state.
- Requirement · Support To Do, In Progress, Completed and Cancelled. Reopening requires authority and history. Overdue is derived.
- Authorization · `tasks.update` with applicable data scope and independent related-record checks.
- Rules · BR-095.
- Questions · OQ-097.
- Outcome · Preserve confirmed state on refusal and provide safe recovery.
- Acceptance · AC-329, AC-330.

### AC-329 — Task Status permitted outcome

- Status · Proposed.
- Related · FR-149, F-11-08.
- Given · an authorized assignee completes work.
- When · The eligible operation is requested.
- Then · record completion and timestamp.

### AC-330 — Task Status guarded outcome

- Status · Proposed.
- Related · FR-149, F-11-08.
- Given · a cancelled Task is moved without authority.
- When · The operation or view is requested.
- Then · preserve state and deny safely.

## F-11-09 — Recurring Tasks

### FR-150 — Recurring Tasks

- Status · Proposed.
- Feature · F-11-09.
- Sources · PD-020, PD-026, STD-019, STD-021.
- Actor · Authorized user or eligible system process.
- Preconditions · Valid session where applicable, current action-specific grant and eligible record state.
- Requirement · Represent a stable series and distinct occurrences. Support daily, weekly, monthly and yearly intervals, end dates or counts, and scoped edits or skips.
- Authorization · `tasks.manage_recurrence` with applicable data scope and independent related-record checks.
- Rules · BR-096.
- Questions · OQ-095.
- Outcome · Preserve confirmed state on refusal and provide safe recovery.
- Acceptance · AC-331, AC-332.

### AC-331 — Recurring Tasks permitted outcome

- Status · Proposed.
- Related · FR-150, F-11-09.
- Given · one occurrence is completed.
- When · The eligible operation is requested.
- Then · retain the series and other occurrences.
- Review scenario · Given A monthly series targets day 31, when The next month has fewer days, then Use its last valid day and retain day 31 as the original pattern for subsequent months.


### AC-332 — Recurring Tasks guarded outcome

- Status · Proposed.
- Related · FR-150, F-11-09.
- Given · a retry requests the same occurrence.
- When · The operation or view is requested.
- Then · return the existing outcome without duplication.

## F-11-10 — Task Reminders

### FR-151 — Task Reminders

- Status · Proposed.
- Feature · F-11-10.
- Sources · PD-020, PD-026, STD-019, STD-021.
- Actor · Authorized user or eligible system process.
- Preconditions · Valid session where applicable, current action-specific grant and eligible record state.
- Requirement · Associate eligible reminders with Task dates and recipients. Reschedule or cancel on date and status changes.
- Authorization · `tasks.manage_reminders` with applicable data scope and independent related-record checks.
- Rules · BR-096.
- Questions · OQ-098.
- Outcome · Preserve confirmed state on refusal and provide safe recovery.
- Acceptance · AC-333, AC-334.

### AC-333 — Task Reminders permitted outcome

- Status · Proposed.
- Related · FR-151, F-11-10.
- Given · a Task due date changes.
- When · The eligible operation is requested.
- Then · re-evaluate the pending reminder once.
- Review scenario · Given A missed reminder remains relevant and its recipient is still eligible, when Recovery is requested, then Permit limited recovery without duplicate delivery; suppress cancelled or expired reminders.


### AC-334 — Task Reminders guarded outcome

- Status · Proposed.
- Related · FR-151, F-11-10.
- Given · a completed Task has a pending reminder.
- When · The operation or view is requested.
- Then · suppress further delivery.

## F-11-11 — Calls

### FR-152 — Calls

- Status · Proposed.
- Feature · F-11-11.
- Sources · PD-020, PD-026, STD-019, STD-021.
- Actor · Authorized user or eligible system process.
- Preconditions · Valid session where applicable, current action-specific grant and eligible record state.
- Requirement · Record planned or completed calls with actor, time, duration where applicable, outcome and authorized notes.
- Authorization · `activities.manage` with applicable data scope and independent related-record checks.
- Rules · BR-098.
- Questions · None specific.
- Outcome · Preserve confirmed state on refusal and provide safe recovery.
- Acceptance · AC-335, AC-336.

### AC-335 — Calls permitted outcome

- Status · Proposed.
- Related · FR-152, F-11-11.
- Given · a call is completed.
- When · The eligible operation is requested.
- Then · record one attributed activity.

### AC-336 — Calls guarded outcome

- Status · Proposed.
- Related · FR-152, F-11-11.
- Given · a related Contact is restricted.
- When · The operation or view is requested.
- Then · hide the link and deny unauthorized association.

## F-11-12 — Meetings

### FR-153 — Meetings

- Status · Proposed.
- Feature · F-11-12.
- Sources · PD-020, PD-026, STD-019, STD-021.
- Actor · Authorized user or eligible system process.
- Preconditions · Valid session where applicable, current action-specific grant and eligible record state.
- Requirement · Record planned meetings with start, end, participants, optional location or link, outcome and cancellation history.
- Authorization · `activities.manage` with applicable data scope and independent related-record checks.
- Rules · BR-098.
- Questions · OQ-096.
- Outcome · Preserve confirmed state on refusal and provide safe recovery.
- Acceptance · AC-337, AC-338.

### AC-337 — Meetings permitted outcome

- Status · Proposed.
- Related · FR-153, F-11-12.
- Given · a valid meeting is rescheduled.
- When · The eligible operation is requested.
- Then · preserve attribution and update the Calendar view.

### AC-338 — Meetings guarded outcome

- Status · Proposed.
- Related · FR-153, F-11-12.
- Given · end precedes start.
- When · The operation or view is requested.
- Then · reject the change inline.

## F-11-13 — Activity Timeline

### FR-154 — Activity Timeline

- Status · Proposed.
- Feature · F-11-13.
- Sources · PD-020, PD-026, STD-019, STD-021.
- Actor · Authorized user or eligible system process.
- Preconditions · Valid session where applicable, current action-specific grant and eligible record state.
- Requirement · Show permission-filtered business activities, notes and relevant events chronologically with pagination. Deduplicate by event identity.
- Authorization · `activities.view` with applicable data scope and independent related-record checks.
- Rules · BR-098.
- Questions · None specific.
- Outcome · Preserve confirmed state on refusal and provide safe recovery.
- Acceptance · AC-339, AC-340.

### AC-339 — Activity Timeline permitted outcome

- Status · Proposed.
- Related · FR-154, F-11-13.
- Given · a meeting is displayed on a Timeline.
- When · The eligible operation is requested.
- Then · show one attributed entry.

### AC-340 — Activity Timeline guarded outcome

- Status · Proposed.
- Related · FR-154, F-11-13.
- Given · a security audit event is requested.
- When · The operation or view is requested.
- Then · exclude restricted audit details.

## F-11-14 — Related CRM Records

### FR-155 — Related CRM Records

- Status · Proposed.
- Feature · F-11-14.
- Sources · PD-020, PD-026, STD-019, STD-021.
- Actor · Authorized user or eligible system process.
- Preconditions · Valid session where applicable, current action-specific grant and eligible record state.
- Requirement · Link Tasks and activities to eligible Contacts, Companies, Leads, Deals, Quotes or Orders under independent authorization.
- Authorization · `activities.manage` with applicable data scope and independent related-record checks.
- Rules · BR-098.
- Questions · None specific.
- Outcome · Preserve confirmed state on refusal and provide safe recovery.
- Acceptance · AC-341, AC-342.

### AC-341 — Related CRM Records permitted outcome

- Status · Proposed.
- Related · FR-155, F-11-14.
- Given · a user links a permitted Deal.
- When · The eligible operation is requested.
- Then · retain the attributed relationship.

### AC-342 — Related CRM Records guarded outcome

- Status · Proposed.
- Related · FR-155, F-11-14.
- Given · the Deal is archived or restricted.
- When · The operation or view is requested.
- Then · refuse new association without exposing details.

## F-12-01 — Gregorian Calendar

### FR-156 — Gregorian Calendar

- Status · Proposed.
- Feature · F-12-01.
- Sources · PD-020, PD-026, STD-019, STD-021.
- Actor · Authorized user or eligible system process.
- Preconditions · Valid session where applicable, current action-specific grant and eligible record state.
- Requirement · Present canonical events using Gregorian dates and the selected display timezone.
- Authorization · `calendar.view` with applicable data scope and independent related-record checks.
- Rules · BR-097.
- Questions · None specific.
- Outcome · Preserve confirmed state on refusal and provide safe recovery.
- Acceptance · AC-343, AC-344.

### AC-343 — Gregorian Calendar permitted outcome

- Status · Proposed.
- Related · FR-156, F-12-01.
- Given · a user switches to Gregorian.
- When · The eligible operation is requested.
- Then · show the same event identities.

### AC-344 — Gregorian Calendar guarded outcome

- Status · Proposed.
- Related · FR-156, F-12-01.
- Given · a date is invalid.
- When · The operation or view is requested.
- Then · reject the date without shifting events.

## F-12-02 — Jalali Calendar

### FR-157 — Jalali Calendar

- Status · Proposed.
- Feature · F-12-02.
- Sources · PD-020, PD-026, STD-019, STD-021.
- Actor · Authorized user or eligible system process.
- Preconditions · Valid session where applicable, current action-specific grant and eligible record state.
- Requirement · Present the same events in Jalali with locale-aware dates and navigation. Preserve date-only meaning.
- Authorization · `calendar.view` with applicable data scope and independent related-record checks.
- Rules · BR-097.
- Questions · OQ-096.
- Outcome · Preserve confirmed state on refusal and provide safe recovery.
- Acceptance · AC-345, AC-346.

### AC-345 — Jalali Calendar permitted outcome

- Status · Proposed.
- Related · FR-157, F-12-02.
- Given · a user switches to Jalali.
- When · The eligible operation is requested.
- Then · show equivalent dates for the same events.

### AC-346 — Jalali Calendar guarded outcome

- Status · Proposed.
- Related · FR-157, F-12-02.
- Given · a Jalali date is invalid.
- When · The operation or view is requested.
- Then · request a valid date without conversion guesswork.

## F-12-03 — Month View

### FR-158 — Month View

- Status · Proposed.
- Feature · F-12-03.
- Sources · PD-020, PD-026, STD-019, STD-021.
- Actor · Authorized user or eligible system process.
- Preconditions · Valid session where applicable, current action-specific grant and eligible record state.
- Requirement · Display a scoped month interval with navigation, today, event summaries and accessible overflow.
- Authorization · `calendar.view` with applicable data scope and independent related-record checks.
- Rules · BR-097.
- Questions · None specific.
- Outcome · Preserve confirmed state on refusal and provide safe recovery.
- Acceptance · AC-347, AC-348.

### AC-347 — Month View permitted outcome

- Status · Proposed.
- Related · FR-158, F-12-03.
- Given · a user opens the next month.
- When · The eligible operation is requested.
- Then · show events intersecting that month.

### AC-348 — Month View guarded outcome

- Status · Proposed.
- Related · FR-158, F-12-03.
- Given · a restricted event overlaps the month.
- When · The operation or view is requested.
- Then · omit its details and count.

## F-12-04 — Week View

### FR-159 — Week View

- Status · Proposed.
- Feature · F-12-04.
- Sources · PD-020, PD-026, STD-019, STD-021.
- Actor · Authorized user or eligible system process.
- Preconditions · Valid session where applicable, current action-specific grant and eligible record state.
- Requirement · Display the selected week using regional week start and timezone with accessible overlapping events.
- Authorization · `calendar.view` with applicable data scope and independent related-record checks.
- Rules · BR-097.
- Questions · None specific.
- Outcome · Preserve confirmed state on refusal and provide safe recovery.
- Acceptance · AC-349, AC-350.

### AC-349 — Week View permitted outcome

- Status · Proposed.
- Related · FR-159, F-12-04.
- Given · a user changes week start.
- When · The eligible operation is requested.
- Then · recalculate the displayed interval.

### AC-350 — Week View guarded outcome

- Status · Proposed.
- Related · FR-159, F-12-04.
- Given · two events overlap.
- When · The operation or view is requested.
- Then · keep both accessible with distinct labels.

## F-12-05 — Day View

### FR-160 — Day View

- Status · Proposed.
- Feature · F-12-05.
- Sources · PD-020, PD-026, STD-019, STD-021.
- Actor · Authorized user or eligible system process.
- Preconditions · Valid session where applicable, current action-specific grant and eligible record state.
- Requirement · Show timed and all-day events for the selected local day with keyboard navigation.
- Authorization · `calendar.view` with applicable data scope and independent related-record checks.
- Rules · BR-097.
- Questions · None specific.
- Outcome · Preserve confirmed state on refusal and provide safe recovery.
- Acceptance · AC-351, AC-352.

### AC-351 — Day View permitted outcome

- Status · Proposed.
- Related · FR-160, F-12-05.
- Given · an event crosses midnight.
- When · The eligible operation is requested.
- Then · show its intersecting portions on each day.

### AC-352 — Day View guarded outcome

- Status · Proposed.
- Related · FR-160, F-12-05.
- Given · an event is restricted.
- When · The operation or view is requested.
- Then · exclude it from the view.

## F-12-06 — Agenda View

### FR-161 — Agenda View

- Status · Proposed.
- Feature · F-12-06.
- Sources · PD-020, PD-026, STD-019, STD-021.
- Actor · Authorized user or eligible system process.
- Preconditions · Valid session where applicable, current action-specific grant and eligible record state.
- Requirement · List permitted events chronologically with date grouping, incremental loading and clear all-day labels.
- Authorization · `calendar.view` with applicable data scope and independent related-record checks.
- Rules · BR-097.
- Questions · None specific.
- Outcome · Preserve confirmed state on refusal and provide safe recovery.
- Acceptance · AC-353, AC-354.

### AC-353 — Agenda View permitted outcome

- Status · Proposed.
- Related · FR-161, F-12-06.
- Given · a user loads the next interval.
- When · The eligible operation is requested.
- Then · append eligible events without duplicates.

### AC-354 — Agenda View guarded outcome

- Status · Proposed.
- Related · FR-161, F-12-06.
- Given · a request fails.
- When · The operation or view is requested.
- Then · retain the current list and offer retry.

## F-12-07 — Create / Edit Events

### FR-162 — Create / Edit Events

- Status · Proposed.
- Feature · F-12-07.
- Sources · PD-020, PD-026, STD-019, STD-021.
- Actor · Authorized user or eligible system process.
- Preconditions · Valid session where applicable, current action-specific grant and eligible record state.
- Requirement · Create or edit authorized events with category, participants, local date or timed interval and related records. Validate end after start.
- Authorization · `calendar.manage` with applicable data scope and independent related-record checks.
- Rules · BR-097, BR-098.
- Questions · OQ-096.
- Outcome · Preserve confirmed state on refusal and provide safe recovery.
- Acceptance · AC-355, AC-356.

### AC-355 — Create / Edit Events permitted outcome

- Status · Proposed.
- Related · FR-162, F-12-07.
- Given · an editor saves a valid timed event.
- When · The eligible operation is requested.
- Then · record the confirmed interval once.

### AC-356 — Create / Edit Events guarded outcome

- Status · Proposed.
- Related · FR-162, F-12-07.
- Given · a participant is ineligible.
- When · The operation or view is requested.
- Then · reject the association and preserve valid input.

## F-12-08 — Drag & Drop Events

### FR-163 — Drag & Drop Events

- Status · Proposed.
- Feature · F-12-08.
- Sources · PD-020, PD-026, STD-019, STD-021.
- Actor · Authorized user or eligible system process.
- Preconditions · Valid session where applicable, current action-specific grant and eligible record state.
- Requirement · Move events using current authorization and interval guards. Preserve all-day dates and offer keyboard equivalents.
- Authorization · `calendar.manage` with applicable data scope and independent related-record checks.
- Rules · BR-097.
- Questions · OQ-096.
- Outcome · Preserve confirmed state on refusal and provide safe recovery.
- Acceptance · AC-357, AC-358.

### AC-357 — Drag & Drop Events permitted outcome

- Status · Proposed.
- Related · FR-163, F-12-08.
- Given · an event is moved to an eligible day.
- When · The eligible operation is requested.
- Then · confirm the new interval once.

### AC-358 — Drag & Drop Events guarded outcome

- Status · Proposed.
- Related · FR-163, F-12-08.
- Given · the update conflicts with a newer revision.
- When · The operation or view is requested.
- Then · restore the confirmed interval and request refresh.

## F-12-09 — Event Resizing

### FR-164 — Event Resizing

- Status · Proposed.
- Feature · F-12-09.
- Sources · PD-020, PD-026, STD-019, STD-021.
- Actor · Authorized user or eligible system process.
- Preconditions · Valid session where applicable, current action-specific grant and eligible record state.
- Requirement · Resize valid timed or multi-day intervals with explicit scope for recurring events and keyboard alternatives.
- Authorization · `calendar.manage` with applicable data scope and independent related-record checks.
- Rules · BR-097, BR-096.
- Questions · OQ-095, OQ-096.
- Outcome · Preserve confirmed state on refusal and provide safe recovery.
- Acceptance · AC-359, AC-360.

### AC-359 — Event Resizing permitted outcome

- Status · Proposed.
- Related · FR-164, F-12-09.
- Given · an editor extends an eligible event.
- When · The eligible operation is requested.
- Then · validate the new end and record the change.

### AC-360 — Event Resizing guarded outcome

- Status · Proposed.
- Related · FR-164, F-12-09.
- Given · the end is before the start.
- When · The operation or view is requested.
- Then · restore the confirmed interval.

## F-12-10 — Event Categories

### FR-165 — Event Categories

- Status · Proposed.
- Feature · F-12-10.
- Sources · PD-020, PD-026, STD-019, STD-021.
- Actor · Authorized user or eligible system process.
- Preconditions · Valid session where applicable, current action-specific grant and eligible record state.
- Requirement · Maintain stable localized categories with guarded deactivation and historical references.
- Authorization · `calendar.manage_categories` with applicable data scope and independent related-record checks.
- Rules · BR-098.
- Questions · OQ-098.
- Outcome · Preserve confirmed state on refusal and provide safe recovery.
- Acceptance · AC-361, AC-362.

### AC-361 — Event Categories permitted outcome

- Status · Proposed.
- Related · FR-165, F-12-10.
- Given · a category is deactivated.
- When · The eligible operation is requested.
- Then · preserve existing event labels and prevent new selection.

### AC-362 — Event Categories guarded outcome

- Status · Proposed.
- Related · FR-165, F-12-10.
- Given · an unauthorized user edits a category.
- When · The operation or view is requested.
- Then · deny without changing configuration.

## F-12-11 — Timezone Handling

### FR-166 — Timezone Handling

- Status · Proposed.
- Feature · F-12-11.
- Sources · PD-020, PD-026, STD-019, STD-021.
- Actor · Authorized user or eligible system process.
- Preconditions · Valid session where applicable, current action-specific grant and eligible record state.
- Requirement · Distinguish instants, local dates, display and recurrence zones. Resolve ambiguous or nonexistent local times explicitly.
- Authorization · `calendar.view` with applicable data scope and independent related-record checks.
- Rules · BR-097.
- Questions · OQ-096.
- Outcome · Preserve confirmed state on refusal and provide safe recovery.
- Acceptance · AC-363, AC-364.

### AC-363 — Timezone Handling permitted outcome

- Status · Proposed.
- Related · FR-166, F-12-11.
- Given · a user changes display timezone.
- When · The eligible operation is requested.
- Then · show the same timed instant in the new zone.
- Review scenario · Given A selected local time is ambiguous or nonexistent, when The user saves the event, then Require explicit selection of a valid time and do not silently shift it.


### AC-364 — Timezone Handling guarded outcome

- Status · Proposed.
- Related · FR-166, F-12-11.
- Given · a local time does not exist.
- When · The operation or view is requested.
- Then · request an explicit valid time.

## F-12-12 — Task & Meeting Integration

### FR-167 — Task & Meeting Integration

- Status · Proposed.
- Feature · F-12-12.
- Sources · PD-020, PD-026, STD-019, STD-021.
- Actor · Authorized user or eligible system process.
- Preconditions · Valid session where applicable, current action-specific grant and eligible record state.
- Requirement · Project due dates and existing meetings into Calendar without creating duplicate activities. Respect independent source access.
- Authorization · `calendar.view` with applicable data scope and independent related-record checks.
- Rules · BR-098, BR-095.
- Questions · OQ-098.
- Outcome · Preserve confirmed state on refusal and provide safe recovery.
- Acceptance · AC-365, AC-366.

### AC-365 — Task & Meeting Integration permitted outcome

- Status · Proposed.
- Related · FR-167, F-12-12.
- Given · a Meeting appears in Calendar.
- When · The eligible operation is requested.
- Then · link to the original Meeting identity.

### AC-366 — Task & Meeting Integration guarded outcome

- Status · Proposed.
- Related · FR-167, F-12-12.
- Given · a Task is inaccessible.
- When · The operation or view is requested.
- Then · omit its Calendar representation.

### AC-367 — Accessible temporal interaction verification

- Status · Proposed.
- Given · A keyboard user selects an eligible event.
- When · The applicable view or action is requested.
- Then · Announce the confirmed interval and restore focus.

## State transitions

### ST-060 — Start Task

- Status · Proposed.
- Source and target · To Do → In Progress.
- Actor and permission · Authorized actor with `tasks.update`.
- Guard · Current Task access.
- Effects · Preserve attributed history and refresh eligible views.
- Invalid or concurrent change · Preserve confirmed state, recheck access and revision, reconcile before retry.
- Audit and feedback · Attribute sensitive changes with redaction. Announce confirmed outcomes and retain actionable failures.
- Acceptance · AC-329.

### ST-061 — Complete Task

- Status · Proposed.
- Source and target · In Progress → Completed.
- Actor and permission · Authorized actor with `tasks.update`.
- Guard · Eligible assignee or authorized editor.
- Effects · Preserve attributed history and refresh eligible views.
- Invalid or concurrent change · Preserve confirmed state, recheck access and revision, reconcile before retry.
- Audit and feedback · Attribute sensitive changes with redaction. Announce confirmed outcomes and retain actionable failures.
- Acceptance · AC-329.

### ST-062 — Reopen Task

- Status · Proposed.
- Source and target · Completed → To Do.
- Actor and permission · Authorized actor with `tasks.update`.
- Guard · Explicit authority and retained completion history.
- Effects · Preserve attributed history and refresh eligible views.
- Invalid or concurrent change · Preserve confirmed state, recheck access and revision, reconcile before retry.
- Audit and feedback · Attribute sensitive changes with redaction. Announce confirmed outcomes and retain actionable failures.
- Acceptance · AC-329.

### ST-063 — Cancel Task

- Status · Proposed.
- Source and target · To Do → Cancelled.
- Actor and permission · Authorized actor with `tasks.update`.
- Guard · Reason and current authorization.
- Effects · Preserve attributed history and refresh eligible views.
- Invalid or concurrent change · Preserve confirmed state, recheck access and revision, reconcile before retry.
- Audit and feedback · Attribute sensitive changes with redaction. Announce confirmed outcomes and retain actionable failures.
- Acceptance · AC-329.

### ST-064 — Skip occurrence

- Status · Proposed.
- Source and target · Scheduled occurrence → Skipped occurrence.
- Actor and permission · Authorized actor with `tasks.manage_recurrence`.
- Guard · Explicit occurrence scope.
- Effects · Preserve attributed history and refresh eligible views.
- Invalid or concurrent change · Preserve confirmed state, recheck access and revision, reconcile before retry.
- Audit and feedback · Attribute sensitive changes with redaction. Announce confirmed outcomes and retain actionable failures.
- Acceptance · AC-331.

### ST-065 — Cancel Meeting

- Status · Proposed.
- Source and target · Planned Meeting → Cancelled Meeting.
- Actor and permission · Authorized actor with `activities.manage`.
- Guard · Current access and attributed reason.
- Effects · Preserve attributed history and refresh eligible views.
- Invalid or concurrent change · Preserve confirmed state, recheck access and revision, reconcile before retry.
- Audit and feedback · Attribute sensitive changes with redaction. Announce confirmed outcomes and retain actionable failures.
- Acceptance · AC-337.

## User stories and use cases

### US-031 — complete assigned work

- Status · Proposed.
- As Sales Representative, I want to complete assigned work so that eligible work is consistent.

### UC-031 — complete assigned work

- Status · Proposed.
- Actor · Sales Representative.
- Preconditions · Current permission and eligible scope.
- Main flow · Open My Tasks and complete an eligible occurrence.
- Result · One completion is recorded.
- Alternative · Preserve confirmed state and reconcile uncertain results.

### US-032 — review team work

- Status · Proposed.
- As Sales Manager, I want to review team work so that eligible work is consistent.

### UC-032 — review team work

- Status · Proposed.
- Actor · Sales Manager.
- Preconditions · Current permission and eligible scope.
- Main flow · Select an eligible team and inspect overdue work.
- Result · Only permitted Tasks are counted.
- Alternative · Preserve confirmed state and reconcile uncertain results.

## Edge cases

### EC-049 — Concurrent assignment

- Status · Proposed.
- Expected · Preserve the current owner and reject stale delegation.
- Recovery · Refresh eligible state and retain valid input.

### EC-050 — Month-end recurrence

- Status · Proposed.
- Expected · Apply the reviewed series policy without duplicate occurrences.
- Recovery · Refresh eligible state and retain valid input.

### EC-051 — Timezone change

- Status · Proposed.
- Expected · Preserve date-only values and timed instants.
- Recovery · Refresh eligible state and retain valid input.

### EC-052 — Lost move response

- Status · Proposed.
- Expected · Reconcile the current interval before retry.
- Recovery · Refresh eligible state and retain valid input.

## Final approved policy integration

PD-027 records the approved product boundaries. The following policies govern the related detailed proposals. Technical decisions and individual requirement approvals remain separate.

- [OQ-095](open-questions.md) — When a recurring monthly occurrence targets a nonexistent day, adjust that occurrence to the last valid day of the month.

- [OQ-096](open-questions.md) — When a local time is ambiguous or nonexistent, require explicit selection of a valid time.

- [OQ-097](open-questions.md) — A Task may have one optional execution assignee.

- [OQ-098](open-questions.md) — Support limited recovery of missed reminders that remain valid.
