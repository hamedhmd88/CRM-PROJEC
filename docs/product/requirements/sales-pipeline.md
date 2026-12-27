# Sales pipeline requirements

Phase 02.4 policies are approved under PD-025. Detailed requirements remain subject to individual review. Shared rules, workflow, state transitions and cross-module dependencies are owned by [Sales lifecycle](sales-lifecycle.md). Authorization follows [Organization and access](organization-and-access.md). Feature identifiers and names follow the [catalog](../feature-catalog.md).

## Configuration and interaction

A Pipeline has a stable identity, name, availability, optional team applicability, ordered Stages and validation rules. Stage identities survive renaming and reordering. Categories are Open, Won and Lost. An active Pipeline requires at least one Open Stage, exactly one Won Stage and exactly one Lost Stage. Terminal stages invoke the same closure or reopening guards as Deal actions.

A move validates current Deal access, destination eligibility, required fields and revision. Cross-Pipeline transfer requires independent source and destination authority and an explicit destination Stage. Preserve history and update the effective probability according to the reviewed policy. Archive must resolve active dependencies and retain historical references. Restoring a Stage or Pipeline requires valid configuration.

The Kanban board shows permission-filtered cards and counts. Text labels accompany semantic colors. Pointer and keyboard actions use the same validation, confirmation and recovery rules. A failed or cancelled move restores the confirmed position and never records a successful transition. Use derived card ordering. Persistent manual card ordering is outside initial scope.

## F-07-01 — Multiple Pipelines

### FR-094

- Status · Proposed.
- Actor · Authorized sales user or configuration steward, subject to the operation-specific grant.
- Preconditions · Current permission and eligible scope, valid record state and applicable shared guards.
- Sources · PD-020, PD-023, PD-024, PD-025, STD-019, STD-021.
- Authorization · pipelines.view with current resource and related-record scope.
- Outcome · Confirm eligible changes or return a safe, actionable refusal.
- Requirement · The system MUST support the following behavior. Manage multiple active or archived Pipelines with stable identity, name, description, order, default preference and optional team applicability. Require separate configuration grants. Visibility never grants Deal access. Archive and restore only after dependency checks.
- Rules · BR-057, BR-058, BR-041.
- Decisions · OQ-060, OQ-061, OQ-064. See [open questions](open-questions.md).
- Acceptance · AC-197, AC-198.

### AC-197

- Related · FR-094.

- Status · Proposed.
- Given · An authorized administrator creates a valid Pipeline.
- When · The configuration is confirmed.
- Then · Create an active Pipeline with valid stages under the proposed policy.

### AC-198

- Related · FR-094.

- Status · Proposed.
- Given · A user can view the Pipeline but not its Deals.
- When · The board is opened.
- Then · Return no restricted Deal data.

## F-07-02 — Custom Stages

### FR-095

- Status · Proposed.
- Actor · Authorized sales user or configuration steward, subject to the operation-specific grant.
- Preconditions · Current permission and eligible scope, valid record state and applicable shared guards.
- Sources · PD-020, PD-023, PD-024, PD-025, STD-019, STD-021.
- Authorization · pipelines.manage_stages with current resource and related-record scope.
- Outcome · Confirm eligible changes or return a safe, actionable refusal.
- Requirement · The system MUST support the following behavior. Define stable Stage identity, name, order, category, default probability, color, entry requirements and active status. Active Pipelines require at least one Open Stage, exactly one Won Stage and exactly one Lost Stage. Reject invalid configurations and preserve historical references.
- Rules · BR-058, BR-057, BR-059.
- Decisions · OQ-061, OQ-064. See [open questions](open-questions.md).
- Acceptance · AC-199, AC-200.

### AC-199

- Related · FR-095.

- Status · Proposed.
- Given · A Pipeline has valid terminal categories.
- When · An authorized editor adds an Open Stage.
- Then · Record a stable Stage identity.

### AC-200

- Related · FR-095.

- Status · Proposed.
- Given · A configuration removes the only required Won Stage.
- When · The editor saves.
- Then · Reject the invalid configuration.

## F-07-03 — Kanban Board

### FR-096

- Status · Proposed.
- Actor · Authorized sales user or configuration steward, subject to the operation-specific grant.
- Preconditions · Current permission and eligible scope, valid record state and applicable shared guards.
- Sources · PD-020, PD-023, PD-024, PD-025, STD-019, STD-021.
- Authorization · pipelines.view and deals.view with current resource and related-record scope.
- Outcome · Confirm eligible changes or return a safe, actionable refusal.
- Requirement · The system MUST support the following behavior. Present permitted Deals by ordered Stage with scoped counts and currency-separated totals. Support filters, search, loading, empty, restricted and failed states, responsive navigation and keyboard alternatives. Distinguish filtered totals from authorized full totals.
- Rules · BR-057, BR-061, BR-041.
- Decisions · OQ-065, OQ-066. See [open questions](open-questions.md).
- Acceptance · AC-201, AC-202.

