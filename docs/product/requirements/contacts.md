# Contacts

## Workflow guidance

The following examples elaborate the proposed requirements below. Shared relationship, authorization and integrity rules are owned by [customer management](customer-management.md).

- Listing uses the current permission-filtered result set for search, owner, company, team, geography, tag and segment filters. Column preferences and selection must remain usable on narrow screens. Selection across pages needs an explicit selection boundary and a fresh eligibility check.
- Contact details show independently permitted sections. A missing or restricted company, deal, file or event must not expose its identity through counts or links.
- Creation and editing preserve original Persian and English names. Compare approved email, phone and name-with-Company signals for matching, while allowing legitimate shared channels. Show authorized duplicate candidates and record the reason for any authorized override. Merge remains outside the approved feature scope.
- Association changes preserve dated links. Independent contacts are allowed in the proposed model. Changing a company does not move deals, quotes, orders, owners or teams. Validate both endpoints again when a link changes.
- Tags are reusable labels. Initial Segments have manual membership. Dynamic rules require separate evaluation. Independent private note audiences are outside initial scope.
- Notes retain author and timestamps. File operations require current access to the parent and file. Show upload progress, retain valid input after failure and prevent access to incomplete files. File limits, retention and rich text remain open.
- Timelines use event time and actor attribution, with permission-aware incremental retrieval. Deal summaries and navigation require independent deal access. Business events remain separate from security audit.
- Bulk actions and import preview show eligible scope and per-record outcomes. CSV and spreadsheet mapping must validate required fields, duplicates, owners and company links. Export uses an authorized field allowlist and neutralizes formula injection. The shared Import & Export module remains owned by Phase 02.9.

Status · Proposed. The approved catalog defines planning scope. Approved policies follow PD-023 and PD-024. Remaining detailed rules and grants require review. Shared policies are in [customer management](customer-management.md), [organization and access](organization-and-access.md), and the [permission registry](permission-registry.md).

Primary module · MOD-03.

## FR-042 — Contacts List

**Feature and module** — F-03-01, MOD-03.
**Sources** — PD-002, PD-003, PD-020, STD-019, STD-012.
**Actor** — Authorized user.
**Precondition** — Valid session and contacts.view grant.
**Requirement** — The system MUST satisfy the following behavior. List only eligible contacts with scoped search, sort, filters, pagination, column preferences and selection. Distinguish empty, filtered, inaccessible and failed results without revealing hidden counts.
**Related rules** — BR-026, BR-035, BR-039.
**Open questions** — None specific.
**Acceptance** — AC-087, AC-088.
**Status** — Proposed.

### AC-087 — Contacts List permitted outcome

**Related** — FR-042, F-03-01.
**Given** — Valid session and contacts.view grant.
**When** — A user filters by an authorized team.
**Then** — Only eligible rows and counts appear; selection retains its defined filter boundary.
**Status** — Proposed. Not executed.

### AC-088 — Contacts List guarded outcome

**Related** — FR-042, F-03-01.
**Given** — The relevant access and integrity guards apply.
**When** — A user lacks contact access.
**Then** — No contact data or hidden counts are returned.
**Status** — Proposed. Not executed.

## FR-043 — Contact Details

**Feature and module** — F-03-02, MOD-03.
**Sources** — PD-002, PD-003, PD-020, STD-019, STD-012.
**Actor** — Authorized user.
**Precondition** — Contact identifier supplied.
**Requirement** — The system MUST satisfy the following behavior. Show identity, permitted fields, relationships and contextual actions. Independently authorize every related section and indicate archived state.
**Related rules** — BR-026, BR-027, BR-036.
**Open questions** — None specific.
**Acceptance** — AC-089, AC-090.
**Status** — Proposed.

### AC-089 — Contact Details permitted outcome

**Related** — FR-043, F-03-02.
**Given** — Contact identifier supplied.
**When** — A permitted contact has a restricted company.
**Then** — Contact details appear without restricted company data.
**Status** — Proposed. Not executed.

### AC-090 — Contact Details guarded outcome

**Related** — FR-043, F-03-02.
**Given** — The relevant access and integrity guards apply.
**When** — An inaccessible contact is requested.
**Then** — Return a safe unavailable state without record details.
**Status** — Proposed. Not executed.

