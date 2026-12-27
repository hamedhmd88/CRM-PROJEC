# Orders requirements

Phase 02.5 proposals for review. Shared commercial rules, calculation examples, lifecycle and dependencies are owned by [Commercial management](commercial-management.md). Current access follows [Organization and access](organization-and-access.md). Approved policies under PD-026 and detailed review status are recorded in [Product decisions](../product-decisions.md).

## F-10-01 — Orders List

### FR-131

- Status · Proposed.
- Feature · F-10-01.
- Sources · PD-020, PD-024, PD-025, PD-026, STD-019, STD-021.
- Actor · Authorized commercial user with action-specific scope.
- Preconditions · Current session, eligible resource and applicable business state.
- Requirement · The system MUST support the following behavior. List authorized Orders with number, customer, Deal, source Quote, status, owner, team, currency, date and total filters. Support scoped pagination and responsive views.
- Authorization · `orders.view` for the base action and independent related-action grants where applicable.
- Outcome · Confirm eligible changes or preserve the last confirmed state with safe recovery.
- Rules · BR-085, BR-089.
- Questions · None specific.
- Acceptance · AC-283, AC-284.

### AC-283 — Orders List permitted outcome

- Status · Proposed.
- Related · FR-131, F-10-01.
- Given · A user filters by currency and status.
- When · The relevant authorized operation is requested.
- Then · Show only authorized Orders and totals.

### AC-284 — Orders List guarded outcome

- Status · Proposed.
- Related · FR-131, F-10-01.
- Given · A user lacks Order access.
- When · The operation is requested.
- Then · Return a safe denied state.

## F-10-02 — Order Details

### FR-132

- Status · Proposed.
- Feature · F-10-02.
- Sources · PD-020, PD-024, PD-025, PD-026, STD-019, STD-021.
- Actor · Authorized commercial user with action-specific scope.
- Preconditions · Current session, eligible resource and applicable business state.
- Requirement · The system MUST support the following behavior. Show Order identity, number, source Quote version, customer snapshot, Deal, owner, status, lines, totals, dates and history. Authorize related navigation independently.
- Authorization · `orders.view` for the base action and independent related-action grants where applicable.
- Outcome · Confirm eligible changes or preserve the last confirmed state with safe recovery.
- Rules · BR-079, BR-085, BR-089.
- Questions · None specific.
- Acceptance · AC-285, AC-286.

### AC-285 — Order Details permitted outcome

- Status · Proposed.
- Related · FR-132, F-10-02.
- Given · A viewer opens a cancelled Order.
- When · The relevant authorized operation is requested.
- Then · Show its preserved commercial snapshot and reason.

### AC-286 — Order Details guarded outcome

- Status · Proposed.
- Related · FR-132, F-10-02.
- Given · A linked customer is restricted.
- When · The operation is requested.
- Then · Hide restricted navigation and details.

## F-10-03 — Create from Quote

### FR-133

- Status · Proposed.
- Feature · F-10-03.
- Sources · PD-020, PD-024, PD-025, PD-026, STD-019, STD-021.
- Actor · Authorized commercial user with action-specific scope.
- Preconditions · Current session, eligible resource and applicable business state.
- Requirement · The system MUST support the following behavior. Create an Order only from an eligible accepted Quote version under current authority. Copy the authoritative snapshot, validate customer and owner eligibility, allocate a number and record provenance.
- Authorization · `orders.create_from_quote` for the base action and independent related-action grants where applicable.
- Outcome · Confirm eligible changes or preserve the last confirmed state with safe recovery.
- Rules · BR-084, BR-085, BR-088, BR-090.
- Questions · OQ-083, OQ-089.
- Acceptance · AC-287, AC-288.

### AC-287 — Create from Quote permitted outcome

- Status · Proposed.
- Related · FR-133, F-10-03.
- Given · A valid accepted Quote is converted.
- When · The relevant authorized operation is requested.
- Then · Create one Draft Order with attributed source and preserved totals.

### AC-288 — Create from Quote guarded outcome

- Status · Proposed.
- Related · FR-133, F-10-03.
- Given · The customer is archived during conversion.
- When · The operation is requested.
- Then · Reject the conversion without a partial Order.

## F-10-04 — Order Line Items

### FR-134

- Status · Proposed.
- Feature · F-10-04.
- Sources · PD-020, PD-024, PD-025, PD-026, STD-019, STD-021.
- Actor · Authorized commercial user with action-specific scope.
- Preconditions · Current session, eligible resource and applicable business state.
- Requirement · The system MUST support the following behavior. Preserve Order lines and source Quote line references with immutable commercial values after conversion. Allow reviewed noncommercial metadata changes only.
- Authorization · `orders.view` for the base action and independent related-action grants where applicable.
- Outcome · Confirm eligible changes or preserve the last confirmed state with safe recovery.
- Rules · BR-079, BR-087.
- Questions · OQ-084.
- Acceptance · AC-289, AC-290.