### AC-201

- Related · FR-096.

- Status · Proposed.
- Given · A board contains authorized and restricted Deals.
- When · The viewer filters by owner.
- Then · Show only authorized matching cards and clearly scoped totals.

### AC-202

- Related · FR-096.

- Status · Proposed.
- Given · A board request fails.
- When · The viewer opens the board.
- Then · Show an error and retry guidance without claiming an empty Pipeline.

## F-07-04 — Drag & Drop Deals

### FR-097

- Status · Proposed.
- Actor · Authorized sales user or configuration steward, subject to the operation-specific grant.
- Preconditions · Current permission and eligible scope, valid record state and applicable shared guards.
- Sources · PD-020, PD-023, PD-024, PD-025, STD-019, STD-021.
- Authorization · deals.move_stage with current resource and related-record scope.
- Outcome · Confirm eligible changes or return a safe, actionable refusal.
- Requirement · The system MUST support the following behavior. Allow eligible pointer movement between Stages using the same current authorization and guards as keyboard movement. Highlight eligible targets without continuous Toasts. Collect required closure fields before commitment. Show pending, confirmed, rejected and uncertain outcomes distinctly.
- Rules · BR-059, BR-063, BR-064.
- Decisions · OQ-062, OQ-065, OQ-068. See [open questions](open-questions.md).
- Acceptance · AC-203, AC-204.

### AC-203

- Related · FR-097.

- Status · Proposed.
- Given · An authorized actor drags an Open Deal to an eligible Open Stage.
- When · The server confirms movement.
- Then · Record one transition and update the board.

### AC-204

- Related · FR-097.

- Status · Proposed.
- Given · A target fails validation or permission is revoked.
- When · The card is dropped.
- Then · Reject movement and reconcile the displayed position without a successful history event.

## F-07-05 — Stage Reordering

### FR-098

- Status · Proposed.
- Actor · Authorized sales user or configuration steward, subject to the operation-specific grant.
- Preconditions · Current permission and eligible scope, valid record state and applicable shared guards.
- Sources · PD-020, PD-023, PD-024, PD-025, STD-019, STD-021.
- Authorization · pipelines.reorder_stages with current resource and related-record scope.
- Outcome · Confirm eligible changes or return a safe, actionable refusal.
- Requirement · The system MUST support the following behavior. Reorder Stages with explicit configuration authority, stable identity and valid terminal ordering. Reject stale conflicting orders. Reordering MUST NOT move Deals, change outcomes, ownership or probability, or create Stage transitions. Support keyboard reordering.
- Rules · BR-058, BR-063, BR-064.
- Decisions · OQ-064. See [open questions](open-questions.md).
- Acceptance · AC-205, AC-206.

### AC-205

- Related · FR-098.

- Status · Proposed.
- Given · An authorized editor changes Stage order.
- When · The order is confirmed.
- Then · Display the new order with unchanged Stage identities.

### AC-206

- Related · FR-098.

- Status · Proposed.
- Given · Another editor has changed the order.
- When · A stale order is submitted.
- Then · Reject the conflict and show current ordering.

## F-07-06 — Stage Probability

### FR-099

- Status · Proposed.
- Actor · Authorized sales user or configuration steward, subject to the operation-specific grant.
- Preconditions · Current permission and eligible scope, valid record state and applicable shared guards.
- Sources · PD-020, PD-023, PD-024, PD-025, STD-019, STD-021.
- Authorization · pipelines.manage_probability with current resource and related-record scope.
- Outcome · Confirm eligible changes or return a safe, actionable refusal.
- Requirement · The system MUST support the following behavior. Configure Stage default probabilities with proposed 0–100 bounds and terminal values of 100 for Won and 0 for Lost. Distinguish defaults from effective Deal overrides. Apply new defaults to subsequent entries; preserve existing values and overrides under OQ-063. Later override behavior remains open under OQ-071.
- Rules · BR-052, BR-058, BR-064.
- Decisions · OQ-055, OQ-063. See [open questions](open-questions.md).
- Acceptance · AC-207, AC-208.

### AC-207

- Related · FR-099.

- Status · Proposed.
- Given · An Open Stage has a valid default probability.
- When · An authorized editor changes the default.
- Then · Apply the reviewed policy without silently rewriting historical values.

### AC-208

