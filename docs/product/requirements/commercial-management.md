# Commercial management

Phase 02.5 defines proposed commercial behavior for Products and Services, Quotes and Orders. The [catalog specification](products-and-services.md), [Quotes](quotes.md) and [Orders](orders.md) own feature details. Approved commercial policies are recorded under PD-026. Detailed requirements remain under review. Approved sales policies remain under PD-025.

## Domain concepts

| Concept | Meaning and relationship |
| --- | --- |
| Product and Service | Typed Catalog Items with stable identity, display name, unit, optional category, description, image, tax classification and discount eligibility. Services may use hourly, daily, fixed or project units. No inventory or scheduling is implied. |
| Category and SKU | Stable localized flat categories and unique SKU identifiers. Normalization and generation remain under Domain Modeling. Retire identifiers without rewriting history. |
| Unit of Measure | Quantity meaning and permitted precision. Fractional service quantities are eligible where the unit permits. |
| Base Price | Dated item amount and currency used as a compatible fallback. Unknown and zero are distinct. |
| Price List and Entry | Named currency-specific list with eligibility, effective dates and item prices. Retain the selected source and version. |
| Currency | Canonical code and approved precision. Organization defaults and supported codes come from Settings. |
| Discount Rule | Eligible amount reduction with type, scope, validity and authorization. |
| Tax Configuration and Rate | Dated applicability and treatment with an explicit rate. Zero-rated, exempt, unknown and non-applicable remain distinct. |
| Commercial Price Snapshot | Historical name, SKU, unit, source, quantity, unit price, currency, discounts, tax and totals. |
| Quote and Version | Customer-facing commercial proposal with owner, optional Deal, current version, status and validity. Issued versions retain immutable commercial terms. |
| Quote Line and Totals | Ordered item snapshot and calculated gross, discounts, taxable base, taxes and total. |
| Acceptance and Expiration | Attributed customer decision recorded by an authorized user for a specific eligible version. Expiration prevents new acceptance and conversion. |
| Order and Number | Commercial record from an accepted Quote version with a stable unique number, owner and status. An Order is not proof of payment. |
| Order Line and Cancellation | Preserved accepted line snapshot and attributed cancellation reason and time. |
| Customer and Deal association | Independently authorized live references plus minimized historical customer identity. |
| Commercial history and analytics | Attributed events and scoped measures by date, currency, unit and lifecycle. |

## Workflow and boundaries

Configure catalog identities, prices, lists, discounts and tax classifications. Select eligible items for a Deal without changing its independent estimated value. Create a Quote Draft with a title and owner, choose an eligible customer and optional Deal, then select currency and resolve prices. Add lines and validate quantities, discounts, taxes and totals. Issue a validated snapshot. Record acceptance or rejection of the selected version, or let its validity expire. A revision creates a new Draft without rewriting prior issued terms. Convert an eligible accepted version into one Order, confirm it and record completion or reasoned cancellation. Preserve source links and historical values throughout.

A Deal need not have a Quote. A Quote may stand independently of a Deal. A Draft may precede customer selection, with a customer required at issuance. A Quote need not become an Order. Direct Order creation and split Orders require separate approval. This CRM excludes accounting invoices, ledgers, payment processing, tax filing, procurement, inventory, fulfillment, payroll and subscription billing. An Order does not establish collected payment or recognized revenue.

## Pricing resolution

Use the selected eligible Price List entry matching item, date and currency. If unavailable, offer a compatible Base Price with explicit confirmation. Refuse ambiguous, expired, inactive or incompatible prices until resolved. A separately authorized manual override records reason, actor and source. Do not select the cheapest conflicting price. Draft repricing requires an explicit action and a preview of changes. Issued and accepted versions retain prices. Conversion copies the accepted snapshot without repricing. Eligible compatible list pricing and valid compatible Base Price fallback follow OQ-075. Detailed conflicts require explicit resolution.

## Calculation contract

The illustrative tax-exclusive example calculates gross as quantity times unit price, applies eligible line discounts, illustrates a proportional allocation across eligible net lines, determines each taxable base and calculates tax. OQ-093 fixes line-before-document precedence and deterministic allocation. The exact rounding and residual mechanism remains under OQ-091. Reconcile line and document totals. For inclusive amounts derive net by dividing by one plus the rate and included tax by subtraction. Apply exact arithmetic semantics without selecting a representation. Exact monetary semantics and deterministic reconciliation are approved under OQ-079. Representation, precision, rounding mode, level, residual allocation and tie-breaking remain open under OQ-091. Unit precision remains under OQ-092. Reject invalid numbers, negative quantities, incompatible currencies and discounts above the eligible base. Zero is distinct from unknown. No silent currency conversion or negative credit lines.

| Synthetic example | Calculation | Result |
| --- | --- | --- |
| A | 2 × 100 = 200, discount 20, taxable 180, tax 20% = 36 | 216 |
| B | A 100 and B 200, discount 30 allocated 10 and 20, taxes 90 × 10% and 180 × 20% | 270 + 9 + 36 = 315 |
| C | Inclusive 120 at 20%, net 120 / 1.2 | Net 100, included tax 20 |
| Fractional unit | 1.5 hours × 80, no tax in this example | 120 |

These rates are synthetic. A fixed discount of 110 against an eligible 100 is rejected. An incompatible currency or stale price blocks issuance. A residual after rounding must follow an approved deterministic allocation rule. The server independently validates and confirms totals. Client previews are provisional and cannot authorize final amounts.

## Historical integrity and access

Live references support navigation under current grants. Issued versions and Orders preserve the minimum necessary customer, item, price, discount, tax, terms and total snapshots. Source changes, deactivation, archival or loss of access cannot silently rewrite them. Apply OQ-042 retention and anonymization review to historical data. Historical access is independent of live source access. Restrict sensitive fields and isolate user-specific cached results.

Check current permissions on every resource and action. Catalog access does not confer document access. Deal visibility does not grant Quote or Order visibility. Require separate authority for pricing, tax, discount, overrides, issuance, acceptance, conversion, cancellation, PDF and export. Use eligible owner and optional independent assignee and team under shared access rules. Recheck permissions and record revisions at change time.

## Dependencies and metrics

Authentication, Users, Teams and Roles own identity and grants. Contacts and Companies own customer identity, Leads, Deals and Pipeline own sales progression. Tasks and Calendar own follow-up and reminders. Notifications and Audit Logs own recipient eligibility and audit retention in Phase 02.8. Settings owns currency and organization identity. Import and Export owns shared format policy in Phase 02.9. Dashboard, Reports and Global Sales Map own analytics in Phase 02.7.