## FR-044 — Create / Edit / Delete

**Feature and module** — F-03-03, MOD-03.
**Sources** — PD-002, PD-003, PD-020, STD-019, STD-012.
**Actor** — Authorized editor.
**Precondition** — Current action grant and valid input.
**Requirement** — A Contact MUST have a non-empty valid display name and one eligible active owner at creation. Other profile fields are optional unless a specific workflow requires them. Preserve original names. Permanent deletion MUST remain disabled until retention and dependency policies permit it.
**Related rules** — BR-025, BR-029, BR-030, BR-031, BR-040.
**Policy decisions** — OQ-022, OQ-028, OQ-029.
**Open questions** — OQ-042.
**Acceptance** — AC-091, AC-092.
**Status** — Proposed.

### AC-091 — Create / Edit / Delete permitted outcome

**Related** — FR-044, F-03-03.
**Given** — A valid display name and eligible owner, without email.
**When** — An authorized actor creates a Contact.
**Then** — One active Contact is created with that owner.
**Status** — Proposed. Not executed.

### AC-092 — Create / Edit / Delete guarded outcome

**Related** — FR-044, F-03-03.
**Given** — A missing display name or ineligible owner.
**When** — Creation is submitted.
**Then** — Reject creation without imposing an email requirement.
**Status** — Proposed. Not executed.

## FR-045 — Archive / Restore

**Feature and module** — F-03-04, MOD-03.
**Sources** — PD-002, PD-003, PD-020, STD-019, STD-012.
**Actor** — Authorized editor.
**Precondition** — Current lifecycle permission.
**Requirement** — The system MUST satisfy the following behavior. Archive or restore a contact after checking current state, dependencies and permissions. Preserve related history and restrict new work on archived contacts under the proposed policy.
**Related rules** — BR-029, BR-030, BR-040.
**Policy decisions** — OQ-027.
**Acceptance** — AC-093, AC-094.
**Status** — Proposed.

### AC-093 — Archive / Restore permitted outcome

**Related** — FR-045, F-03-04.
**Given** — An active Contact with historical links.
**When** — An authorized actor archives it.
**Then** — The Contact is archived and links remain intact.
**Status** — Proposed. Not executed.

### AC-094 — Archive / Restore guarded outcome

**Related** — FR-045, F-03-04.
**Given** — An archived Contact.
**When** — A new business association is requested without an explicit exception.
**Then** — Reject the association and preserve history.
**Status** — Proposed. Not executed.

## FR-046 — Contact Avatar

**Feature and module** — F-03-05, MOD-03.
**Sources** — PD-002, PD-003, PD-020, STD-019, STD-012.
**Actor** — Authorized editor.
**Precondition** — Contact update authority.
**Requirement** — The system MUST satisfy the following behavior. Accept only validated image categories within reviewed limits. Support replacement, removal and a localized-name initials fallback. Protect image metadata and access independently.
**Related rules** — BR-033, BR-040.
**Policy decisions** — OQ-032.
**Open questions** — OQ-043.
**Acceptance** — AC-095, AC-096.
**Status** — Proposed.

### AC-095 — Contact Avatar permitted outcome

**Related** — FR-046, F-03-05.
**Given** — Contact update authority.
**When** — An editor replaces an eligible image.
**Then** — The confirmed avatar changes and the previous file follows retention policy.
**Status** — Proposed. Not executed.

### AC-096 — Contact Avatar guarded outcome

**Related** — FR-046, F-03-05.
**Given** — The relevant access and integrity guards apply.
**When** — An upload fails validation.
**Then** — Keep the prior avatar and show safe validation.
**Status** — Proposed. Not executed.

## FR-047 — Company Association

**Feature and module** — F-03-06, MOD-03.
**Sources** — PD-002, PD-003, PD-020, STD-019, STD-012.
**Actor** — Authorized editor.
**Precondition** — Contact and company eligibility.
**Requirement** — A Contact MAY have zero or one current primary Company. Preserve historical links and independently authorize both records. Changing the link MUST NOT rewrite Deals, Quotes or Orders.
**Related rules** — BR-027, BR-028, BR-040.
**Policy decisions** — OQ-024.
**Acceptance** — AC-097, AC-098.
**Status** — Approved. Product Owner policy, Phase 02.4 instructions.