- Related · FR-099.

- Status · Proposed.
- Given · A terminal Won Stage is assigned 20.
- When · The change is submitted.
- Then · Reject the invalid configuration.

## F-07-07 — Stage Validation

### FR-100

- Status · Proposed.
- Actor · Authorized sales user or configuration steward, subject to the operation-specific grant.
- Preconditions · Current permission and eligible scope, valid record state and applicable shared guards.
- Sources · PD-020, PD-023, PD-024, PD-025, STD-019, STD-021.
- Authorization · pipelines.manage_validation and deals.move_stage with current resource and related-record scope.
- Outcome · Confirm eligible changes or return a safe, actionable refusal.
- Requirement · The system MUST support the following behavior. Validate Stage entry and outcome guards using current rules and authorization. Support reviewed required fields such as owner, customer, value, currency, date and Lost Reason. Allow forward, backward and skipped movements when authorized and destination guards pass. Cross-Pipeline transfer requires a chosen destination Stage and confirmation.
- Rules · BR-059, BR-056, BR-063.
- Decisions · OQ-062, OQ-068. See [open questions](open-questions.md).
- Acceptance · AC-209, AC-210.

### AC-209

- Related · FR-100.

- Status · Proposed.
- Given · A Deal meets destination Stage requirements.
- When · An authorized actor requests a move.
- Then · Record one valid transition.

### AC-210

- Related · FR-100.

- Status · Proposed.
- Given · The destination requires a Lost Reason and none is supplied.
- When · The actor requests closure.
- Then · Reject the move and request the missing information.

## F-07-08 — Pipeline Settings

### FR-101

- Status · Proposed.
- Actor · Authorized sales user or configuration steward, subject to the operation-specific grant.
- Preconditions · Current permission and eligible scope, valid record state and applicable shared guards.
- Sources · PD-020, PD-023, PD-024, PD-025, STD-019, STD-021.
- Authorization · pipelines.update with current resource and related-record scope.
- Outcome · Confirm eligible changes or return a safe, actionable refusal.
- Requirement · The system MUST support the following behavior. Manage Pipeline identity, ordering, availability, default, team applicability, Stage configuration, validation, colors and lifecycle under explicit grants. Confirm high-impact changes and preserve configuration history. Resolve active dependencies and defaults before archival.
- Rules · BR-057, BR-058, BR-060, BR-064.
- Decisions · OQ-060, OQ-064. See [open questions](open-questions.md).
- Acceptance · AC-211, AC-212.

### AC-211

- Related · FR-101.

- Status · Proposed.
- Given · An authorized actor archives an unused nondefault Pipeline.
- When · The guards pass.
- Then · Archive it without deleting historical references.

### AC-212

- Related · FR-101.

- Status · Proposed.
- Given · A Pipeline contains active Deals.
- When · Archive is requested without a migration.
- Then · Block archival and require explicit resolution.

## F-07-09 — Stage Colors

### FR-102

- Status · Proposed.
- Actor · Authorized sales user or configuration steward, subject to the operation-specific grant.
- Preconditions · Current permission and eligible scope, valid record state and applicable shared guards.
- Sources · PD-020, PD-023, PD-024, PD-025, STD-019, STD-021.
- Authorization · pipelines.view with current resource and related-record scope.
- Outcome · Confirm eligible changes or return a safe, actionable refusal.
- Requirement · The system MUST support the following behavior. Allow Stage differentiation using shared semantic design references with accessible labels and contrast across themes. Stage colors must not redefine success, warning or error semantics. Do not rely on color alone.
- Rules · BR-058, BR-064.
- Decisions · None specific. See [open questions](open-questions.md).
- Acceptance · AC-213, AC-214.

### AC-213

- Related · FR-102.

- Status · Proposed.
- Given · An authorized editor selects an allowed Stage color reference.
- When · The board is displayed in Dark theme.
- Then · Show a readable label and distinguish the Stage without color alone.

### AC-214

- Related · FR-102.

- Status · Proposed.
- Given · A custom color conflicts with shared feedback semantics.
- When · The editor saves.
- Then · Reject the conflicting reference.

## F-07-10 — Deal Cards

### FR-103

- Status · Proposed.
- Actor · Authorized sales user or configuration steward, subject to the operation-specific grant.
- Preconditions · Current permission and eligible scope, valid record state and applicable shared guards.
- Sources · PD-020, PD-023, PD-024, PD-025, STD-019, STD-021.
- Authorization · deals.view with current resource and related-record scope.
- Outcome · Confirm eligible changes or return a safe, actionable refusal.
- Requirement · The system MUST support the following behavior. Show permitted card title, customer summary, value and currency, probability, owner, assignee, expected date and activity summary as authorized. Preserve readable long and bidirectional text and focus. Do not infer new priority attributes.
- Rules · BR-041, BR-053, BR-054, BR-064.
- Decisions · None specific. See [open questions](open-questions.md).
- Acceptance · AC-215, AC-216.

