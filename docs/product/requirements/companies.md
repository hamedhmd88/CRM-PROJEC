# Companies

## Workflow guidance

These examples elaborate the proposed requirements below. The [customer management specification](customer-management.md) owns the shared association and ownership rules.

- Lists support scoped search, sorting, pagination, columns, selection and filters for industry, size, location, owner, team and status. Related summaries require independent access.
- Company creation and editing validate display and optional legal names, website and domain. A shared domain or name is a duplicate signal. Archiving preserves contacts and commercial history and does not automatically archive contacts.
- Industry uses stable identifiers and localized labels, including unknown and other. Support exact count, derived or approximate ranges and Unknown. Approved internal bands follow OQ-044. Known zero maps to Non-employer under OQ-113. Reclassification retains history.
- Country, region, city and address remain optional under the approved policy. ISO 3166-1 alpha-2 is a candidate country identifier. Precise coordinates require a business purpose. Dashboard geography uses authorized country aggregates. Regional expansion requires privacy and permission review and meaningful flow origins and destinations. Missing geography remains explicit.
- Related contacts follow the same association rules as Contacts. Related deal visibility is independent. Timeline events retain actor and event time and avoid duplicating one business operation.
- Financial summaries distinguish won deals, open pipeline, quotes and orders. Group by period and currency. A won deal is not proof of collected payment. Sales and commercial modules own final metric definitions and conversion rules.
- Ownership changes preserve historical attribution and do not transfer related contacts, deals or tasks. Bulk classification, ownership, archive and restore operations require per-record authorization and report partial outcomes.

Status · Proposed. The approved catalog defines planning scope. Approved policies follow PD-023 and PD-024. Remaining detailed rules and grants require review. Shared policies are in [customer management](customer-management.md), [organization and access](organization-and-access.md), and the [permission registry](permission-registry.md).

Primary module · MOD-04.

## FR-056 — Companies List

**Feature and module** — F-04-01, MOD-04.
**Sources** — PD-002, PD-003, PD-020, STD-019, STD-012.
**Actor** — Authorized user.
**Precondition** — Current companies.view grant.
**Requirement** — The system MUST satisfy the following behavior. Return scoped companies with search, sort, pagination, filters for industry, size, geography, owner, team and status, column preferences and eligible selection. Restrict related summaries independently.
**Related rules** — BR-026, BR-035, BR-034.
**Open questions** — None specific.
**Acceptance** — AC-115, AC-116.
**Status** — Proposed.

### AC-115 — Companies List permitted outcome

**Related** — FR-056, F-04-01.
**Given** — Current companies.view grant.
**When** — A viewer filters by country and status.
**Then** — Return only eligible companies and authorized summaries.
**Status** — Proposed. Not executed.

### AC-116 — Companies List guarded outcome

**Related** — FR-056, F-04-01.
**Given** — The relevant access and integrity guards apply.
**When** — A query has no accessible matches.
**Then** — Show a safe empty state without hidden counts.
**Status** — Proposed. Not executed.

## FR-057 — Company Details

**Feature and module** — F-04-02, MOD-04.
**Sources** — PD-002, PD-003, PD-020, STD-019, STD-012.
**Actor** — Authorized user.
**Precondition** — Company identifier and current access.
**Requirement** — The system MUST satisfy the following behavior. Show permitted identity, business information, classifications, geography, ownership and independently authorized related sections. Distinguish archived and unavailable states.
**Related rules** — BR-026, BR-027, BR-036.
**Open questions** — None specific.
**Acceptance** — AC-117, AC-118.
**Status** — Proposed.

### AC-117 — Company Details permitted outcome

**Related** — FR-057, F-04-02.
**Given** — Company identifier and current access.
**When** — A viewer opens an archived permitted company.
**Then** — Show its status and authorized history.
**Status** — Proposed. Not executed.

### AC-118 — Company Details guarded outcome

**Related** — FR-057, F-04-02.
**Given** — The relevant access and integrity guards apply.
**When** — A restricted related section is requested.
**Then** — Withhold that section and its counts.
**Status** — Proposed. Not executed.

## FR-058 — Create / Edit / Delete