### AC-097 — Company Association permitted outcome

**Related** — FR-047, F-03-06.
**Given** — An independent Contact and two eligible Companies.
**When** — The actor changes the primary Company.
**Then** — Only one current link remains and the prior link is historical. Commercial records are unchanged.
**Status** — Proposed. Not executed.

### AC-098 — Company Association guarded outcome

**Related** — FR-047, F-03-06.
**Given** — A Contact already has a primary Company.
**When** — A second simultaneous primary link is requested.
**Then** — Reject the second link without exposing restricted records.
**Status** — Proposed. Not executed.

## FR-048 — Contact Owner

**Feature and module** — F-03-07, MOD-03.
**Sources** — PD-002, PD-003, PD-020, STD-019, STD-012.
**Actor** — Authorized transfer actor.
**Precondition** — Current transfer grant.
**Requirement** — Each Contact MUST have one eligible active owner at assignment and MAY have one independent assigned user. Transfer MUST validate source authority, destination eligibility, team and delegation, preserve history and avoid cascading related ownership. Inactive owners require authorized remediation.
**Related rules** — BR-028, BR-040.
**Policy decisions** — OQ-025, OQ-026.
**Acceptance** — AC-099, AC-100.
**Status** — Approved. Product Owner policy, Phase 02.4 instructions.

### AC-099 — Contact Owner permitted outcome

**Related** — FR-048, F-03-07.
**Given** — A Contact with an eligible owner and optional assignee.
**When** — An authorized transfer to an eligible user and team is confirmed.
**Then** — Update only the Contact owner, preserve the assignee and record attribution.
**Status** — Proposed. Not executed.

### AC-100 — Contact Owner guarded outcome

**Related** — FR-048, F-03-07.
**Given** — A destination owner is inactive or outside delegation.
**When** — A transfer is requested.
**Then** — Reject the transfer and retain the prior owner.
**Status** — Proposed. Not executed.

## FR-049 — Tags & Segments

**Feature and module** — F-03-08, MOD-03.
**Sources** — PD-002, PD-003, PD-020, STD-019, STD-012.
**Actor** — Authorized editor.
**Precondition** — Eligible contact and label authority.
**Requirement** — Tags and Segments MUST remain distinct. Initial Segments MUST use authorized manual membership. Dynamic Segments require separate evaluation. Counts MUST respect current scope.
**Related rules** — BR-032, BR-026.
**Policy decisions** — OQ-030.
**Acceptance** — AC-101, AC-102.
**Status** — Approved. Product Owner policy, Phase 02.4 instructions.

### AC-101 — Tags & Segments permitted outcome

**Related** — FR-049, F-03-08.
**Given** — An authorized user selects a static Segment and eligible Contact.
**When** — The user adds manual membership.
**Then** — Record one membership and show only authorized counts.
**Status** — Proposed. Not executed.

### AC-102 — Tags & Segments guarded outcome

**Related** — FR-049, F-03-08.
**Given** — A user lacks Segment management authority.
**When** — The user requests a membership change.
**Then** — Reject the change. Dynamic rules are unavailable in initial scope.
**Status** — Proposed. Not executed.

## FR-050 — Notes & Attachments

**Feature and module** — F-03-09, MOD-03.
**Sources** — PD-002, PD-003, PD-020, STD-019, STD-012.
**Actor** — Authorized contributor.
**Precondition** — Parent access and applicable contribution grant.
**Requirement** — Note access MUST require current parent access, Note permission, Data Scope and eligibility. Independent private audiences are outside initial scope. Attachments remain supported with controls pending OQ-043.
**Related rules** — BR-033, BR-040.
**Policy decisions** — OQ-031, OQ-032.
**Open questions** — OQ-043 for file controls. OQ-045 defines Note editing and version history.
**Acceptance** — AC-103, AC-104.
**Status** — Proposed.

### AC-103 — Notes & Attachments permitted outcome

**Related** — FR-050, F-03-09.
- Given · The original Note author has current access.
- When · An edit is requested.
- Then · Preserve the previous version, original author and creation time, and record editor and edit time.
**Status** — Proposed. Not executed.

### AC-104 — Notes & Attachments guarded outcome

