# Deals requirements

Phase 02.4 policies are approved under PD-025. Detailed requirements remain subject to individual review. Shared rules, workflow, state transitions and cross-module dependencies are owned by [Sales lifecycle](sales-lifecycle.md). Authorization follows [Organization and access](organization-and-access.md). Feature identifiers and names follow the [catalog](../feature-catalog.md).

## Information and workflow

A Deal has a title, accountable owner, optional independent assignee and team, Pipeline and Stage, customer links, optional product references, estimated value and currency, probability, expected close date, activities and outcome history. At least one valid Contact or Company is required. Each selected relationship requires independent eligibility. Preserve historical links when customer associations change.

Direct creation and Lead conversion use the same Deal guards. Value represents an estimate, and collected revenue remains a separate commercial measure. Use exact monetary semantics, an explicit currency and a probability in the 0–100 range. Stage defaults apply unless an authorized override is recorded. Keep expected date distinct from actual closure time.

Won and Lost are outcomes of an Open Deal. Lost requires a stable reason. Reopening requires explicit authority, a reason and a valid active Stage. Preserve prior outcomes and related commercial records. Archive preserves history and limits changes. Permanent deletion remains disabled pending retention and dependency decisions.

## F-06-01 — Deals List

### FR-080

- Status · Proposed.
- Actor · Authorized sales user or configuration steward, subject to the operation-specific grant.
- Preconditions · Current permission and eligible scope, valid record state and applicable shared guards.
- Sources · PD-020, PD-023, PD-024, PD-025, STD-019, STD-021.
- Authorization · deals.view with current resource and related-record scope.
- Outcome · Confirm eligible changes or return a safe, actionable refusal.
- Requirement · The system MUST support the following behavior. List authorized Deals with scoped search, sort, pagination, columns, selection and filters for pipeline, stage, outcome, owner, assignee, team, customer, value, currency, probability and expected date. Protect counts and totals.
- Rules · BR-041, BR-050, BR-061.
- Decisions · OQ-053. See [open questions](open-questions.md).
- Acceptance · AC-169, AC-170.

### AC-169

- Related · FR-080.

- Status · Proposed.
- Given · A viewer has access to two Deals.
- When · The viewer filters by pipeline and currency.
- Then · Return only matching authorized Deals and totals.

### AC-170

- Related · FR-080.

- Status · Proposed.
- Given · A viewer lacks Deal access.
- When · The list is requested.
- Then · Return no protected data or counts.

## F-06-02 — Deal Details

### FR-081

- Status · Proposed.
- Actor · Authorized sales user or configuration steward, subject to the operation-specific grant.
- Preconditions · Current permission and eligible scope, valid record state and applicable shared guards.
- Sources · PD-020, PD-023, PD-024, PD-025, STD-019, STD-021.
- Authorization · deals.view with current resource and related-record scope.
- Outcome · Confirm eligible changes or return a safe, actionable refusal.
- Requirement · The system MUST support the following behavior. Show permitted Deal identity, pipeline, stage, outcome, value, currency, probability, dates, ownership, customer and product links, activities and history. Authorize every related section independently.
- Rules · BR-041, BR-049, BR-054, BR-063.
- Decisions · OQ-053. See [open questions](open-questions.md).
- Acceptance · AC-171, AC-172.

### AC-171

- Related · FR-081.

- Status · Proposed.
- Given · A viewer may read a Deal but not its Quote.
- When · The viewer opens details.
- Then · Show permitted Deal data without restricted related details.

### AC-172

- Related · FR-081.

- Status · Proposed.
- Given · A Deal changes during editing.
- When · The user submits stale values.
- Then · Reject conflicting changes and preserve current data.

## F-06-03 — Create / Edit / Delete

### FR-082