**Feature and module** — F-04-03, MOD-04.
**Sources** — PD-002, PD-003, PD-020, STD-019, STD-012.
**Actor** — Authorized editor.
**Precondition** — Current action grant.
**Requirement** — A Company MUST have a non-empty valid display name and one eligible active owner at creation. Other fields are optional. Display names are not globally unique. Permanent deletion MUST remain disabled until retention and dependency policies permit it.
**Related rules** — BR-025, BR-029, BR-030, BR-031, BR-040.
**Policy decisions** — OQ-023, OQ-027, OQ-028, OQ-029.
**Open questions** — OQ-042, OQ-046.
**Acceptance** — AC-119, AC-120.
**Status** — Proposed.

### AC-119 — Create / Edit / Delete permitted outcome

**Related** — FR-058, F-04-03.
**Given** — A valid display name and eligible owner.
**When** — An authorized actor creates a Company.
**Then** — Create one Company without requiring country, legal name or industry.
**Status** — Proposed. Not executed.

### AC-120 — Create / Edit / Delete guarded outcome

**Related** — FR-058, F-04-03.
**Given** — A referenced Company has no approved retention policy.
**When** — A deletion is requested.
**Then** — Reject deletion and preserve its relationships.
**Status** — Proposed. Not executed.

## FR-059 — Industry Classification

**Feature and module** — F-04-04, MOD-04.
**Sources** — PD-002, PD-003, PD-020, STD-019, STD-012.
**Actor** — Authorized editor.
**Precondition** — Company update grant.
**Requirement** — Use an internal industry taxonomy with stable identifiers and English and Persian labels. Label changes MUST preserve reporting identity. Custom values and taxonomy lifecycle require separate evaluation.
**Related rules** — BR-034, BR-040.
**Policy decisions** — OQ-033.
**Acceptance** — AC-121, AC-122.
**Status** — Approved. Product Owner policy, Phase 02.4 instructions.

### AC-121 — Industry Classification permitted outcome

**Related** — FR-059, F-04-04.
**Given** — An internal industry identifier has English and Persian labels.
**When** — An authorized actor changes a label.
**Then** — Keep the identifier and historical reporting identity unchanged.
**Status** — Proposed. Not executed.

### AC-122 — Industry Classification guarded outcome

**Related** — FR-059, F-04-04.
**Given** — An unknown industry identifier is submitted.
**When** — The actor saves the change.
**Then** — Reject the change and retain the prior classification.
**Status** — Proposed. Not executed.

## FR-060 — Company Size

**Feature and module** — F-04-05, MOD-04.
**Sources** — PD-002, PD-003, PD-020, PD-029, STD-019, STD-012.
**Actor** — Authorized editor.
**Precondition** — Company update grant.
**Requirement** — Support exact employee count, derived range, approximate range and Unknown. Reject contradictory exact counts and derived ranges. Derive the approved OQ-044 band from an exact count. Preserve approximate and unknown values separately. A known zero maps to Non-employer. Reject negative counts.
**Related rules** — BR-034, BR-040.
**Policy decisions** — OQ-034, OQ-044, OQ-113 and PD-029.
**Acceptance** — AC-123, AC-124.
**Status** — Approved. Product Owner policies in Phases 02.4 and 04.

### AC-123 — Company Size permitted outcome

**Related** — FR-060, F-04-05.
- Given · An exact employee count is 50.
- When · Classification is requested.
- Then · Derive Medium and retain the exact count.
**Status** — Proposed. Not executed.

### AC-124 — Company Size guarded outcome

**Related** — FR-060, F-04-05.
- Given · A known count is zero.
- When · Classification is requested.
- Then · Preserve zero and classify it as Non-employer. Unknown remains unavailable and negative counts are rejected.
**Status** — Proposed. Not executed.

## FR-061 — Geographic Location

**Feature and module** — F-04-06, MOD-04.
**Sources** — PD-002, PD-003, PD-020, STD-019, STD-012.
**Actor** — Authorized editor.
**Precondition** — Company update grant.
**Requirement** — Geography MUST be optional. Preserve stable canonical identifiers separately from localized labels and support unknown values. Do not fabricate coordinates or infer precise locations without a valid source.
**Related rules** — BR-035, BR-040.
**Policy decisions** — OQ-035.
**Acceptance** — AC-125, AC-126.
**Status** — Approved. Product Owner policy, Phase 02.4 instructions.

### AC-125 — Geographic Location permitted outcome

**Related** — FR-061, F-04-06.
**Given** — A Company has no geographic information.
**When** — An authorized actor saves it.
**Then** — Accept missing geography and retain unknown location.
**Status** — Proposed. Not executed.