| Measure | Proposed population and attribution |
| --- | --- |
| Quoted value | Current issued Quote version per Quote, by issue date and currency |
| Accepted value | Accepted versions by acceptance date, excluding superseded versions |
| Confirmed and completed Order value | Separate status populations by confirmation or completion date |
| Cancelled Order value | Cancelled population by cancellation date, shown separately |
| Product and Service quantities | Historical item identity and compatible units, by document stage and date |

Filter records by current permissions before aggregation. Separate gross, net, discounts and tax, and avoid summing Deal, Quote and Order values into one measure. Quoted and ordered quantities differ. Geographic dimensions use historical customer geography and eligible team attribution. Unknown locations remain unknown. Do not fabricate precise flows, combine currencies or infer payment. Detailed metric definitions remain with Phase 02.7.

## Interaction and security

Dynamic line forms support add, remove, reorder and conditional fields with keyboard controls, visible focus and retained valid input. Mark previews pending while recalculating. Use inline validation and persistent errors for blocking or uncertain results. Confirm mutations before success feedback. Passive filtering and totals do not trigger Toasts. Follow STD-021 for shared semantic styling, deduplication, queues, dismissal and reduced motion. Do not animate financial values continuously. Support themes, responsive tables and accessible summaries. WCAG 2.2 AA remains a target pending verification.

Support Persian and English labels, RTL/LTR forms and PDF content, mixed-direction identifiers, Gregorian and Jalali dates, locale-aware sorting and search, and canonical amounts separate from formatted values. Preserve SKU, codes, URLs and original names. PDF language selection may differ from interface language under OQ-088. Announce meaningful state changes without repeated total announcements. No legal or tax compliance is implied.

## Shared business rules

### BR-065 — Catalog identity

- Status · Proposed.
- Requirement · Products and Services MUST retain stable identities and explicit types. Require a display name and unit, optional description, category, image and classification remain separately validated.
- Sources · PD-020, PD-024, PD-025, PD-026, STD-019, STD-021.
- Authorization · Current action-specific grants and eligible record scope.
- Preconditions · Applicable lifecycle and configuration guards.
- Outcome · Preserve confirmed history on success or refusal.
- Features · F-08-01 / FR-107, F-08-02 / FR-108, F-08-03 / FR-109.
- Question · OQ-073.
- Acceptance · AC-305.

### BR-066 — Catalog availability

- Status · Proposed.
- Requirement · Inactive items MUST be unavailable for new selections. Preserve existing references and require explicit remediation for affected Drafts.
- Sources · PD-020, PD-024, PD-025, PD-026, STD-019, STD-021.
- Authorization · Current action-specific grants and eligible record scope.
- Preconditions · Applicable lifecycle and configuration guards.
- Outcome · Preserve confirmed history on success or refusal.
- Features · F-08-01 / FR-107, F-08-02 / FR-108, F-08-11 / FR-117.
- Question · OQ-073.
- Acceptance · AC-306.

### BR-067 — Category integrity

- Status · Proposed.
- Requirement · Use stable category identifiers and localized labels. Use flat categories in the initial release. Deactivation MUST preserve historical references.
- Sources · PD-020, PD-024, PD-025, PD-026, STD-019, STD-021.
- Authorization · Current action-specific grants and eligible record scope.
- Preconditions · Applicable lifecycle and configuration guards.
- Outcome · Preserve confirmed history on success or refusal.
- Features · F-08-04 / FR-110.
- Question · OQ-074.
- Acceptance · AC-307.

### BR-068 — SKU integrity

- Status · Proposed.
- Requirement · Require unique SKUs across the shared catalog. Normalization and generation remain deferred under OQ-094. Reject duplicates at change time and prohibit silent reuse of retired identifiers.
- Sources · PD-020, PD-024, PD-025, PD-026, STD-019, STD-021.
- Authorization · Current action-specific grants and eligible record scope.
- Preconditions · Applicable lifecycle and configuration guards.
- Outcome · Preserve confirmed history on success or refusal.
- Features · F-08-05 / FR-111.
- Question · OQ-074.
- Acceptance · AC-308.

### BR-069 — Price meaning

- Status · Proposed.
- Requirement · Distinguish unknown price from zero. Reject negative amounts. Preserve currency, source and effective dates. Catalog prices MUST NOT rewrite commercial snapshots.
- Sources · PD-020, PD-024, PD-025, PD-026, STD-019, STD-021.
- Authorization · Current action-specific grants and eligible record scope.
- Preconditions · Applicable lifecycle and configuration guards.
- Outcome · Preserve confirmed history on success or refusal.
- Features · F-08-06 / FR-112, F-09-05 / FR-123.
- Question · OQ-075.
- Acceptance · AC-309.

### BR-070 — Price List selection

- Status · Proposed.
- Requirement · Resolve an explicitly selected eligible list entry for the transaction currency and date, then compatible Base Price only after visible fallback confirmation. Refuse conflicts and missing prices.
- Sources · PD-020, PD-024, PD-025, PD-026, STD-019, STD-021.
- Authorization · Current action-specific grants and eligible record scope.
- Preconditions · Applicable lifecycle and configuration guards.
- Outcome · Preserve confirmed history on success or refusal.
- Features · F-08-06 / FR-112, F-08-07 / FR-113.
- Question · OQ-075.
- Acceptance · AC-310.

### BR-071 — Currency compatibility

- Status · Proposed.
- Requirement · A Quote and its Order MUST use one canonical currency. Reject incompatible lines and silent conversion. Group reports by currency.
- Sources · PD-020, PD-024, PD-025, PD-026, STD-019, STD-021.
- Authorization · Current action-specific grants and eligible record scope.
- Preconditions · Applicable lifecycle and configuration guards.
- Outcome · Preserve confirmed history on success or refusal.
- Features · F-08-07 / FR-113, F-08-08 / FR-114.
- Question · OQ-076.
- Acceptance · AC-311.

### BR-072 — Quantity

- Status · Proposed.
- Requirement · Require positive quantities with unit-specific precision. Permit fractional quantities only for units that allow them. Reject negative and zero quantities.
- Sources · PD-020, PD-024, PD-025, PD-026, STD-019, STD-021.
- Authorization · Current action-specific grants and eligible record scope.
- Preconditions · Applicable lifecycle and configuration guards.
- Outcome · Preserve confirmed history on success or refusal.
- Features · F-09-04 / FR-122, F-09-05 / FR-123.
- Question · OQ-080.
- Acceptance · AC-312.

