# Quotes requirements

Phase 02.5 proposals for review. Shared commercial rules, calculation examples, lifecycle and dependencies are owned by [Commercial management](commercial-management.md). Current access follows [Organization and access](organization-and-access.md). Approved policies under PD-026 and detailed review status are recorded in [Product decisions](../product-decisions.md).

## F-09-01 — Quotes List

### FR-119

- Status · Proposed.
- Feature · F-09-01.
- Sources · PD-020, PD-024, PD-025, PD-026, STD-019, STD-021.
- Actor · Authorized commercial user with action-specific scope.
- Preconditions · Current session, eligible resource and applicable business state.
- Requirement · The system MUST support the following behavior. List authorized Quotes with number, customer, Deal, status, owner, team, date, currency and total filters. Distinguish current records from historical versions.
- Authorization · `quotes.view` for the base action and independent related-action grants where applicable.
- Outcome · Confirm eligible changes or preserve the last confirmed state with safe recovery.
- Rules · BR-080, BR-089.
- Questions · None specific.
- Acceptance · AC-259, AC-260.

### AC-259 — Quotes List permitted outcome

- Status · Proposed.
- Related · FR-119, F-09-01.
- Given · A user filters by expiration date.
- When · The relevant authorized operation is requested.
- Then · Show only eligible current Quotes.

### AC-260 — Quotes List guarded outcome

- Status · Proposed.
- Related · FR-119, F-09-01.
- Given · A user requests an inaccessible Quote.
- When · The operation is requested.
- Then · Return a safe denied state without totals.

## F-09-02 — Quote Builder

### FR-120

- Status · Proposed.
- Feature · F-09-02.
- Sources · PD-020, PD-024, PD-025, PD-026, STD-019, STD-021.
- Actor · Authorized commercial user with action-specific scope.
- Preconditions · Current session, eligible resource and applicable business state.
- Requirement · The system MUST support the following behavior. Support Draft creation with title and owner, customer and optional Deal selection, currency, Price List, dynamic lines, terms and expiration. Validate issuance separately. Preserve valid input on failure.
- Authorization · `quotes.create` for the base action and independent related-action grants where applicable.
- Outcome · Confirm eligible changes or preserve the last confirmed state with safe recovery.
- Rules · BR-080, BR-078.
- Questions · OQ-081, OQ-080.
- Acceptance · AC-261, AC-262.

### AC-261 — Quote Builder permitted outcome

- Status · Proposed.
- Related · FR-120, F-09-02.
- Given · An editor adds two eligible lines and saves a Draft.
- When · The relevant authorized operation is requested.
- Then · Confirm the Draft with provisional totals independently recalculated.

### AC-262 — Quote Builder guarded outcome

- Status · Proposed.
- Related · FR-120, F-09-02.
- Given · A line has invalid quantity.
- When · The operation is requested.
- Then · Keep other valid inputs and identify the failing field.

## F-09-03 — Quote Details

### FR-121

- Status · Proposed.
- Feature · F-09-03.
- Sources · PD-020, PD-024, PD-025, PD-026, STD-019, STD-021.
- Actor · Authorized commercial user with action-specific scope.
- Preconditions · Current session, eligible resource and applicable business state.
- Requirement · The system MUST support the following behavior. Show Quote identity, version, status, customer snapshot, Deal, ownership, dates, lines, totals, terms, acceptance and conversion history under independent access.
- Authorization · `quotes.view` for the base action and independent related-action grants where applicable.
- Outcome · Confirm eligible changes or preserve the last confirmed state with safe recovery.
- Rules · BR-079, BR-089.
- Questions · None specific.
- Acceptance · AC-263, AC-264.

### AC-263 — Quote Details permitted outcome

- Status · Proposed.
- Related · FR-121, F-09-03.
- Given · A viewer opens an issued version.
- When · The relevant authorized operation is requested.
- Then · Show its historical commercial snapshot.

### AC-264 — Quote Details guarded outcome

- Status · Proposed.
- Related · FR-121, F-09-03.
- Given · The related Deal is restricted.
- When · The operation is requested.
- Then · Do not expose its details or navigation.

## F-09-04 — Product Line Items

### FR-122