### AC-126 — Geographic Location guarded outcome

**Related** — FR-061, F-04-06.
**Given** — A location has no verified coordinates.
**When** — A display requests precise coordinates.
**Then** — Do not fabricate a coordinate or infer a precise location.
**Status** — Proposed. Not executed.

## FR-062 — Related Contacts

**Feature and module** — F-04-07, MOD-04.
**Sources** — PD-002, PD-003, PD-020, STD-019, STD-012.
**Actor** — Authorized user.
**Precondition** — Independent company and contact grants.
**Requirement** — List and change Contact associations using the shared zero-or-one primary Company model. Independently authorize both records and preserve historical links without rewriting commercial records.
**Related rules** — BR-027, BR-026, BR-040.
**Policy decisions** — OQ-024.
**Acceptance** — AC-127, AC-128.
**Status** — Approved. Product Owner policy, Phase 02.4 instructions.

### AC-127 — Related Contacts permitted outcome

**Related** — FR-062, F-04-07.
**Given** — A Company has two related Contacts with different access.
**When** — The actor opens related Contacts.
**Then** — Return only independently authorized Contacts and counts.
**Status** — Proposed. Not executed.

### AC-128 — Related Contacts guarded outcome

**Related** — FR-062, F-04-07.
**Given** — A linked Contact changes Company.
**When** — The actor inspects history.
**Then** — Preserve the old link and do not rewrite commercial records.
**Status** — Proposed. Not executed.

## FR-063 — Related Deals

**Feature and module** — F-04-08, MOD-04.
**Sources** — PD-002, PD-003, PD-020, STD-019, STD-012.
**Actor** — Authorized user.
**Precondition** — Independent deal access.
**Requirement** — The system MUST satisfy the following behavior. Show authorized active and historical deal summaries, values and navigation. Recheck company eligibility before offering deal creation. Keep future deal lifecycle rules with Sales.
**Related rules** — BR-036, BR-029, BR-040.
**Open questions** — None specific.
**Acceptance** — AC-129, AC-130.
**Status** — Proposed.

### AC-129 — Related Deals permitted outcome

**Related** — FR-063, F-04-08.
**Given** — Independent deal access.
**When** — A viewer can access one related deal.
**Then** — Display only that deal and its eligible value.
**Status** — Proposed. Not executed.

### AC-130 — Related Deals guarded outcome

**Related** — FR-063, F-04-08.
**Given** — The relevant access and integrity guards apply.
**When** — A company is archived during association.
**Then** — Reject new association until current guards permit it.
**Status** — Proposed. Not executed.

## FR-064 — Revenue Overview

**Feature and module** — F-04-09, MOD-04.
**Sources** — PD-002, PD-003, PD-020, STD-019, STD-012.
**Actor** — Authorized financial viewer.
**Precondition** — Financial grant and eligible source records.
**Requirement** — Keep Open Pipeline Value, Won Deal Value, Quote Value and Order Value distinct. Do not sum overlapping values or equate won value with collected payment. Exact commercial and analytics definitions remain with future modules.
**Related rules** — BR-036, BR-026.
**Policy decisions** — OQ-036.
**Acceptance** — AC-131, AC-132.
**Status** — Approved. Product Owner policy, Phase 02.4 instructions.

### AC-131 — Revenue Overview permitted outcome

**Related** — FR-064, F-04-09.
**Given** — Authorized records include open and won Deals, Quotes and Orders.
**When** — The viewer requests a period summary.
**Then** — Show distinct measures by currency without adding overlapping values.
**Status** — Proposed. Not executed.

### AC-132 — Revenue Overview guarded outcome

**Related** — FR-064, F-04-09.
**Given** — Financial values are outside the viewer's grant.
**When** — The viewer requests a summary.
**Then** — Withhold restricted values and never infer collected payment.
**Status** — Proposed. Not executed.

## FR-065 — Company Timeline

**Feature and module** — F-04-10, MOD-04.
**Sources** — PD-002, PD-003, PD-020, STD-019, STD-012.
**Actor** — Authorized viewer.
**Precondition** — Company and event access.
**Requirement** — The system MUST satisfy the following behavior. Show attributed business events for company changes, associations, deals and commercial activity in event-time order. Deduplicate one operation's events and filter related records independently.
**Related rules** — BR-039, BR-026.
**Open questions** — None specific.
**Acceptance** — AC-133, AC-134.
**Status** — Proposed.