### AC-289 — Order Line Items permitted outcome

- Status · Proposed.
- Related · FR-134, F-10-04.
- Given · An Order is inspected after a catalog price change.
- When · The relevant authorized operation is requested.
- Then · Show the original line price and totals.

### AC-290 — Order Line Items guarded outcome

- Status · Proposed.
- Related · FR-134, F-10-04.
- Given · An editor tries to replace accepted terms.
- When · The operation is requested.
- Then · Reject the change and retain the snapshot.

## F-10-05 — Order Status

### FR-135

- Status · Proposed.
- Feature · F-10-05.
- Sources · PD-020, PD-024, PD-025, PD-026, STD-019, STD-021.
- Actor · Authorized commercial user with action-specific scope.
- Preconditions · Current session, eligible resource and applicable business state.
- Requirement · The system MUST support the following behavior. Track Draft, Confirmed, Completed and Cancelled with explicit permissions and history. Completion records CRM completion only and never asserts payment or fulfillment.
- Authorization · `orders.confirm` for the base action and independent related-action grants where applicable.
- Outcome · Confirm eligible changes or preserve the last confirmed state with safe recovery.
- Rules · BR-086, BR-087.
- Questions · OQ-084.
- Acceptance · AC-291, AC-292.

### AC-291 — Order Status permitted outcome

- Status · Proposed.
- Related · FR-135, F-10-05.
- Given · An authorized actor confirms a valid Draft.
- When · The relevant authorized operation is requested.
- Then · Record confirmation and preserve commercial values.

### AC-292 — Order Status guarded outcome

- Status · Proposed.
- Related · FR-135, F-10-05.
- Given · An actor completes a Cancelled Order.
- When · The operation is requested.
- Then · Reject the invalid transition.

## F-10-06 — Order Number

### FR-136

- Status · Proposed.
- Feature · F-10-06.
- Sources · PD-020, PD-024, PD-025, PD-026, STD-019, STD-021.
- Actor · Authorized commercial user with action-specific scope.
- Preconditions · Current session, eligible resource and applicable business state.
- Requirement · The system MUST support the following behavior. Assign a stable organization-unique Order Number at successful creation. Never reuse assigned numbers, including cancelled ones. Gaps are permitted, format remains proposed.
- Authorization · `orders.view` for the base action and independent related-action grants where applicable.
- Outcome · Confirm eligible changes or preserve the last confirmed state with safe recovery.
- Rules · BR-085.
- Questions · OQ-084, OQ-089.
- Acceptance · AC-293, AC-294.

### AC-293 — Order Number permitted outcome

- Status · Proposed.
- Related · FR-136, F-10-06.
- Given · Concurrent creations allocate numbers.
- When · The relevant authorized operation is requested.
- Then · Each successful Order has a distinct stable number.

### AC-294 — Order Number guarded outcome

- Status · Proposed.
- Related · FR-136, F-10-06.
- Given · Allocation fails.
- When · The operation is requested.
- Then · Do not confirm an Order with a duplicate or missing number.

## F-10-07 — Order History

### FR-137

- Status · Proposed.
- Feature · F-10-07.
- Sources · PD-020, PD-024, PD-025, PD-026, STD-019, STD-021.
- Actor · Authorized commercial user with action-specific scope.
- Preconditions · Current session, eligible resource and applicable business state.
- Requirement · The system MUST support the following behavior. Show attributed Order creation, source conversion, status, ownership and cancellation history. Keep business history distinct from security audit and transient feedback.
- Authorization · `orders.view_history` for the base action and independent related-action grants where applicable.
- Outcome · Confirm eligible changes or preserve the last confirmed state with safe recovery.
- Rules · BR-089.
- Questions · None specific.
- Acceptance · AC-295, AC-296.

### AC-295 — Order History permitted outcome

- Status · Proposed.
- Related · FR-137, F-10-07.
- Given · An authorized viewer reviews history.
- When · The relevant authorized operation is requested.
- Then · Show permitted events with actor and time.

### AC-296 — Order History guarded outcome

- Status · Proposed.
- Related · FR-137, F-10-07.
- Given · A repeated cancellation is submitted.
- When · The operation is requested.
- Then · Do not create a duplicate event.

## F-10-08 — Customer Association

### FR-138

- Status · Proposed.
- Feature · F-10-08.
- Sources · PD-020, PD-024, PD-025, PD-026, STD-019, STD-021.
- Actor · Authorized commercial user with action-specific scope.
- Preconditions · Current session, eligible resource and applicable business state.
- Requirement · The system MUST support the following behavior. Preserve independently authorized Contact or Company associations and minimum historical identity at issuance and conversion. Do not silently rewrite snapshots after profile changes.
- Authorization · `orders.view` for the base action and independent related-action grants where applicable.
- Outcome · Confirm eligible changes or preserve the last confirmed state with safe recovery.
- Rules · BR-088, BR-079.
- Questions · OQ-081.
- Acceptance · AC-297, AC-298.