### BR-073 — Discount eligibility

- Status · Proposed.
- Requirement · Validate active dates, eligible items, type, scope and limits. Manual overrides require separate authority and reason. Reject discounts exceeding eligible amounts.
- Sources · PD-020, PD-024, PD-025, PD-026, STD-019, STD-021.
- Authorization · Current action-specific grants and eligible record scope.
- Preconditions · Applicable lifecycle and configuration guards.
- Outcome · Preserve confirmed history on success or refusal.
- Features · F-08-09 / FR-115, F-09-06 / FR-124.
- Question · OQ-077.
- Acceptance · AC-313.

### BR-074 — Discount allocation

- Status · Proposed.
- Requirement · Support line and document discounts with deterministic allocation. Apply line discounts before document discounts under OQ-093. Deterministic residual allocation remains a Domain Modeling decision under OQ-091.
- Sources · PD-020, PD-024, PD-025, PD-026, STD-019, STD-021.
- Authorization · Current action-specific grants and eligible record scope.
- Preconditions · Applicable lifecycle and configuration guards.
- Outcome · Preserve confirmed history on success or refusal.
- Features · F-08-09 / FR-115, F-09-06 / FR-124.
- Question · OQ-077.
- Acceptance · AC-314.

### BR-075 — Tax treatment

- Status · Proposed.
- Requirement · Keep inclusive, exclusive, zero-rated, exempt, unknown and non-applicable distinct. Apply configured effective rates and preserve snapshots. Geography alone cannot determine tax.
- Sources · PD-020, PD-024, PD-025, PD-026, STD-019, STD-021.
- Authorization · Current action-specific grants and eligible record scope.
- Preconditions · Applicable lifecycle and configuration guards.
- Outcome · Preserve confirmed history on success or refusal.
- Features · F-08-10 / FR-116, F-09-06 / FR-124.
- Question · OQ-078.
- Acceptance · AC-305.

### BR-076 — Calculation sequence

- Status · Proposed.
- Requirement · Propose gross, line discount, allocated document discount, taxable base, tax and total. For inclusive tax, derive net from the inclusive amount. Reconcile all lines and totals.
- Sources · PD-020, PD-024, PD-025, PD-026, STD-019, STD-021.
- Authorization · Current action-specific grants and eligible record scope.
- Preconditions · Applicable lifecycle and configuration guards.
- Outcome · Preserve confirmed history on success or refusal.
- Features · F-08-10 / FR-116, F-09-06 / FR-124, F-09-07 / FR-125.
- Question · OQ-079.
- Acceptance · AC-306.

### BR-077 — Precision

- Status · Proposed.
- Requirement · Use exact monetary arithmetic semantics. Numeric representation remains a Domain Modeling decision. Define currency and unit precision, rounding mode, level and deterministic residual allocation before implementation.
- Sources · PD-020, PD-024, PD-025, PD-026, STD-019, STD-021.
- Authorization · Current action-specific grants and eligible record scope.
- Preconditions · Applicable lifecycle and configuration guards.
- Outcome · Preserve confirmed history on success or refusal.
- Features · F-09-07 / FR-125.
- Question · OQ-079.
- Acceptance · AC-307.

### BR-078 — Authoritative totals

- Status · Proposed.
- Requirement · The server MUST independently validate inputs and calculate authoritative totals. Client previews are provisional. Reject stale or inconsistent totals with a safe refresh path.
- Sources · PD-020, PD-024, PD-025, PD-026, STD-019, STD-021.
- Authorization · Current action-specific grants and eligible record scope.
- Preconditions · Applicable lifecycle and configuration guards.
- Outcome · Preserve confirmed history on success or refusal.
- Features · F-09-02 / FR-120, F-09-07 / FR-125.
- Question · OQ-079.
- Acceptance · AC-308.

### BR-079 — Commercial snapshots

- Status · Proposed.
- Requirement · Issued versions and Orders MUST preserve item, SKU, unit, price source, currency, discounts, tax, customer identity, terms and totals. Source edits cannot rewrite snapshots.
- Sources · PD-020, PD-024, PD-025, PD-026, STD-019, STD-021.
- Authorization · Current action-specific grants and eligible record scope.
- Preconditions · Applicable lifecycle and configuration guards.
- Outcome · Preserve confirmed history on success or refusal.
- Features · F-09-03 / FR-121, F-09-04 / FR-122, F-09-11 / FR-129, F-09-12 / FR-130, F-10-02 / FR-132, F-10-04 / FR-134, F-10-08 / FR-138.
- Question · OQ-081.
- Acceptance · AC-309.

### BR-080 — Quote identity

- Status · Proposed.
- Requirement · A Draft requires an owner and title under the proposal and may precede customer selection. Issuance requires an eligible customer, currency, at least one valid line and complete validated totals.
- Sources · PD-020, PD-024, PD-025, PD-026, STD-019, STD-021.
- Authorization · Current action-specific grants and eligible record scope.
- Preconditions · Applicable lifecycle and configuration guards.
- Outcome · Preserve confirmed history on success or refusal.
- Features · F-09-01 / FR-119, F-09-02 / FR-120.
- Question · OQ-081.
- Acceptance · AC-310.

### BR-081 — Quote versioning

- Status · Proposed.
- Requirement · Issued versions MUST remain commercially immutable. Material changes create a new version with reason and attribution. Acceptance and conversion bind to the selected eligible version.
- Sources · PD-020, PD-024, PD-025, PD-026, STD-019, STD-021.
- Authorization · Current action-specific grants and eligible record scope.
- Preconditions · Applicable lifecycle and configuration guards.
- Outcome · Preserve confirmed history on success or refusal.
- Features · F-09-10 / FR-128.
- Question · OQ-082.
- Acceptance · AC-311.

### BR-082 — Quote lifecycle

- Status · Proposed.
- Requirement · Propose Draft, Issued, Accepted, Rejected, Expired and Cancelled. Issuance and PDF generation do not imply acceptance. Track conversion separately.
- Sources · PD-020, PD-024, PD-025, PD-026, STD-019, STD-021.
- Authorization · Current action-specific grants and eligible record scope.
- Preconditions · Applicable lifecycle and configuration guards.
- Outcome · Preserve confirmed history on success or refusal.
- Features · F-09-08 / FR-126.
- Question · OQ-082.
- Acceptance · AC-312.

### BR-083 — Expiration