- Status · Proposed.
- Feature · F-09-04.
- Sources · PD-020, PD-024, PD-025, PD-026, STD-019, STD-021.
- Actor · Authorized commercial user with action-specific scope.
- Preconditions · Current session, eligible resource and applicable business state.
- Requirement · The system MUST support the following behavior. Manage ordered Draft lines referencing eligible catalog items with historical name, SKU, unit, price source, discount and tax. Preserve separate repeated lines. Non-catalog lines require policy.
- Authorization · `quotes.update` for the base action and independent related-action grants where applicable.
- Outcome · Confirm eligible changes or preserve the last confirmed state with safe recovery.
- Rules · BR-072, BR-079.
- Questions · OQ-081.
- Acceptance · AC-265, AC-266.

### AC-265 — Product Line Items permitted outcome

- Status · Proposed.
- Related · FR-122, F-09-04.
- Given · An editor adds the same Product with different discounts.
- When · The relevant authorized operation is requested.
- Then · Retain two distinct lines.

### AC-266 — Product Line Items guarded outcome

- Status · Proposed.
- Related · FR-122, F-09-04.
- Given · An item becomes inactive during editing.
- When · The operation is requested.
- Then · Flag remediation before issuance and retain the Draft input.

## F-09-05 — Quantity & Unit Price

### FR-123

- Status · Proposed.
- Feature · F-09-05.
- Sources · PD-020, PD-024, PD-025, PD-026, STD-019, STD-021.
- Actor · Authorized commercial user with action-specific scope.
- Preconditions · Current session, eligible resource and applicable business state.
- Requirement · The system MUST support the following behavior. Validate positive quantities by unit precision and compatible nonnegative Unit Prices. Distinguish unknown price from zero. Require a separate attributed price override.
- Authorization · `quotes.update` for the base action and independent related-action grants where applicable.
- Outcome · Confirm eligible changes or preserve the last confirmed state with safe recovery.
- Rules · BR-072, BR-069.
- Questions · OQ-080, OQ-075, OQ-092.
- Acceptance · AC-267, AC-268.

### AC-267 — Quantity & Unit Price permitted outcome

- Status · Proposed.
- Related · FR-123, F-09-05.
- Given · A permitted hourly Service has quantity 1.5.
- When · The relevant authorized operation is requested.
- Then · Calculate its line with the approved unit precision.
- Review scenario · Given A service unit permits fractional quantity, when An authorized editor enters an eligible fraction, then Accept the quantity under the unit policy; reject values outside its reviewed bounds.


### AC-268 — Quantity & Unit Price guarded outcome

- Status · Proposed.
- Related · FR-123, F-09-05.
- Given · An editor submits an unknown price.
- When · The operation is requested.
- Then · Block issuance and retain valid input.

## F-09-06 — Discounts & Taxes

### FR-124

- Status · Proposed.
- Feature · F-09-06.
- Sources · PD-020, PD-024, PD-025, PD-026, STD-019, STD-021.
- Actor · Authorized commercial user with action-specific scope.
- Preconditions · Current session, eligible resource and applicable business state.
- Requirement · The system MUST support the following behavior. Apply validated line and document discounts and explicit tax treatments through the shared calculation contract. Separate discount and tax override authority.
- Authorization · `quotes.update` for the base action and independent related-action grants where applicable.
- Outcome · Confirm eligible changes or preserve the last confirmed state with safe recovery.
- Rules · BR-073, BR-074, BR-075, BR-076.
- Questions · OQ-077, OQ-078, OQ-093.
- Acceptance · AC-269, AC-270.

### AC-269 — Discounts & Taxes permitted outcome

- Status · Proposed.
- Related · FR-124, F-09-06.
- Given · A Quote contains two tax categories.
- When · The relevant authorized operation is requested.
- Then · Show each taxable base and tax amount.
- Review scenario · Given A line discount and a document discount both apply, when Totals are calculated, then Apply the line discount first and allocate the document discount over the remaining eligible amount without negative totals.


### AC-270 — Discounts & Taxes guarded outcome

- Status · Proposed.
- Related · FR-124, F-09-06.
- Given · An override exceeds authority.
- When · The operation is requested.
- Then · Reject it and preserve the last confirmed amounts.