- Status · Proposed.
- Actor · Authorized sales user or configuration steward, subject to the operation-specific grant.
- Preconditions · Current permission and eligible scope, valid record state and applicable shared guards.
- Sources · PD-020, PD-023, PD-024, PD-025, STD-019, STD-021.
- Authorization · deals.create with current resource and related-record scope.
- Outcome · Confirm eligible changes or return a safe, actionable refusal.
- Requirement · The system MUST support the following behavior. Support direct creation and creation from authorized conversion or customer context. Require title, owner, active pipeline and Open stage under OQ-055. Validate relationships and current grants. Support guarded editing and non-destructive archive; restrict deletion.
- Rules · BR-050, BR-056, BR-057, BR-063.
- Decisions · OQ-053, OQ-058. See [open questions](open-questions.md).
- Acceptance · AC-173, AC-174.

### AC-173

- Related · FR-082.

- Status · Proposed.
- Given · An actor has create authority and valid Open stage.
- When · The actor creates a direct Deal.
- Then · Create one Open Deal without requiring a source Lead.

### AC-174

- Related · FR-082.

- Status · Proposed.
- Given · A terminal stage is selected at creation.
- When · The actor submits.
- Then · Reject creation without an explicit closure workflow.

## F-06-04 — Deal Value

### FR-083

- Status · Proposed.
- Actor · Authorized sales user or configuration steward, subject to the operation-specific grant.
- Preconditions · Current permission and eligible scope, valid record state and applicable shared guards.
- Sources · PD-020, PD-023, PD-024, PD-025, STD-019, STD-021.
- Authorization · deals.update with current resource and related-record scope.
- Outcome · Confirm eligible changes or return a safe, actionable refusal.
- Requirement · The system MUST support the following behavior. Record an explicit estimated Deal Value and currency as the independent source of truth. Distinguish unknown from zero, reject negative values, preserve change history and closure value. Product references do not silently reprice Deals. Weighted value is an estimate.
- Rules · BR-051, BR-052, BR-061, BR-064.
- Decisions · OQ-054. See [open questions](open-questions.md).
- Acceptance · AC-175, AC-176.

### AC-175

- Related · FR-083.

- Status · Proposed.
- Given · A Deal has value 10000 in one currency.
- When · Effective probability is 20 percent.
- Then · Weighted value is 2000 in that currency.

### AC-176

- Related · FR-083.

- Status · Proposed.
- Given · A value is negative or currency is absent for a known value.
- When · The actor saves.
- Then · Reject the value without replacing the prior amount.

## F-06-05 — Probability

### FR-084

- Status · Proposed.
- Actor · Authorized sales user or configuration steward, subject to the operation-specific grant.
- Preconditions · Current permission and eligible scope, valid record state and applicable shared guards.
- Sources · PD-020, PD-023, PD-024, PD-025, STD-019, STD-021.
- Authorization · deals.override_probability with current resource and related-record scope.
- Outcome · Confirm eligible changes or return a safe, actionable refusal.
- Requirement · The system MUST support the following behavior. Use the Stage default on successful entry into a different Stage. An independently authorized reasoned override may follow. Preserve previous overrides in history. Failed transitions, reordering and configuration changes leave current probability unchanged. Validate 0–100 bounds. Won uses 100 and Lost uses 0 under OQ-055. Preserve history and distinguish probability from Lead Score.
- Rules · BR-052, BR-059, BR-064.
- Decisions · OQ-055, OQ-063, OQ-071. See [open questions](open-questions.md).
- Acceptance · AC-177, AC-178.

### AC-177

- Related · FR-084.

- Status · Proposed.
- Given · An Open Deal has a manual probability override.
- When · A different Stage is entered successfully.
- Then · Apply the destination default and retain the prior override in history.

### AC-178

- Related · FR-084.

- Status · Proposed.
- Given · A Stage move fails or is cancelled.
- When · The result is reconciled.
- Then · Preserve the previous effective probability.

## F-06-06 — Expected Closing Date

### FR-085