- Status · Proposed.
- Requirement · An organization-local inclusive date is proposed pending detailed validity policy. Reject acceptance or conversion after expiry. Extensions require a new version or reviewed correction.
- Sources · PD-020, PD-024, PD-025, PD-026, STD-019, STD-021.
- Authorization · Current action-specific grants and eligible record scope.
- Preconditions · Applicable lifecycle and configuration guards.
- Outcome · Preserve confirmed history on success or refusal.
- Features · F-09-08 / FR-126, F-09-09 / FR-127, F-09-12 / FR-130.
- Question · OQ-082.
- Acceptance · AC-313.

### BR-084 — Quote conversion

- Status · Proposed.
- Requirement · Allow one Order per eligible accepted Quote. A new version cannot bypass this limit. Preserve snapshots and customer. Reconcile duplicates and uncertain results.
- Sources · PD-020, PD-024, PD-025, PD-026, STD-019, STD-021.
- Authorization · Current action-specific grants and eligible record scope.
- Preconditions · Applicable lifecycle and configuration guards.
- Outcome · Preserve confirmed history on success or refusal.
- Features · F-09-12 / FR-130, F-10-03 / FR-133.
- Question · OQ-083.
- Acceptance · AC-314.

### BR-085 — Order identity

- Status · Proposed.
- Requirement · Assign a stable organization-unique Order Number on successful creation. Never reuse assigned numbers. Gap tolerance remains proposed.
- Sources · PD-020, PD-024, PD-025, PD-026, STD-019, STD-021.
- Authorization · Current action-specific grants and eligible record scope.
- Preconditions · Applicable lifecycle and configuration guards.
- Outcome · Preserve confirmed history on success or refusal.
- Features · F-10-01 / FR-131, F-10-02 / FR-132, F-10-03 / FR-133, F-10-06 / FR-136.
- Question · OQ-084.
- Acceptance · AC-305.

### BR-086 — Order lifecycle

- Status · Proposed.
- Requirement · Use Draft, Confirmed, Completed and Cancelled. Confirmation validates the commercial snapshot. Completion records CRM completion only. Cancel with permission and reason.
- Sources · PD-020, PD-024, PD-025, PD-026, STD-019, STD-021.
- Authorization · Current action-specific grants and eligible record scope.
- Preconditions · Applicable lifecycle and configuration guards.
- Outcome · Preserve confirmed history on success or refusal.
- Features · F-10-05 / FR-135, F-10-10 / FR-140.
- Question · OQ-084.
- Acceptance · AC-306.

### BR-087 — Order cancellation

- Status · Proposed.
- Requirement · Preserve cancelled Order history and snapshots. Do not reopen Quote or Deal, restore conversion eligibility, create refunds or imply payment reversal.
- Sources · PD-020, PD-024, PD-025, PD-026, STD-019, STD-021.
- Authorization · Current action-specific grants and eligible record scope.
- Preconditions · Applicable lifecycle and configuration guards.
- Outcome · Preserve confirmed history on success or refusal.
- Features · F-10-04 / FR-134, F-10-05 / FR-135, F-10-10 / FR-140.
- Question · OQ-085.
- Acceptance · AC-307.

### BR-088 — Order editability

- Status · Proposed.
- Requirement · Preserve accepted commercial terms after creation from an accepted Quote. Correct through reviewed cancellation and replacement policy. Allow authorized noncommercial metadata changes.
- Sources · PD-020, PD-024, PD-025, PD-026, STD-019, STD-021.
- Authorization · Current action-specific grants and eligible record scope.
- Preconditions · Applicable lifecycle and configuration guards.
- Outcome · Preserve confirmed history on success or refusal.
- Features · F-09-12 / FR-130, F-10-03 / FR-133, F-10-08 / FR-138.
- Question · OQ-081.
- Acceptance · AC-308.

### BR-089 — Customer snapshots

- Status · Proposed.
- Requirement · Authorize current customer relationships independently. Snapshot minimum necessary identity at issuance and preserve it on conversion. Restrict historical access and follow OQ-042.
- Sources · PD-020, PD-024, PD-025, PD-026, STD-019, STD-021.
- Authorization · Current action-specific grants and eligible record scope.
- Preconditions · Applicable lifecycle and configuration guards.
- Outcome · Preserve confirmed history on success or refusal.
- Features · F-08-03 / FR-109, F-09-01 / FR-119, F-09-03 / FR-121, F-10-01 / FR-131, F-10-02 / FR-132, F-10-07 / FR-137.
- Question · OQ-087.
- Acceptance · AC-309.

### BR-090 — Commercial authorization

- Status · Proposed.
- Requirement · Check current resource and action scope at each operation. Catalog, Deal, Quote and Order access are independent. Price, discount and tax overrides require separate authority.
- Sources · PD-020, PD-024, PD-025, PD-026, STD-019, STD-021.
- Authorization · Current action-specific grants and eligible record scope.
- Preconditions · Applicable lifecycle and configuration guards.
- Outcome · Preserve confirmed history on success or refusal.
- Features · F-10-03 / FR-133, F-10-10 / FR-140.
- Question · OQ-089.
- Acceptance · AC-310.

### BR-091 — Commercial concurrency

- Status · Proposed.
- Requirement · Recheck eligibility, revisions, prices, configuration and permissions at change time. Reject conflicting changes and reconcile uncertain outcomes before safe retry.
- Sources · PD-020, PD-024, PD-025, PD-026, STD-019, STD-021.
- Authorization · Current action-specific grants and eligible record scope.
- Preconditions · Applicable lifecycle and configuration guards.
- Outcome · Preserve confirmed history on success or refusal.
- Features · Shared commercial workflow.
- Question · OQ-087.
- Acceptance · AC-311.

### BR-092 — Commercial history

- Status · Proposed.
- Requirement · Attribute actor, time, operation, outcome and relevant changes. Preserve historical versions and redact sensitive fields. Distinguish business history from security audit.
- Sources · PD-020, PD-024, PD-025, PD-026, STD-019, STD-021.
- Authorization · Current action-specific grants and eligible record scope.
- Preconditions · Applicable lifecycle and configuration guards.
- Outcome · Preserve confirmed history on success or refusal.
- Features · F-08-12 / FR-118, F-10-09 / FR-139.
- Question · OQ-086.
- Acceptance · AC-312.

### BR-093 — Commercial metrics