## F-09-07 — Automatic Totals

### FR-125

- Status · Proposed.
- Feature · F-09-07.
- Sources · PD-020, PD-024, PD-025, PD-026, STD-019, STD-021.
- Actor · Authorized commercial user with action-specific scope.
- Preconditions · Current session, eligible resource and applicable business state.
- Requirement · The system MUST support the following behavior. Preview derived totals during editing and obtain independently validated authoritative server totals before issuance. Reconcile line and document amounts using exact monetary semantics.
- Authorization · `quotes.view` for the base action and independent related-action grants where applicable.
- Outcome · Confirm eligible changes or preserve the last confirmed state with safe recovery.
- Rules · BR-076, BR-077, BR-078.
- Questions · OQ-079.
- Acceptance · AC-271, AC-272.

### AC-271 — Automatic Totals permitted outcome

- Status · Proposed.
- Related · FR-125, F-09-07.
- Given · A Draft calculation is confirmed.
- When · The relevant authorized operation is requested.
- Then · Display matching currency totals and breakdown.
- Review scenario · Given A draft has a rounding residual, when Authoritative totals are requested, then Require deterministic reconciliation of line and document totals; keep issuance blocked if they disagree.


### AC-272 — Automatic Totals guarded outcome

- Status · Proposed.
- Related · FR-125, F-09-07.
- Given · Submitted client totals differ.
- When · The operation is requested.
- Then · Reject stale totals and offer a refreshed calculation.

## F-09-08 — Quote Status

### FR-126

- Status · Proposed.
- Feature · F-09-08.
- Sources · PD-020, PD-024, PD-025, PD-026, STD-019, STD-021.
- Actor · Authorized commercial user with action-specific scope.
- Preconditions · Current session, eligible resource and applicable business state.
- Requirement · The system MUST support the following behavior. Track Draft, Issued, Accepted, Rejected, Expired and Cancelled. Record acceptance or rejection independently from issuance and PDF generation. Track conversion separately.
- Authorization · `quotes.issue` for the base action and independent related-action grants where applicable.
- Outcome · Confirm eligible changes or preserve the last confirmed state with safe recovery.
- Rules · BR-082, BR-083.
- Questions · OQ-082.
- Acceptance · AC-273, AC-274.

### AC-273 — Quote Status permitted outcome

- Status · Proposed.
- Related · FR-126, F-09-08.
- Given · An authorized actor records acceptance of a valid issued version.
- When · The relevant authorized operation is requested.
- Then · Record actor, time and selected version.

### AC-274 — Quote Status guarded outcome

- Status · Proposed.
- Related · FR-126, F-09-08.
- Given · An expired version is accepted.
- When · The operation is requested.
- Then · Reject acceptance without changing history.

## F-09-09 — Expiration Date

### FR-127

- Status · Proposed.
- Feature · F-09-09.
- Sources · PD-020, PD-024, PD-025, PD-026, STD-019, STD-021.
- Actor · Authorized commercial user with action-specific scope.
- Preconditions · Current session, eligible resource and applicable business state.
- Requirement · The system MUST support the following behavior. Support an optional Draft expiration and require an explicit issuance policy. The organization-local date boundary remains a proposal. Extensions require a new version.
- Authorization · `quotes.update` for the base action and independent related-action grants where applicable.
- Outcome · Confirm eligible changes or preserve the last confirmed state with safe recovery.
- Rules · BR-083.
- Questions · OQ-082.
- Acceptance · AC-275, AC-276.

### AC-275 — Expiration Date permitted outcome

- Status · Proposed.
- Related · FR-127, F-09-09.
- Given · An issued Quote expires at the end of its valid date.
- When · The relevant authorized operation is requested.
- Then · Mark it ineligible for acceptance and conversion thereafter.

### AC-276 — Expiration Date guarded outcome

- Status · Proposed.
- Related · FR-127, F-09-09.
- Given · A user silently extends an issued version.
- When · The operation is requested.
- Then · Refuse the edit and offer revision.

## F-09-10 — Quote Version History

### FR-128