### AC-297 — Customer Association permitted outcome

- Status · Proposed.
- Related · FR-138, F-10-08.
- Given · A customer changes its display name.
- When · The relevant authorized operation is requested.
- Then · Existing Order identity remains unchanged.

### AC-298 — Customer Association guarded outcome

- Status · Proposed.
- Related · FR-138, F-10-08.
- Given · A linked customer becomes inaccessible.
- When · The operation is requested.
- Then · Restrict live details while respecting historical access rules.

## F-10-09 — Revenue Association

### FR-139

- Status · Proposed.
- Feature · F-10-09.
- Sources · PD-020, PD-024, PD-025, PD-026, STD-019, STD-021.
- Actor · Authorized commercial user with action-specific scope.
- Preconditions · Current session, eligible resource and applicable business state.
- Requirement · The system MUST support the following behavior. Separate Open and Won Deal Value, current and accepted Quote Value, confirmed, completed and cancelled Order Value, and collected payment. Define date, currency, tax and discount treatment.
- Authorization · `orders.view` for the base action and independent related-action grants where applicable.
- Outcome · Confirm eligible changes or preserve the last confirmed state with safe recovery.
- Rules · BR-092.
- Questions · OQ-086.
- Acceptance · AC-299, AC-300.

### AC-299 — Revenue Association permitted outcome

- Status · Proposed.
- Related · FR-139, F-10-09.
- Given · An analyst reviews a converted Quote.
- When · The relevant authorized operation is requested.
- Then · Count each lifecycle measure separately without adding them as revenue.

### AC-300 — Revenue Association guarded outcome

- Status · Proposed.
- Related · FR-139, F-10-09.
- Given · A report contains mixed currencies.
- When · The operation is requested.
- Then · Group by currency and disclose unavailable conversion.

## F-10-10 — Cancel Order

### FR-140

- Status · Proposed.
- Feature · F-10-10.
- Sources · PD-020, PD-024, PD-025, PD-026, STD-019, STD-021.
- Actor · Authorized commercial user with action-specific scope.
- Preconditions · Current session, eligible resource and applicable business state.
- Requirement · The system MUST support the following behavior. Cancel eligible Orders with explicit authority, required reason, confirmation and timestamp. Preserve all lines and references. Do not reopen Quote or Deal, restore conversion eligibility or create refunds.
- Authorization · `orders.cancel` for the base action and independent related-action grants where applicable.
- Outcome · Confirm eligible changes or preserve the last confirmed state with safe recovery.
- Rules · BR-086, BR-087, BR-090.
- Questions · OQ-085, OQ-089.
- Acceptance · AC-301, AC-302.

### AC-301 — Cancel Order permitted outcome

- Status · Proposed.
- Related · FR-140, F-10-10.
- Given · An authorized actor cancels a Confirmed Order.
- When · The relevant authorized operation is requested.
- Then · Record one cancellation and preserve the original snapshot.

### AC-302 — Cancel Order guarded outcome

- Status · Proposed.
- Related · FR-140, F-10-10.
- Given · A cancellation response is lost.
- When · The operation is requested.
- Then · Reconcile current state before retry without a duplicate event.

## F-10-11 — Export Order

### FR-141

- Status · Proposed.
- Feature · F-10-11.
- Sources · PD-020, PD-024, PD-025, PD-026, STD-019, STD-021.
- Actor · Authorized commercial user with action-specific scope.
- Preconditions · Current session, eligible resource and applicable business state.
- Requirement · The system MUST support the following behavior. Export eligible Order information through separately authorized formats and field allowlists. Preserve canonical amounts, currencies and dates with localized presentation where applicable. Audit sensitive exports.
- Authorization · `orders.export` for the base action and independent related-action grants where applicable.
- Outcome · Confirm eligible changes or preserve the last confirmed state with safe recovery.
- Rules · BR-094.
- Questions · OQ-088.
- Acceptance · AC-303, AC-304.

### AC-303 — Export Order permitted outcome

- Status · Proposed.
- Related · FR-141, F-10-11.
- Given · An authorized actor exports selected Orders.
- When · The relevant authorized operation is requested.
- Then · Include only eligible records and allowed fields.

### AC-304 — Export Order guarded outcome

- Status · Proposed.
- Related · FR-141, F-10-11.
- Given · An export includes a restricted field.
- When · The operation is requested.
- Then · Omit or refuse the field and provide safe feedback.

## Final approved policy integration

PD-027 records the approved product boundaries. The following policies govern the related detailed proposals. Technical decisions and individual requirement approvals remain separate.

- [OQ-091](open-questions.md) — Financial calculations must use exact arithmetic semantics and deterministic rounding.

- [OQ-093](open-questions.md) — Apply item-level discounts first.