- Status · Proposed.
- Requirement · Separate quoted, accepted, confirmed, completed and cancelled values. Define cohort, date, currency, tax and discount treatment. Exclude superseded versions from current totals.
- Sources · PD-020, PD-024, PD-025, PD-026, STD-019, STD-021.
- Authorization · Current action-specific grants and eligible record scope.
- Preconditions · Applicable lifecycle and configuration guards.
- Outcome · Preserve confirmed history on success or refusal.
- Features · Shared commercial workflow.
- Question · OQ-088.
- Acceptance · AC-313.

### BR-094 — Export and PDF

- Status · Proposed.
- Requirement · Authorize each export and selected version independently. Use allowed fields and historical snapshots. Preserve locale and canonical values. Audit sensitive exports.
- Sources · PD-020, PD-024, PD-025, PD-026, STD-019, STD-021.
- Authorization · Current action-specific grants and eligible record scope.
- Preconditions · Applicable lifecycle and configuration guards.
- Outcome · Preserve confirmed history on success or refusal.
- Features · F-09-11 / FR-129, F-10-11 / FR-141.
- Question · OQ-088.
- Acceptance · AC-314.


## State transitions

Transitions below retain proposed implementation details under approved policies PD-026. Recheck current permissions and record revision before committing. Invalid or stale actions preserve confirmed state. Reconcile uncertain outcomes before retry. Audit actor, time, resource, reason and result with redaction. Announce confirmed changes and provide persistent recovery for uncertainty. Source and target describe business state.

### ST-042 — Deactivate Product

- Status · Proposed.
- Source and target · Product active → Product inactive.
- Trigger · Deactivate.
- Actor and permission · Authorized actor with `products.deactivate` or scoped system authority.
- Preconditions and guards · No new selection, preserve existing references, validate current access and revision.
- Effects · Record the attributed transition and preserve historical snapshots.
- Invalid transition · Refuse without changing confirmed state.
- Concurrency · Reconcile the existing outcome before retrying.
- Audit and feedback · Record redacted history and announce confirmed results or persistent recovery.
- Acceptance · AC-305.

### ST-043 — Reactivate Product

- Status · Proposed.
- Source and target · Product inactive → Product active.
- Trigger · Reactivate.
- Actor and permission · Authorized actor with `products.reactivate` or scoped system authority.
- Preconditions and guards · Validate current catalog eligibility, validate current access and revision.
- Effects · Record the attributed transition and preserve historical snapshots.
- Invalid transition · Refuse without changing confirmed state.
- Concurrency · Reconcile the existing outcome before retrying.
- Audit and feedback · Record redacted history and announce confirmed results or persistent recovery.
- Acceptance · AC-306.

### ST-044 — Deactivate Service

- Status · Proposed.
- Source and target · Service active → Service inactive.
- Trigger · Deactivate.
- Actor and permission · Authorized actor with `products.deactivate` or scoped system authority.
- Preconditions and guards · Preserve historical unit and price, validate current access and revision.
- Effects · Record the attributed transition and preserve historical snapshots.
- Invalid transition · Refuse without changing confirmed state.
- Concurrency · Reconcile the existing outcome before retrying.
- Audit and feedback · Record redacted history and announce confirmed results or persistent recovery.
- Acceptance · AC-307.

### ST-045 — Reactivate Service

- Status · Proposed.
- Source and target · Service inactive → Service active.
- Trigger · Reactivate.
- Actor and permission · Authorized actor with `products.reactivate` or scoped system authority.
- Preconditions and guards · Validate current unit and pricing, validate current access and revision.
- Effects · Record the attributed transition and preserve historical snapshots.
- Invalid transition · Refuse without changing confirmed state.
- Concurrency · Reconcile the existing outcome before retrying.
- Audit and feedback · Record redacted history and announce confirmed results or persistent recovery.
- Acceptance · AC-308.

### ST-046 — Deactivate Price

- Status · Proposed.
- Source and target · Price List active → Price List inactive.
- Trigger · Deactivate.
- Actor and permission · Authorized actor with `price_lists.manage` or scoped system authority.
- Preconditions and guards · Retain historical entries and block new selection, validate current access and revision.
- Effects · Record the attributed transition and preserve historical snapshots.
- Invalid transition · Refuse without changing confirmed state.
- Concurrency · Reconcile the existing outcome before retrying.
- Audit and feedback · Record redacted history and announce confirmed results or persistent recovery.
- Acceptance · AC-309.

### ST-047 — Activate Price

- Status · Proposed.
- Source and target · Price List inactive → Price List active.
- Trigger · Activate.
- Actor and permission · Authorized actor with `price_lists.manage` or scoped system authority.
- Preconditions and guards · Validate currency, dates and conflicts, validate current access and revision.
- Effects · Record the attributed transition and preserve historical snapshots.
- Invalid transition · Refuse without changing confirmed state.
- Concurrency · Reconcile the existing outcome before retrying.
- Audit and feedback · Record redacted history and announce confirmed results or persistent recovery.
- Acceptance · AC-310.

### ST-048 — Deactivate Discount

- Status · Proposed.
- Source and target · Discount active → Discount inactive.
- Trigger · Deactivate.
- Actor and permission · Authorized actor with `discounts.manage` or scoped system authority.
- Preconditions and guards · Preserve applied historical discounts, validate current access and revision.
- Effects · Record the attributed transition and preserve historical snapshots.
- Invalid transition · Refuse without changing confirmed state.
- Concurrency · Reconcile the existing outcome before retrying.
- Audit and feedback · Record redacted history and announce confirmed results or persistent recovery.
- Acceptance · AC-311.

### ST-049 — Activate Tax

- Status · Proposed.
- Source and target · Tax configuration draft → Tax configuration active.
- Trigger · Activate.
- Actor and permission · Authorized actor with `taxes.manage` or scoped system authority.
- Preconditions and guards · Validate treatment, rate and effective dates, validate current access and revision.
- Effects · Record the attributed transition and preserve historical snapshots.
- Invalid transition · Refuse without changing confirmed state.
- Concurrency · Reconcile the existing outcome before retrying.
- Audit and feedback · Record redacted history and announce confirmed results or persistent recovery.
- Acceptance · AC-312.

### ST-050 — Issue Quote

- Status · Proposed.
- Source and target · Quote Draft → Quote Issued.
- Trigger · Issue.
- Actor and permission · Authorized actor with `quotes.issue` or scoped system authority.
- Preconditions and guards · Validate customer, lines, totals and expiry, freeze snapshot, validate current access and revision.
- Effects · Record the attributed transition and preserve historical snapshots.
- Invalid transition · Refuse without changing confirmed state.
- Concurrency · Reconcile the existing outcome before retrying.
- Audit and feedback · Record redacted history and announce confirmed results or persistent recovery.
- Acceptance · AC-313.