### AC-133 — Company Timeline permitted outcome

**Related** — FR-065, F-04-10.
**Given** — Company and event access.
**When** — A company has a permitted association change.
**Then** — Show one attributed event with localized time.
**Status** — Proposed. Not executed.

### AC-134 — Company Timeline guarded outcome

**Related** — FR-065, F-04-10.
**Given** — The relevant access and integrity guards apply.
**When** — A related event is restricted.
**Then** — Omit protected details and avoid revealing hidden counts.
**Status** — Proposed. Not executed.

## FR-066 — Company Owner

**Feature and module** — F-04-11, MOD-04.
**Sources** — PD-002, PD-003, PD-020, STD-019, STD-012.
**Actor** — Authorized transfer actor.
**Precondition** — Current transfer authority.
**Requirement** — Each Company MUST have one eligible active owner at assignment and MAY have one independent assigned user. Transfer requires source access, explicit transfer authority, eligible destination and delegation checks. Preserve history without cascading ownership.
**Related rules** — BR-028, BR-040.
**Policy decisions** — OQ-025, OQ-026.
**Acceptance** — AC-135, AC-136.
**Status** — Approved. Product Owner policy, Phase 02.4 instructions.

### AC-135 — Company Owner permitted outcome

**Related** — FR-066, F-04-11.
**Given** — A Company has an active owner and a separately assigned user.
**When** — An authorized transfer is confirmed.
**Then** — Change the owner only and retain ownership history.
**Status** — Proposed. Not executed.

### AC-136 — Company Owner guarded outcome

**Related** — FR-066, F-04-11.
**Given** — A destination team is archived.
**When** — The actor requests transfer.
**Then** — Reject the transfer without moving related Contacts or Deals.
**Status** — Proposed. Not executed.

## FR-067 — Bulk Actions

**Feature and module** — F-04-12, MOD-04.
**Sources** — PD-002, PD-003, PD-020, STD-019, STD-012.
**Actor** — Authorized bulk actor.
**Precondition** — Eligible company selection.
**Requirement** — Authorize and validate each selected Company independently. Support partial success for independent operations and all-or-nothing behavior for required business invariants. Report selected, eligible, successful and failed counts with safe details. Reconcile before retry.
**Related rules** — BR-037, BR-029, BR-040.
**Policy decisions** — OQ-037.
**Acceptance** — AC-137, AC-138.
**Status** — Approved. Product Owner policy, Phase 02.4 instructions.

### AC-137 — Bulk Actions permitted outcome

**Related** — FR-067, F-04-12.
**Given** — A selection contains eligible and ineligible Companies.
**When** — An authorized independent bulk action runs.
**Then** — Report selected, eligible, successful and failed counts with safe details.
**Status** — Proposed. Not executed.

### AC-138 — Bulk Actions guarded outcome

**Related** — FR-067, F-04-12.
**Given** — A bulk response is interrupted.
**When** — The actor retries.
**Then** — Reconcile completed records first and retry only outstanding eligible work.
**Status** — Proposed. Not executed.

## US-012 — maintain company ownership

**Story** — As a Sales Manager, I want to maintain company ownership, so that responsibility remains clear.
**Related** — F-04-11, FR-066.
**Status** — Proposed.

## UC-012 — maintain company ownership

**Primary actor** — a Sales Manager. **Secondary actor** — System.
**Precondition** — A current session and applicable action grants.
**Trigger** — The actor requests to maintain company ownership.
**Main flow** — Review current owner and team; validate destination; confirm transfer; inspect history.
**Alternative** — Reject a destination outside delegated scope.
**Postcondition** — Confirm authorized changes or preserve prior state.
**Related** — FR-066. **Status** — Proposed.

## US-013 — review authorized company financial summaries

**Story** — As an Analyst, I want to review authorized company financial summaries, so that I can distinguish pipeline from won value.
**Related** — F-04-09, FR-064.
**Status** — Proposed.

## UC-013 — review authorized company financial summaries

**Primary actor** — an Analyst. **Secondary actor** — System.
**Precondition** — A current session and applicable action grants.
**Trigger** — The actor requests to review authorized company financial summaries.
**Main flow** — Open a permitted company; choose period and currency; inspect independently authorized measures.
**Alternative** — Hide restricted financial measures.
**Postcondition** — Confirm authorized changes or preserve prior state.
**Related** — FR-064. **Status** — Proposed.