**Related** — FR-050, F-03-09.
- Given · A different user lacks independent Note edit authority.
- When · An edit is requested.
- Then · Deny the edit without disclosing restricted parent data.
**Status** — Proposed. Not executed.

## FR-051 — Activity Timeline

**Feature and module** — F-03-10, MOD-03.
**Sources** — PD-002, PD-003, PD-020, STD-019, STD-012.
**Actor** — Authorized viewer.
**Precondition** — Contact and event access.
**Requirement** — The system MUST satisfy the following behavior. Show independently authorized business events ordered by event time with actor attribution, localized timestamps, filtering and incremental retrieval. Keep security audit separate.
**Related rules** — BR-039, BR-026.
**Open questions** — None specific.
**Acceptance** — AC-105, AC-106.
**Status** — Proposed.

### AC-105 — Activity Timeline permitted outcome

**Related** — FR-051, F-03-10.
**Given** — Contact and event access.
**When** — A viewer requests a contact timeline.
**Then** — Return authorized events in consistent time order.
**Status** — Proposed. Not executed.

### AC-106 — Activity Timeline guarded outcome

**Related** — FR-051, F-03-10.
**Given** — The relevant access and integrity guards apply.
**When** — An event references an inaccessible deal.
**Then** — Omit protected details and counts.
**Status** — Proposed. Not executed.

## FR-052 — Related Deals

**Feature and module** — F-03-11, MOD-03.
**Sources** — PD-002, PD-003, PD-020, STD-019, STD-012.
**Actor** — Authorized viewer.
**Precondition** — Contact access and independent deal grants.
**Requirement** — The system MUST satisfy the following behavior. List permitted related deal summaries and navigation. Offer creation entry only with the future deal module's authority and current contact eligibility.
**Related rules** — BR-036, BR-026.
**Open questions** — None specific.
**Acceptance** — AC-107, AC-108.
**Status** — Proposed.

### AC-107 — Related Deals permitted outcome

**Related** — FR-052, F-03-11.
**Given** — Contact access and independent deal grants.
**When** — A viewer has access to one of two related deals.
**Then** — Show only the permitted deal and scoped count.
**Status** — Proposed. Not executed.

### AC-108 — Related Deals guarded outcome

**Related** — FR-052, F-03-11.
**Given** — The relevant access and integrity guards apply.
**When** — A deal becomes inaccessible.
**Then** — Withhold its summary and navigation.
**Status** — Proposed. Not executed.

## FR-053 — Duplicate Detection

**Feature and module** — F-03-12, MOD-03.
**Sources** — PD-002, PD-003, PD-020, STD-019, STD-012.
**Actor** — Authorized editor.
**Precondition** — Create, edit or import context.
**Requirement** — Use exact and potential matching signals without treating shared email, phone, name or domain as identity. Reveal only authorized candidates. Overrides require explicit authority and audit attribution. Never merge automatically.
**Related rules** — BR-031, BR-040.
**Policy decisions** — OQ-029.
**Policy** — OQ-046 defines safe matching and authorized reasoned overrides. Matching algorithms remain deferred.
**Acceptance** — AC-109, AC-110.
**Status** — Approved. Product Owner policy, Phase 02.4 instructions.

### AC-109 — Duplicate Detection permitted outcome

**Related** — FR-053, F-03-12.
- Given · A visible Contact matches by email.
- When · A duplicate warning is reviewed.
- Then · Allow an authorized reasoned override without merging or overwriting.
**Status** — Proposed. Not executed.

### AC-110 — Duplicate Detection guarded outcome

**Related** — FR-053, F-03-12.
- Given · A matching record is outside current scope.
- When · A check runs.
- Then · Reveal no identity, count or details.
**Status** — Proposed. Not executed.

## FR-054 — Bulk Actions

**Feature and module** — F-03-13, MOD-03.
**Sources** — PD-002, PD-003, PD-020, STD-019, STD-012.
**Actor** — Authorized bulk actor.
**Precondition** — Eligible selected contacts.
**Requirement** — The system MUST satisfy the following behavior. Support eligible archive, restore, transfer, assignment, tag and export actions. Define page versus filtered selection, confirm high-impact operations and authorize each record and destination. Report partial results and safe retry.
**Related rules** — BR-037, BR-040.
**Policy decisions** — OQ-037.
**Acceptance** — AC-111, AC-112.
**Status** — Proposed.