### ST-051 — Revise Quote

- Status · Proposed.
- Source and target · Quote Issued → New Draft version.
- Trigger · Revise.
- Actor and permission · Authorized actor with `quotes.revise` or scoped system authority.
- Preconditions and guards · Preserve prior version and record revision reason, validate current access and revision.
- Effects · Record the attributed transition and preserve historical snapshots.
- Invalid transition · Refuse without changing confirmed state.
- Concurrency · Reconcile the existing outcome before retrying.
- Audit and feedback · Record redacted history and announce confirmed results or persistent recovery.
- Acceptance · AC-314.

### ST-052 — Record acceptance Quote

- Status · Proposed.
- Source and target · Quote Issued → Quote Accepted.
- Trigger · Record acceptance.
- Actor and permission · Authorized actor with `quotes.record_acceptance` or scoped system authority.
- Preconditions and guards · Require eligible unexpired version and evidence, validate current access and revision.
- Effects · Record the attributed transition and preserve historical snapshots.
- Invalid transition · Refuse without changing confirmed state.
- Concurrency · Reconcile the existing outcome before retrying.
- Audit and feedback · Record redacted history and announce confirmed results or persistent recovery.
- Acceptance · AC-305.

### ST-053 — Record rejection Quote

- Status · Proposed.
- Source and target · Quote Issued → Quote Rejected.
- Trigger · Record rejection.
- Actor and permission · Authorized actor with `quotes.record_rejection` or scoped system authority.
- Preconditions and guards · Record attributed customer decision, validate current access and revision.
- Effects · Record the attributed transition and preserve historical snapshots.
- Invalid transition · Refuse without changing confirmed state.
- Concurrency · Reconcile the existing outcome before retrying.
- Audit and feedback · Record redacted history and announce confirmed results or persistent recovery.
- Acceptance · AC-306.

### ST-054 — Expiry reached Quote

- Status · Proposed.
- Source and target · Quote Issued → Quote Expired.
- Trigger · Expiry reached.
- Actor and permission · Authorized actor with `system eligibility` or scoped system authority.
- Preconditions and guards · Evaluate organization-local end date, validate current access and revision.
- Effects · Record the attributed transition and preserve historical snapshots.
- Invalid transition · Refuse without changing confirmed state.
- Concurrency · Reconcile the existing outcome before retrying.
- Audit and feedback · Record redacted history and announce confirmed results or persistent recovery.
- Acceptance · AC-307.

### ST-055 — Cancel Quote

- Status · Proposed.
- Source and target · Quote Issued → Quote Cancelled.
- Trigger · Cancel.
- Actor and permission · Authorized actor with `quotes.cancel` or scoped system authority.
- Preconditions and guards · Require reason and preserve issued terms, validate current access and revision.
- Effects · Record the attributed transition and preserve historical snapshots.
- Invalid transition · Refuse without changing confirmed state.
- Concurrency · Reconcile the existing outcome before retrying.
- Audit and feedback · Record redacted history and announce confirmed results or persistent recovery.
- Acceptance · AC-308.

### ST-056 — Convert Quote

- Status · Proposed.
- Source and target · Quote Accepted → Order created.
- Trigger · Convert.
- Actor and permission · Authorized actor with `quotes.convert and orders.create_from_quote` or scoped system authority.
- Preconditions and guards · Require eligible version and unique conversion, validate current access and revision.
- Effects · Record the attributed transition and preserve historical snapshots.
- Invalid transition · Refuse without changing confirmed state.
- Concurrency · Reconcile the existing outcome before retrying.
- Audit and feedback · Record redacted history and announce confirmed results or persistent recovery.
- Acceptance · AC-309.

### ST-057 — Confirm Order

- Status · Proposed.
- Source and target · Order Draft → Order Confirmed.
- Trigger · Confirm.
- Actor and permission · Authorized actor with `orders.confirm` or scoped system authority.
- Preconditions and guards · Validate preserved commercial snapshot, validate current access and revision.
- Effects · Record the attributed transition and preserve historical snapshots.
- Invalid transition · Refuse without changing confirmed state.
- Concurrency · Reconcile the existing outcome before retrying.
- Audit and feedback · Record redacted history and announce confirmed results or persistent recovery.
- Acceptance · AC-310.

### ST-058 — Complete Order

- Status · Proposed.
- Source and target · Order Confirmed → Order Completed.
- Trigger · Complete.
- Actor and permission · Authorized actor with `orders.complete` or scoped system authority.
- Preconditions and guards · Record CRM completion without payment assertion, validate current access and revision.
- Effects · Record the attributed transition and preserve historical snapshots.
- Invalid transition · Refuse without changing confirmed state.
- Concurrency · Reconcile the existing outcome before retrying.
- Audit and feedback · Record redacted history and announce confirmed results or persistent recovery.
- Acceptance · AC-311.

### ST-059 — Cancel Order

- Status · Proposed.
- Source and target · Order Confirmed → Order Cancelled.
- Trigger · Cancel.
- Actor and permission · Authorized actor with `orders.cancel` or scoped system authority.
- Preconditions and guards · Require reason and preserve source relationships, validate current access and revision.
- Effects · Record the attributed transition and preserve historical snapshots.
- Invalid transition · Refuse without changing confirmed state.
- Concurrency · Reconcile the existing outcome before retrying.
- Audit and feedback · Record redacted history and announce confirmed results or persistent recovery.
- Acceptance · AC-312.

## User stories and use cases

### US-023 — configure catalog prices

- Status · Proposed.
- As Administrator, I want to configure catalog prices so that commercial work remains attributable.

### UC-023 — configure catalog prices

- Status · Proposed.
- Actor · Administrator.
- Preconditions · Current resource permission and eligible scope.
- Trigger and main flow · Validate a dated Price List and publish eligible entries.
- Postcondition · Preserve historical prices.
- Alternative · On denial, stale input or uncertain result preserve confirmed state and reconcile before retry.

### US-024 — review commercial activity

- Status · Proposed.
- As Sales Manager, I want to review commercial activity so that commercial work remains attributable.

### UC-024 — review commercial activity

- Status · Proposed.
- Actor · Sales Manager.
- Preconditions · Current resource permission and eligible scope.
- Trigger and main flow · Filter authorized Quotes and Orders by team.
- Postcondition · See scoped totals by currency.
- Alternative · On denial, stale input or uncertain result preserve confirmed state and reconcile before retry.