## US-014 — classify and locate companies

**Story** — As an authorized custom-role user, I want to classify and locate companies, so that I can find relevant accounts.
**Related** — F-04-04, F-04-06, FR-059, FR-061.
**Status** — Proposed.

## UC-014 — classify and locate companies

**Primary actor** — an authorized custom-role user. **Secondary actor** — System.
**Precondition** — A current session and applicable action grants.
**Trigger** — The actor requests to classify and locate companies.
**Main flow** — Inspect classification and location; validate changes; filter eligible results.
**Alternative** — Reject inconsistent geographic values and retain previous data.
**Postcondition** — Confirm authorized changes or preserve prior state.
**Related** — FR-059, FR-061. **Status** — Proposed.

## ST-022 — Company · Archive

**Feature / requirement** — F-04-03, FR-058.
**Current state** — Active. **Trigger** — Archive. **Target state** — Archived.
**Actor** — Authorized editor. **Permission** — `companies.archive` with current eligible scope.
**Guards** — Check dependencies and preserve linked contacts and commercial history. Recheck current eligibility at change time.
**Side effects** — Preserve attribution and record a redacted audit event. Notify only eligible recipients under Phase 02.8.
**Invalid or concurrent transition** — Reject stale changes without mutation. Reconcile uncertain outcomes before retry.
**Feedback** — Confirm only completed changes. Explain safe recovery for blocked operations.
**Acceptance** — AC-119, AC-120. **Status** — Proposed.

## ST-023 — Company · Restore

**Feature / requirement** — F-04-03, FR-058.
**Current state** — Archived. **Trigger** — Restore. **Target state** — Active.
**Actor** — Authorized editor. **Permission** — `companies.restore` with current eligible scope.
**Guards** — Revalidate current ownership and eligibility. Recheck current eligibility at change time.
**Side effects** — Preserve attribution and record a redacted audit event. Notify only eligible recipients under Phase 02.8.
**Invalid or concurrent transition** — Reject stale changes without mutation. Reconcile uncertain outcomes before retry.
**Feedback** — Confirm only completed changes. Explain safe recovery for blocked operations.
**Acceptance** — AC-119, AC-120. **Status** — Proposed.

## ST-024 — Company ownership · Transfer

**Feature / requirement** — F-04-11, FR-066.
**Current state** — Owned. **Trigger** — Transfer. **Target state** — Owned.
**Actor** — Authorized editor. **Permission** — `companies.assign_owner` with current eligible scope.
**Guards** — Check both source and destination, preserve previous ownership. Recheck current eligibility at change time.
**Side effects** — Preserve attribution and record a redacted audit event. Notify only eligible recipients under Phase 02.8.
**Invalid or concurrent transition** — Reject stale changes without mutation. Reconcile uncertain outcomes before retry.
**Feedback** — Confirm only completed changes. Explain safe recovery for blocked operations.
**Acceptance** — AC-135, AC-136. **Status** — Proposed.

## EC-017 — Duplicate company domain

**Related** — FR-059, AC-121. **Source** — STD-019.
**Trigger** — Two legal entities share a domain. **Expected** — Warn only within authorized scope and retain distinct identities.
**Recovery** — Recheck current access and provide actionable redacted feedback.
**Status** — Proposed.

## EC-018 — Archive during association

**Related** — FR-062, AC-127. **Source** — STD-019.
**Trigger** — A company is archived before contact association. **Expected** — Reject the new link and preserve prior history.
**Recovery** — Recheck current access and provide actionable redacted feedback.
**Status** — Proposed.

## EC-019 — Restricted financial totals

**Related** — FR-064, AC-131. **Source** — STD-019.
**Trigger** — A viewer lacks access to some source records. **Expected** — Exclude unauthorized values and counts.
**Recovery** — Recheck current access and provide actionable redacted feedback.
**Status** — Proposed.

## EC-020 — Concurrent company bulk edits

**Related** — FR-067, AC-137. **Source** — STD-019.
**Trigger** — An overlapping bulk action changes a selected company. **Expected** — Reject stale changes and report partial outcomes.
**Recovery** — Recheck current access and provide actionable redacted feedback.
**Status** — Proposed.

## Commercial history boundary

Commercial documents preserve authorized customer and price snapshots under the proposed [commercial rules](commercial-management.md). Changes to live customer or Deal records do not rewrite issued Quotes or Orders. Current access to each related record remains independent.