- Status · Proposed.
- Actor · Authorized sales user or configuration steward, subject to the operation-specific grant.
- Preconditions · Current permission and eligible scope, valid record state and applicable shared guards.
- Sources · PD-020, PD-023, PD-024, PD-025, STD-019, STD-021.
- Authorization · deals.update with current resource and related-record scope.
- Outcome · Confirm eligible changes or return a safe, actionable refusal.
- Requirement · The system MUST support the following behavior. Record optional expected close as a date-only value and actual closure separately. Show overdue indicators for past expected dates without closing the Deal. Localize presentation and preserve date meaning across time zones and stage changes.
- Rules · BR-053, BR-056.
- Decisions · OQ-056. See [open questions](open-questions.md).
- Acceptance · AC-179, AC-180.

### AC-179

- Related · FR-085.

- Status · Proposed.
- Given · An Open Deal has a past expected date.
- When · The viewer opens the Deal.
- Then · Show overdue without changing outcome.

### AC-180

- Related · FR-085.

- Status · Proposed.
- Given · A Stage changes.
- When · The movement completes.
- Then · Preserve the expected date.

## F-06-07 — Related Contacts & Companies

### FR-086

- Status · Proposed.
- Actor · Authorized sales user or configuration steward, subject to the operation-specific grant.
- Preconditions · Current permission and eligible scope, valid record state and applicable shared guards.
- Sources · PD-020, PD-023, PD-024, PD-025, STD-019, STD-021.
- Authorization · deals.update with current resource and related-record scope.
- Outcome · Confirm eligible changes or return a safe, actionable refusal.
- Requirement · The system MUST support the following behavior. Support a primary Contact, additional Contact links and optional Company with independent authorization. Preserve historical links and allow legitimate Contact–Company differences. Never rewrite Deal relationships when a Contact changes Company.
- Rules · BR-054, BR-041, BR-063.
- Decisions · OQ-053. See [open questions](open-questions.md).
- Acceptance · AC-181, AC-182.

### AC-181

- Related · FR-086.

- Status · Proposed.
- Given · A Contact changes its primary Company.
- When · A Deal referencing that Contact is reviewed.
- Then · Retain the Deal's historical customer links.

### AC-182

- Related · FR-086.

- Status · Proposed.
- Given · A destination Contact is inaccessible or archived.
- When · A new link is requested.
- Then · Reject the new link without exposing details.

## F-06-08 — Related Products

### FR-087

- Status · Proposed.
- Actor · Authorized sales user or configuration steward, subject to the operation-specific grant.
- Preconditions · Current permission and eligible scope, valid record state and applicable shared guards.
- Sources · PD-020, PD-023, PD-024, PD-025, STD-019, STD-021.
- Authorization · deals.manage_products with current resource and related-record scope.
- Outcome · Confirm eligible changes or return a safe, actionable refusal.
- Requirement · The system MUST support the following behavior. Associate eligible Products or Services with positive quantity and authorized price context where justified. Support removal and replacement with history. Keep estimates distinct from Quote and Order lines and do not silently reprice historical Deals.
- Rules · BR-055, BR-051, BR-063.
- Decisions · OQ-059. See [open questions](open-questions.md).
- Acceptance · AC-183, AC-184.

### AC-183

- Related · FR-087.

- Status · Proposed.
- Given · An eligible product is available.
- When · An authorized actor associates quantity two.
- Then · Record the reference and quantity without changing historical prices.
- Review scenario · Given A catalog price changes after a Deal reference was recorded, when The Deal is viewed, then Preserve the historical reference and do not reprice Deal Value.


### AC-184

- Related · FR-087.

- Status · Proposed.
- Given · A product becomes inactive before association.
- When · The actor saves.
- Then · Reject the new association and retain existing data.

## F-06-09 — Deal Owner

### FR-088