### US-025 — build a Quote

- Status · Proposed.
- As Sales Representative, I want to build a Quote so that commercial work remains attributable.

### UC-025 — build a Quote

- Status · Proposed.
- Actor · Sales Representative.
- Preconditions · Current resource permission and eligible scope.
- Trigger and main flow · Add lines, resolve prices and validate totals.
- Postcondition · Issue an immutable version.
- Alternative · On denial, stale input or uncertain result preserve confirmed state and reconcile before retry.

### US-026 — record acceptance

- Status · Proposed.
- As Account Manager, I want to record acceptance so that commercial work remains attributable.

### UC-026 — record acceptance

- Status · Proposed.
- Actor · Account Manager.
- Preconditions · Current resource permission and eligible scope.
- Trigger and main flow · Select the eligible issued version and record evidence.
- Postcondition · Preserve the accepted version.
- Alternative · On denial, stale input or uncertain result preserve confirmed state and reconcile before retry.

### US-027 — compare commercial measures

- Status · Proposed.
- As Analyst, I want to compare commercial measures so that commercial work remains attributable.

### UC-027 — compare commercial measures

- Status · Proposed.
- Actor · Analyst.
- Preconditions · Current resource permission and eligible scope.
- Trigger and main flow · Select a cohort and currency.
- Postcondition · Separate Quote and Order values.
- Alternative · On denial, stale input or uncertain result preserve confirmed state and reconcile before retry.

### US-028 — inspect an Order

- Status · Proposed.
- As Viewer, I want to inspect an Order so that commercial work remains attributable.

### UC-028 — inspect an Order

- Status · Proposed.
- Actor · Viewer.
- Preconditions · Current resource permission and eligible scope.
- Trigger and main flow · Open permitted details and history.
- Postcondition · Read the historical snapshot.
- Alternative · On denial, stale input or uncertain result preserve confirmed state and reconcile before retry.

### US-029 — review an override

- Status · Proposed.
- As Authorized custom-role user, I want to review an override so that commercial work remains attributable.

### UC-029 — review an override

- Status · Proposed.
- Actor · Authorized custom-role user.
- Preconditions · Current resource permission and eligible scope.
- Trigger and main flow · Request a price change under a separate grant.
- Postcondition · Record the reason or refuse safely.
- Alternative · On denial, stale input or uncertain result preserve confirmed state and reconcile before retry.

### US-030 — reconcile conversion

- Status · Proposed.
- As System-controlled process, I want to reconcile conversion so that commercial work remains attributable.

### UC-030 — reconcile conversion

- Status · Proposed.
- Actor · System-controlled process.
- Preconditions · Current resource permission and eligible scope.
- Trigger and main flow · Inspect the outcome after an interrupted request.
- Postcondition · Preserve one Order and safe recovery.
- Alternative · On denial, stale input or uncertain result preserve confirmed state and reconcile before retry.

## Edge cases

### EC-033 — Duplicate SKU race

- Status · Proposed.
- Expected · Accept at most one normalized identifier.
- Recovery · Refresh eligible state and preserve attribution.

### EC-034 — Overlapping list entries

- Status · Proposed.
- Expected · Refuse ambiguous price selection.
- Recovery · Refresh eligible state and preserve attribution.

### EC-035 — Inactive item during editing

- Status · Proposed.
- Expected · Flag remediation before issuance.
- Recovery · Refresh eligible state and preserve attribution.

### EC-036 — Tax changes during calculation

- Status · Proposed.
- Expected · Require a fresh validated preview.
- Recovery · Refresh eligible state and preserve attribution.

### EC-037 — Fractional unit mismatch

- Status · Proposed.
- Expected · Reject unsupported precision.
- Recovery · Refresh eligible state and preserve attribution.

### EC-038 — Unknown price

- Status · Proposed.
- Expected · Block issuance while preserving other input.
- Recovery · Refresh eligible state and preserve attribution.

### EC-039 — Discount exceeds base

- Status · Proposed.
- Expected · Reject negative totals.
- Recovery · Refresh eligible state and preserve attribution.

### EC-040 — Rounding residual

- Status · Proposed.
- Expected · Use the reviewed deterministic allocation policy.
- Recovery · Refresh eligible state and preserve attribution.

### EC-041 — Concurrent issuance

- Status · Proposed.
- Expected · Freeze only one version.
- Recovery · Refresh eligible state and preserve attribution.

### EC-042 — Concurrent acceptance

- Status · Proposed.
- Expected · Record one eligible decision.
- Recovery · Refresh eligible state and preserve attribution.

### EC-043 — Expired acceptance

- Status · Proposed.
- Expected · Refuse after the validity boundary.
- Recovery · Refresh eligible state and preserve attribution.

### EC-044 — Concurrent conversion

- Status · Proposed.
- Expected · Create at most one Order.
- Recovery · Refresh eligible state and preserve attribution.

### EC-045 — Number allocation failure

- Status · Proposed.
- Expected · Do not confirm an unnumbered Order.
- Recovery · Refresh eligible state and preserve attribution.

### EC-046 — Permission revoked

- Status · Proposed.
- Expected · Refuse the mutation using current authority.
- Recovery · Refresh eligible state and preserve attribution.

### EC-047 — Concurrent cancellation

- Status · Proposed.
- Expected · Preserve one cancellation event.
- Recovery · Refresh eligible state and preserve attribution.

### EC-048 — Interrupted response

- Status · Proposed.
- Expected · Reconcile the confirmed outcome before retry.
- Recovery · Refresh eligible state and preserve attribution.

## Shared acceptance criteria

### AC-305 — Commercial integrity

- Status · Proposed.
- Given · An authorized user lacks access to a related document.
- When · The user opens a commercial record.
- Then · Omit restricted details and aggregate values.

### AC-306 — Commercial integrity

- Status · Proposed.
- Given · A Quote has a duplicate conversion request.
- When · Both requests complete.
- Then · Return one authorized outcome without duplicate Orders.

### AC-307 — Commercial integrity

- Status · Proposed.
- Given · An issued version exists.
- When · A catalog price changes.
- Then · Preserve the issued prices and totals.

### AC-308 — Commercial integrity

- Status · Proposed.
- Given · A Quote expires at the organization-local boundary.
- When · Acceptance is requested after that boundary.
- Then · Reject acceptance and preserve history.

### AC-309 — Commercial integrity

- Status · Proposed.
- Given · A user requests an incompatible currency.
- When · A line is validated.
- Then · Block issuance without silent conversion.