### AC-215

- Related · FR-103.

- Status · Proposed.
- Given · A card has a restricted Company.
- When · A viewer opens the board.
- Then · Show permitted Deal fields without Company details.

### AC-216

- Related · FR-103.

- Status · Proposed.
- Given · A card has a past expected date.
- When · It is displayed.
- Then · Show a textual overdue indicator without changing outcome.

## F-07-11 — Pipeline Filters

### FR-104

- Status · Proposed.
- Actor · Authorized sales user or configuration steward, subject to the operation-specific grant.
- Preconditions · Current permission and eligible scope, valid record state and applicable shared guards.
- Sources · PD-020, PD-023, PD-024, PD-025, STD-019, STD-021.
- Authorization · pipelines.view and deals.view with current resource and related-record scope.
- Outcome · Confirm eligible changes or return a safe, actionable refusal.
- Requirement · The system MUST support the following behavior. Filter the board by permitted pipeline, Stage, outcome, owner, assignee, team, customer, value, currency, probability, date, activity and search. Combine filters consistently, support reset and distinguish filtered totals from full authorized totals. Never expose inaccessible filter options.
- Rules · BR-041, BR-061, BR-064.
- Decisions · OQ-065, OQ-066. See [open questions](open-questions.md).
- Acceptance · AC-217, AC-218.

### AC-217

- Related · FR-104.

- Status · Proposed.
- Given · A board is filtered by owner and currency.
- When · The viewer applies both filters.
- Then · Show their intersection and label filtered totals.

### AC-218

- Related · FR-104.

- Status · Proposed.
- Given · No authorized records match.
- When · The viewer applies a filter.
- Then · Show a safe empty state without hidden counts.

## F-07-12 — Stage Transition History

### FR-105

- Status · Proposed.
- Actor · Authorized sales user or configuration steward, subject to the operation-specific grant.
- Preconditions · Current permission and eligible scope, valid record state and applicable shared guards.
- Sources · PD-020, PD-023, PD-024, PD-025, STD-019, STD-021.
- Authorization · deals.view_history with current resource and related-record scope.
- Outcome · Confirm eligible changes or return a safe, actionable refusal.
- Requirement · The system MUST support the following behavior. Review confirmed Stage transition history with source and destination pipelines and stages, actor, time, outcomes, probabilities, reason and origin where applicable. Preserve historical identity across renames and archives. Repeated visits remain distinct. Failed visual moves are not transitions.
- Rules · BR-064, BR-058, BR-059.
- Decisions · OQ-066. See [open questions](open-questions.md).
- Acceptance · AC-219, AC-220.

### AC-219

- Related · FR-105.

- Status · Proposed.
- Given · A Deal visits the same Stage twice.
- When · An authorized viewer opens history.
- Then · Show both confirmed visits with timestamps.

### AC-220

- Related · FR-105.

- Status · Proposed.
- Given · A drag was cancelled.
- When · History is requested.
- Then · No successful transition is recorded.

## F-07-13 — Keyboard-accessible Movement

### FR-106

- Status · Proposed.
- Actor · Authorized sales user or configuration steward, subject to the operation-specific grant.
- Preconditions · Current permission and eligible scope, valid record state and applicable shared guards.
- Sources · PD-020, PD-023, PD-024, PD-025, STD-019, STD-021.
- Authorization · deals.move_stage with current resource and related-record scope.
- Outcome · Confirm eligible changes or return a safe, actionable refusal.
- Requirement · The system MUST support the following behavior. Provide keyboard selection, destination choice, confirmation and cancellation equivalent to pointer movement. Preserve focus and announce eligible, pending, rejected and confirmed outcomes. Use the same server authorization and Stage guards. Support RTL, touch and reduced motion.
- Rules · BR-059, BR-063, BR-064.
- Decisions · OQ-062, OQ-065, OQ-068. See [open questions](open-questions.md).
- Acceptance · AC-221, AC-222.

### AC-221

- Related · FR-106.

- Status · Proposed.
- Given · A keyboard user selects an eligible Deal and destination.
- When · The user confirms Move to Stage.
- Then · Apply the same guarded transition and announce confirmation.

### AC-222

- Related · FR-106.

- Status · Proposed.
- Given · A destination is invalid.
- When · The user selects it.
- Then · Announce the reason safely and retain focus without movement.