- Status · Proposed.
- Actor · Authorized sales user or configuration steward, subject to the operation-specific grant.
- Preconditions · Current permission and eligible scope, valid record state and applicable shared guards.
- Sources · PD-020, PD-023, PD-024, PD-025, STD-019, STD-021.
- Authorization · deals.assign with current resource and related-record scope.
- Outcome · Confirm eligible changes or return a safe, actionable refusal.
- Requirement · The system MUST support the following behavior. Maintain one eligible active Deal owner at assignment, an optional independent assignee and eligible team. Transfer requires source authority, destination validation and delegation. Preserve history and flag inactive owners for remediation. Pipeline access confers no ownership.
- Rules · BR-042, BR-041, BR-057.
- Decisions · OQ-047, OQ-067. See [open questions](open-questions.md).
- Acceptance · AC-185, AC-186.

### AC-185

- Related · FR-088.

- Status · Proposed.
- Given · An authorized actor selects an eligible new owner.
- When · The transfer is confirmed.
- Then · Record the new owner and preserve prior attribution.

### AC-186

- Related · FR-088.

- Status · Proposed.
- Given · The destination is outside delegation.
- When · Transfer is attempted.
- Then · Reject it without changing ownership.

## F-06-10 — Deal Activities

### FR-089

- Status · Proposed.
- Actor · Authorized sales user or configuration steward, subject to the operation-specific grant.
- Preconditions · Current permission and eligible scope, valid record state and applicable shared guards.
- Sources · PD-020, PD-023, PD-024, PD-025, STD-019, STD-021.
- Authorization · deals.view with current resource and related-record scope.
- Outcome · Confirm eligible changes or return a safe, actionable refusal.
- Requirement · The system MUST support the following behavior. Show independently authorized calls, meetings, tasks and relevant notes with last and next activity summaries. Preserve existing work when a Deal closes. Activity lifecycle remains with Phase 02.6.
- Rules · BR-041, BR-056, BR-064.
- Decisions · None specific. See [open questions](open-questions.md).
- Acceptance · AC-187, AC-188.

### AC-187

- Related · FR-089.

- Status · Proposed.
- Given · A Deal closes with an open task.
- When · The viewer reviews activities.
- Then · The task remains open unless its owner separately changes it.

### AC-188

- Related · FR-089.

- Status · Proposed.
- Given · An activity is restricted.
- When · The viewer requests summaries.
- Then · Exclude its details and counts.

## F-06-11 — Won / Lost Status

### FR-090

- Status · Proposed.
- Actor · Authorized sales user or configuration steward, subject to the operation-specific grant.
- Preconditions · Current permission and eligible scope, valid record state and applicable shared guards.
- Sources · PD-020, PD-023, PD-024, PD-025, STD-019, STD-021.
- Authorization · deals.close_won / deals.close_lost / deals.reopen with current resource and related-record scope.
- Outcome · Confirm eligible changes or return a safe, actionable refusal.
- Requirement · The system MUST support the following behavior. Close an eligible Open Deal as Won or Lost only through an authorized outcome action. Validate terminal Stage category and required information. Record actual close time and final values. Reopening requires separate permission and reason, preserves past outcomes and leaves commercial documents unchanged.
- Rules · BR-056, BR-052, BR-058, BR-063.
- Decisions · OQ-057, OQ-062. See [open questions](open-questions.md).
- Acceptance · AC-189, AC-190.

### AC-189

- Related · FR-090.

- Status · Proposed.
- Given · An Open Deal meets Won guards.
- When · An authorized actor confirms Won.
- Then · Record Won and the matching terminal Stage with probability 100.

### AC-190

- Related · FR-090.

- Status · Proposed.
- Given · A Lost Stage is selected without a reason.
- When · Closure is submitted.
- Then · Reject closure and preserve the Open state.

## F-06-12 — Lost Reasons

### FR-091