### AC-310 — Commercial integrity

- Status · Proposed.
- Given · A fixed discount exceeds the eligible base.
- When · Totals are calculated.
- Then · Reject the discount without a negative total.

### AC-311 — Commercial integrity

- Status · Proposed.
- Given · A user selects a Persian issued version.
- When · PDF generation is requested.
- Then · Use the selected snapshot with RTL, localized dates and readable pagination.

### AC-312 — Commercial integrity

- Status · Proposed.
- Given · A keyboard user enables reduced motion.
- When · The user edits and reorders lines.
- Then · Preserve focus and suppress nonessential animation.

### AC-313 — Commercial integrity

- Status · Proposed.
- Given · A cancellation outcome is uncertain.
- When · The user retries.
- Then · Reconcile the existing outcome before any new change.

### AC-314 — Commercial integrity

- Status · Proposed.
- Given · A report contains different currencies and lifecycle stages.
- When · Totals are requested.
- Then · Group by currency and lifecycle without treating Order Value as payment.

### NFR-013 — Exact financial integrity and permission-safe aggregates

- Status · Proposed.
- Requirement · The system MUST preserve exact financial integrity and permission-safe aggregates across commercial operations.
- Verification · Review observable authorized, denied and recovery outcomes against the linked criterion. WCAG 2.2 AA remains a target where applicable.
- Acceptance · AC-314.
- Questions · OQ-079, OQ-089 where applicable.

### NFR-014 — Persian and English canonical and localized presentation

- Status · Proposed.
- Requirement · The system MUST preserve persian and english canonical and localized presentation across commercial operations.
- Verification · Review observable authorized, denied and recovery outcomes against the linked criterion. WCAG 2.2 AA remains a target where applicable.
- Acceptance · AC-311.
- Questions · OQ-079, OQ-089 where applicable.

### NFR-015 — Keyboard accessibility and reduced motion

- Status · Proposed.
- Requirement · The system MUST preserve keyboard accessibility and reduced motion across commercial operations.
- Verification · Review observable authorized, denied and recovery outcomes against the linked criterion. WCAG 2.2 AA remains a target where applicable.
- Acceptance · AC-312.
- Questions · OQ-079, OQ-089 where applicable.

### NFR-016 — Reliable recovery and historical integrity

- Status · Proposed.
- Requirement · The system MUST preserve reliable recovery and historical integrity across commercial operations.
- Verification · Review observable authorized, denied and recovery outcomes against the linked criterion. WCAG 2.2 AA remains a target where applicable.
- Acceptance · AC-313.
- Questions · OQ-079, OQ-089 where applicable.

## Calculation and interaction boundaries

A selected Price List must be active, within its effective period and eligible for the customer or team. A default is a selection aid subject to eligibility. Conflicting entries require resolution. Explicit currency changes on a Draft require a price review and confirmation of affected lines. Preserve valid input when a price expires or an item becomes inactive.

A Draft can contain incomplete lines. Issuance requires an eligible customer, at least one valid line, currency, validated totals and a valid expiration policy. A Deal is optional. Acceptance records the selected issued version, actor, time and evidence. A superseded version cannot receive a new acceptance. Expiration uses the organization time zone and the end of the selected date under the proposed policy. A revision creates a new Draft and requires a reason. PDF generation never issues or accepts a Quote.

Order conversion creates a Draft Order under the proposed lifecycle. One Order is permitted per Quote across versions. The accepted version and its commercial snapshot remain bound to the Order. Validate owner and assignment eligibility independently. Confirmation freezes the confirmed record. Completion records CRM status. Cancellation requires a reason and confirmation and preserves the original number and all line values. Replacement requires a separately approved policy and cannot be inferred from cancellation under OQ-085.

## Concurrent changes and recovery

Concurrent SKU changes must preserve uniqueness. Overlapping effective prices cannot silently win by arrival order. Recheck list activation, item eligibility, tax and discount versions during issuance. Reject stale edits and retain valid input. Concurrent issue, revision and acceptance must bind decisions to a single eligible version. Recheck expiration, customer archival and Deal access during conversion. Concurrent conversion must create at most one Order and one successful history event. Number allocation failure must not confirm an unnumbered Order. Concurrent cancellation must preserve one cancellation. On permission revocation refuse the mutation. On a lost response reconcile current authorized state before retry.

## Audit and notifications

Attribute catalog, pricing, discount and tax configuration changes, overrides, issuance, revision, acceptance, rejection, expiry, conversion, confirmation, completion, cancellation and sensitive exports. Record actor, resource, action, outcome, timestamp and redacted relevant changes. Maintain business history independently of security audit. Notify eligible owners or assignees of material events only under Phase 02.8 rules. Expiration reminders and follow-up tasks depend on Tasks and Calendar. Ordinary edits and calculation previews do not create persistent notifications.

## Interaction details

Line controls support keyboard add, remove and reorder where permitted. Preserve focus and valid values after validation failures. On narrow screens retain labels, amounts and currency in an accessible reading order. Show calculation progress without flashing totals. Use localized field errors and a persistent summary for blocking failures. Display canonical identifiers unchanged and isolate mixed-direction values. Format decimal and grouping separators for the locale while retaining canonical amounts. PDF language selection may differ from the interface language. Select the historical version before generation and preserve readable repeated headers and page numbers across pages. No actual PDF or export is generated in this phase.

## Approved commercial boundaries

PD-026 records the approved policies. A successful conversion creates one Order per Quote across all versions. Cancellation never restores conversion eligibility, reopens a Quote or Deal, creates a refund or produces a replacement. Issued terms remain immutable. OQ-091 and OQ-092 establish exact arithmetic and unit-specific quantity policy. Representation, precision and unit boundaries remain for Domain Modeling. Tax jurisdiction and coordination remain open under OQ-090 and OQ-089. Refer to the [Open Questions register](open-questions.md) for provenance and remaining choices.

## Final approved policy integration

PD-027 records the approved product boundaries. The following policies govern the related detailed proposals. Technical decisions and individual requirement approvals remain separate.

- [OQ-091](open-questions.md) — Financial calculations must use exact arithmetic semantics and deterministic rounding.

- [OQ-092](open-questions.md) — Quantity precision, supported fractional quantities, and valid quantity boundaries depend on the Unit of Measure.

- [OQ-093](open-questions.md) — Apply item-level discounts first.

- [OQ-094](open-questions.md) — SKU must be unique and have stable identity semantics.