### AC-111 — Bulk Actions permitted outcome

**Related** — FR-054, F-03-13.
**Given** — Eligible selected contacts.
**When** — A selected set contains eligible and stale contacts.
**Then** — Apply eligible actions and summarize authorized outcomes.
**Status** — Proposed. Not executed.

### AC-112 — Bulk Actions guarded outcome

**Related** — FR-054, F-03-13.
**Given** — The relevant access and integrity guards apply.
**When** — A repeated request follows an uncertain response.
**Then** — Reconcile results before retry without repeating completed changes.
**Status** — Proposed. Not executed.

## FR-055 — Import / Export

**Feature and module** — F-03-14, MOD-03.
**Sources** — PD-002, PD-003, PD-020, STD-019, STD-012.
**Actor** — Authorized data operator.
**Precondition** — Explicit import or export permission.
**Requirement** — Import MUST preview, map columns, validate and resolve duplicate candidates explicitly. Updates require explicit selection and permission. All exports MUST enforce current permissions, record scope and field allowlists.
**Related rules** — BR-038, BR-031, BR-037, BR-040.
**Policy decisions** — OQ-038, OQ-039.
**Acceptance** — AC-113, AC-114.
**Status** — Approved. Product Owner policy, Phase 02.4 instructions.

### AC-113 — Import / Export permitted outcome

**Related** — FR-055, F-03-14.
**Given** — A preview contains a matching existing Contact.
**When** — The user explicitly selects an authorized update.
**Then** — Update only the selected permitted fields after validation.
**Status** — Proposed. Not executed.

### AC-114 — Import / Export guarded outcome

**Related** — FR-055, F-03-14.
**Given** — An export requests a restricted field or an import has unresolved duplicates.
**When** — The operation is submitted.
**Then** — Exclude restricted export data and block unresolved import rows without silently overwriting records.
**Status** — Proposed. Not executed.

## US-009 — maintain contact information

**Story** — As a Sales Representative, I want to maintain contact information, so that I can keep sales relationships current.
**Related** — F-03-03, FR-044.
**Status** — Proposed.

## UC-009 — maintain contact information

**Primary actor** — a Sales Representative. **Secondary actor** — System.
**Precondition** — A current session and applicable action grants.
**Trigger** — The actor requests to maintain contact information.
**Main flow** — Open an eligible record; edit business fields; validate and confirm changes.
**Alternative** — Preserve input after validation failure and reject stale edits.
**Postcondition** — Confirm authorized changes or preserve prior state.
**Related** — FR-044. **Status** — Proposed.

## US-010 — associate a contact with a company

**Story** — As an Account Manager, I want to associate a contact with a company, so that relationship history remains useful.
**Related** — F-03-06, FR-047.
**Status** — Proposed.

## UC-010 — associate a contact with a company

**Primary actor** — an Account Manager. **Secondary actor** — System.
**Precondition** — A current session and applicable action grants.
**Trigger** — The actor requests to associate a contact with a company.
**Main flow** — Select an eligible contact and company; validate both; confirm the association.
**Alternative** — Reject archived or inaccessible destinations without disclosure.
**Postcondition** — Confirm authorized changes or preserve prior state.
**Related** — FR-047. **Status** — Proposed.

## US-011 — review bulk contact changes

**Story** — As an authorized administrator, I want to review bulk contact changes, so that I can reconcile partial outcomes.
**Related** — F-03-13, F-03-14, FR-054, FR-055.
**Status** — Proposed.

## UC-011 — review bulk contact changes

**Primary actor** — an authorized administrator. **Secondary actor** — System.
**Precondition** — A current session and applicable action grants.
**Trigger** — The actor requests to review bulk contact changes.
**Main flow** — Select eligible records; preview scope; confirm; inspect per-record outcomes.
**Alternative** — Recheck uncertain results before retrying outstanding records.
**Postcondition** — Confirm authorized changes or preserve prior state.
**Related** — FR-054, FR-055. **Status** — Proposed.

## ST-019 — Contact · Archive