- Status · Proposed.
- Actor · Authorized sales user or configuration steward, subject to the operation-specific grant.
- Preconditions · Current permission and eligible scope, valid record state and applicable shared guards.
- Sources · PD-020, PD-023, PD-024, PD-025, STD-019, STD-021.
- Authorization · deals.close_lost with current resource and related-record scope.
- Outcome · Confirm eligible changes or return a safe, actionable refusal.
- Requirement · The system MUST support the following behavior. Require a stable Lost Reason identifier on Lost closure under OQ-055. Support localized labels, optional explanation and Other with an explanation. Preserve inactive historical reasons and do not invent reasons for unknown outcomes.
- Rules · BR-056, BR-064.
- Decisions · OQ-057. See [open questions](open-questions.md).
- Acceptance · AC-191, AC-192.

### AC-191

- Related · FR-091.

- Status · Proposed.
- Given · An authorized actor closes a Deal as Lost with a valid reason.
- When · Closure is confirmed.
- Then · Record the reason and Lost outcome.

### AC-192

- Related · FR-091.

- Status · Proposed.
- Given · No reason is selected.
- When · Lost closure is requested.
- Then · Require a reason and leave the Deal Open.

## F-06-13 — Deal History

### FR-092

- Status · Proposed.
- Actor · Authorized sales user or configuration steward, subject to the operation-specific grant.
- Preconditions · Current permission and eligible scope, valid record state and applicable shared guards.
- Sources · PD-020, PD-023, PD-024, PD-025, STD-019, STD-021.
- Authorization · deals.view_history with current resource and related-record scope.
- Outcome · Confirm eligible changes or return a safe, actionable refusal.
- Requirement · The system MUST support the following behavior. Show attributed business history of creation, values, probability, dates, ownership, relationships, products, stages and outcomes. Keep stage history, activity timeline and security audit distinct. Redact restricted fields and avoid duplicate events.
- Rules · BR-064, BR-059, BR-041.
- Decisions · None specific. See [open questions](open-questions.md).
- Acceptance · AC-193, AC-194.

### AC-193

- Related · FR-092.

- Status · Proposed.
- Given · A confirmed Stage change occurred.
- When · An authorized viewer opens history.
- Then · Show one attributed transition and permitted changes.

### AC-194

- Related · FR-092.

- Status · Proposed.
- Given · An attempted movement was rejected.
- When · The viewer opens business history.
- Then · Do not show a successful transition.

## F-06-14 — Bulk Actions

### FR-093

- Status · Proposed.
- Actor · Authorized sales user or configuration steward, subject to the operation-specific grant.
- Preconditions · Current permission and eligible scope, valid record state and applicable shared guards.
- Sources · PD-020, PD-023, PD-024, PD-025, STD-019, STD-021.
- Authorization · deals.update plus action-specific grants with current resource and related-record scope.
- Outcome · Confirm eligible changes or return a safe, actionable refusal.
- Requirement · The system MUST support the following behavior. Support eligible bulk owner, team, expected-date and guarded Stage changes. Check each action and destination independently. Confirm high-impact changes, report partial results and reconcile before retry. OQ-072 permits controlled Bulk Won and Lost with explicit bulk and per-record authorization, preview, confirmation, required closure data and Lost Reason, independent outcomes and reconciliation. No Quote, Order, accounting or payment event is created automatically. Permanent deletion remains disabled pending retention and dependency policy.
- Rules · BR-062, BR-063, BR-056.
- Decisions · OQ-057, OQ-058, OQ-069, OQ-072. See [open questions](open-questions.md).
- Acceptance · AC-195, AC-196.

### AC-195

- Related · FR-093.

- Status · Proposed.
- Given · Three Deals are selected for Bulk Lost.
- When · One lacks current authority and another lacks a Lost Reason.
- Then · Close only the independently eligible Deal and report safe per-record outcomes.

### AC-196

- Related · FR-093.

- Status · Proposed.
- Given · A Bulk Won request has an uncertain response.
- When · The user retries.
- Then · Reconcile confirmed outcomes before retrying outstanding eligible records without duplicate closure.

## Commercial history boundary

Commercial documents preserve authorized customer and price snapshots under the proposed [commercial rules](commercial-management.md). Changes to live customer or Deal records do not rewrite issued Quotes or Orders. Current access to each related record remains independent.