- Status · Proposed.
- Feature · F-09-10.
- Sources · PD-020, PD-024, PD-025, PD-026, STD-019, STD-021.
- Actor · Authorized commercial user with action-specific scope.
- Preconditions · Current session, eligible resource and applicable business state.
- Requirement · The system MUST support the following behavior. Preserve immutable issued commercial versions with stable identity, sequential display numbering and revision reason. Bind acceptance and conversion to a specific eligible version.
- Authorization · `quotes.view_versions` for the base action and independent related-action grants where applicable.
- Outcome · Confirm eligible changes or preserve the last confirmed state with safe recovery.
- Rules · BR-081.
- Questions · OQ-082.
- Acceptance · AC-277, AC-278.

### AC-277 — Quote Version History permitted outcome

- Status · Proposed.
- Related · FR-128, F-09-10.
- Given · An editor revises an issued Quote.
- When · The relevant authorized operation is requested.
- Then · Create a new Draft version without changing the issued snapshot.

### AC-278 — Quote Version History guarded outcome

- Status · Proposed.
- Related · FR-128, F-09-10.
- Given · Two editors revise the same version.
- When · The operation is requested.
- Then · Reject stale revision and preserve the confirmed version.

## F-09-11 — PDF Generation

### FR-129

- Status · Proposed.
- Feature · F-09-11.
- Sources · PD-020, PD-024, PD-025, PD-026, STD-019, STD-021.
- Actor · Authorized commercial user with action-specific scope.
- Preconditions · Current session, eligible resource and applicable business state.
- Requirement · The system MUST support the following behavior. Generate an authorized PDF view of the selected Quote version with historical customer, lines, totals and terms. Support Persian and English, RTL, mixed text, dates and multipage tables.
- Authorization · `quotes.generate_pdf` for the base action and independent related-action grants where applicable.
- Outcome · Confirm eligible changes or preserve the last confirmed state with safe recovery.
- Rules · BR-079, BR-094.
- Questions · OQ-088.
- Acceptance · AC-279, AC-280.

### AC-279 — PDF Generation permitted outcome

- Status · Proposed.
- Related · FR-129, F-09-11.
- Given · A viewer selects an issued Persian version.
- When · The relevant authorized operation is requested.
- Then · Generate content from that version with readable RTL and page numbering.

### AC-280 — PDF Generation guarded outcome

- Status · Proposed.
- Related · FR-129, F-09-11.
- Given · The actor lacks version access.
- When · The operation is requested.
- Then · Deny generation without exposing document data.

## F-09-12 — Convert Quote to Order

### FR-130

- Status · Proposed.
- Feature · F-09-12.
- Sources · PD-020, PD-024, PD-025, PD-026, STD-019, STD-021.
- Actor · Authorized commercial user with action-specific scope.
- Preconditions · Current session, eligible resource and applicable business state.
- Requirement · The system MUST support the following behavior. Convert an eligible accepted Quote into at most one Order across all versions with preserved customer, currency, lines, discounts, taxes and totals. Require independent conversion and Order creation grants. Reconcile retries.
- Authorization · `quotes.convert` for the base action and independent related-action grants where applicable.
- Outcome · Confirm eligible changes or preserve the last confirmed state with safe recovery.
- Rules · BR-079, BR-083, BR-084, BR-088.
- Questions · OQ-083, OQ-089.
- Acceptance · AC-281, AC-282.

### AC-281 — Convert Quote to Order permitted outcome

- Status · Proposed.
- Related · FR-130, F-09-12.
- Given · An authorized actor converts an accepted version.
- When · The relevant authorized operation is requested.
- Then · Create one attributed Order with a unique number and unchanged commercial terms.

### AC-282 — Convert Quote to Order guarded outcome

- Status · Proposed.
- Related · FR-130, F-09-12.
- Given · Two requests convert the same Quote.
- When · The operation is requested.
- Then · Return the authorized existing outcome or safe conflict without duplicate Orders.

## Final approved policy integration

PD-027 records the approved product boundaries. The following policies govern the related detailed proposals. Technical decisions and individual requirement approvals remain separate.

- [OQ-091](open-questions.md) — Financial calculations must use exact arithmetic semantics and deterministic rounding.

- [OQ-093](open-questions.md) — Apply item-level discounts first.