**Feature / requirement** — F-03-04, FR-045.
**Current state** — Active. **Trigger** — Archive. **Target state** — Archived.
**Actor** — Authorized editor. **Permission** — `contacts.archive` with current eligible scope.
**Guards** — Check dependencies and retain history. Recheck current eligibility at change time.
**Side effects** — Preserve attribution and record a redacted audit event. Notify only eligible recipients under Phase 02.8.
**Invalid or concurrent transition** — Reject stale changes without mutation. Reconcile uncertain outcomes before retry.
**Feedback** — Confirm only completed changes. Explain safe recovery for blocked operations.
**Acceptance** — AC-093, AC-094. **Status** — Proposed.

## ST-020 — Contact · Restore

**Feature / requirement** — F-03-04, FR-045.
**Current state** — Archived. **Trigger** — Restore. **Target state** — Active.
**Actor** — Authorized editor. **Permission** — `contacts.restore` with current eligible scope.
**Guards** — Validate current owner and permissions. Recheck current eligibility at change time.
**Side effects** — Preserve attribution and record a redacted audit event. Notify only eligible recipients under Phase 02.8.
**Invalid or concurrent transition** — Reject stale changes without mutation. Reconcile uncertain outcomes before retry.
**Feedback** — Confirm only completed changes. Explain safe recovery for blocked operations.
**Acceptance** — AC-093, AC-094. **Status** — Proposed.

## ST-021 — Contact–company link · Remove

**Feature / requirement** — F-03-06, FR-047.
**Current state** — Current. **Trigger** — Remove. **Target state** — Historical.
**Actor** — Authorized editor. **Permission** — `contacts.associate_company` with current eligible scope.
**Guards** — Authorize both records and preserve the dated link. Recheck current eligibility at change time.
**Side effects** — Preserve attribution and record a redacted audit event. Notify only eligible recipients under Phase 02.8.
**Invalid or concurrent transition** — Reject stale changes without mutation. Reconcile uncertain outcomes before retry.
**Feedback** — Confirm only completed changes. Explain safe recovery for blocked operations.
**Acceptance** — AC-097, AC-098. **Status** — Proposed.

## EC-013 — Shared contact channel

**Related** — FR-044, AC-091. **Source** — STD-019.
**Trigger** — Two contacts share a business email. **Expected** — Do not reject solely because the email matches.
**Recovery** — Recheck current access and provide actionable redacted feedback.
**Status** — Proposed.

## ST-025 — Contact ownership transfer

**Feature / requirement** — F-03-07, FR-048.
**Current state** — Owned by the current eligible user.
**Trigger** — Confirm an ownership transfer.
**Target state** — Owned by the new eligible user.
**Actor and permission** — Authorized actor with contacts.assign_owner and source and destination authority.
**Guards** — Recheck both users, team eligibility, current owner and delegation at the point of change.
**Side effects** — Preserve prior ownership and attribution. Do not transfer related companies or deals. Record a redacted audit event.
**Invalid or concurrent transition** — Reject a stale or unauthorized transfer and retain the current owner.
**Feedback** — Confirm the actual change or offer a safe status check after interruption. Notify only eligible recipients under Phase 02.8.
**Acceptance** — AC-099, AC-100, AC-144. **Status** — Proposed.

## EC-014 — Hidden duplicate

**Related** — FR-053, AC-109. **Source** — STD-019.
**Trigger** — A possible match is outside the actor's scope. **Expected** — Do not disclose its identity or existence.
**Recovery** — Recheck current access and provide actionable redacted feedback.
**Status** — Proposed.

## EC-015 — Interrupted upload

**Related** — FR-050, AC-103. **Source** — STD-019.
**Trigger** — A file upload stops before validation. **Expected** — Keep the prior avatar or attachment set and prevent exposure.
**Recovery** — Recheck current access and provide actionable redacted feedback.
**Status** — Proposed.

## EC-016 — Uncertain import

**Related** — FR-055, AC-113. **Source** — STD-019.
**Trigger** — An import response is lost after some rows complete. **Expected** — Reconcile row outcomes before any retry.
**Recovery** — Recheck current access and provide actionable redacted feedback.
**Status** — Proposed.

## Commercial history boundary

Commercial documents preserve authorized customer and price snapshots under the proposed [commercial rules](commercial-management.md). Changes to live customer or Deal records do not rewrite issued Quotes or Orders. Current access to each related record remains independent.
