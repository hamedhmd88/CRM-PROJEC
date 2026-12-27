# Customer management

Shared feedback follows FR-040, FR-041, PD-022 and STD-021. Extend the [feedback coverage matrix](feedback-coverage-matrix.md) for customer operations.

Approved customer policies are recorded in PD-023 and PD-024. Detailed implementation-independent proposals remain under review. Shared access rules are owned by [organization and access](organization-and-access.md).

## Conceptual domain

Concepts describe business relationships. Approved cardinalities and required fields follow PD-023. Remaining field and retention details require review. No storage schema is defined.

| Concept | Meaning, eligibility and history | Features | Decisions |
| --- | --- | --- | --- |
| Contact | An independently identifiable person relevant to sales. A non-empty valid display name is required. Business email and phone are optional and may be shared. Preserve original spelling and attribution. | F-03-02, F-03-03 | OQ-022, OQ-029 |
| Company | A business account with a display name and eligible owner. Legal name, domain, business channels and location are optional candidates. Name and domain are not universal identity keys. | F-04-02, F-04-03 | OQ-023, OQ-029 |
| Ownership | Current accountable user for a contact or company. One eligible active owner is required at assignment. Transfer preserves previous owners and time of change. | F-03-07, F-04-11 | OQ-025, OQ-026 |
| Assignment | An explicit work relationship independent of ownership. One optional eligible assignee is supported. Assignment grants only where the action permits Assigned scope. | F-03-07, F-04-11 | OQ-025 |
| Team association | An eligible active team linked to a record. Validate source and destination on transfer. Membership and primary team preferences confer no automatic record access. | F-03-07, F-04-11 | OQ-026 |
| Contact–Company link | A contact may have zero or one current primary company under the approved policy. Retain dated historical links. Validate both endpoints independently and preserve commercial references. | F-03-06, F-04-07 | OQ-024 |
| Industry | A stable classification identifier with localized labels. Unknown and Other are distinct. Retain classification history. | F-04-04 | OQ-033 |
| Company size | An optional employee count or reviewed size band. Unknown remains explicit. Historical values retain their effective time. | F-04-05 | OQ-034 |
| Geography | Optional country, region, city and address with canonical identifiers where applicable. Coordinates require a defined business purpose. Retain historical changes. | F-04-06 | OQ-035 |
| Tag | Reusable label for organization-authorized contact classification. Multiple tags may apply. Remove the association without deleting history. | F-03-08 | OQ-030 |
| Segment | A static set of eligible contacts. Display permission-scoped membership and counts. Dynamic rules require review. | F-03-08 | OQ-030 |
| Note | An attributed business observation linked to a contact. Proposed visibility follows parent access with applicable contribution restrictions. Preserve edit attribution. | F-03-09 | OQ-031 |
| Attachment | A validated file linked to a contact, including avatar where relevant. Content and metadata require authorization. Removal and retention follow the pending policy in OQ-042 and OQ-043. | F-03-05, F-03-09 | OQ-032 |
| Activity reference | A link to an independently authorized business event. Order by event time and preserve actor attribution. Security audit has separate ownership. | F-03-10, F-04-10 | — |
| Deal reference | A link to an independently authorized deal. Status, value and lifecycle remain owned by Sales. Association never moves historical commercial records. | F-03-11, F-04-08 | — |
| Historical relationship | A dated former owner, association or state. Preserve attribution and restrict viewing by current authorization. | F-03-04, F-04-03 | OQ-028 |

## Candidate field handling

| Fields | Proposed handling |
| --- | --- |
| Contact names | Require a displayable identity pending OQ-022. First, last, display name, title and department may be optional. Preserve original scripts. Search uses separate normalized values. |
| Contact channels | Optional business email and phone. Validate syntax and normalize comparison values without overwriting originals. Additional channels require a business purpose. Shared values are permitted. |
| Contact preferences | Preferred language, country, city and address are optional. Limit personal information to the CRM purpose. |
| Company identity | Display name and owner are proposed required values. Legal name, website, domain, business email and phone are optional. Validate URLs and domain comparison values. |
| Company classification | Industry, size and location may be unknown. Validate canonical identifiers and nonnegative counts when supplied. No external taxonomy or numeric bands are approved. |
| Shared metadata | Record lifecycle, creator, creation time, last updater and update time. Restrict sensitive fields by current authority. Historical attribution is immutable to ordinary edits. |

## Shared business rules

## BR-025 — Customer identity

**Features** — F-03-03, F-04-03
**Sources** — PD-020, STD-019, STD-012.
**Actors** — Authorized customer users and system-controlled processes.
**Rule** — Contacts require a non-empty valid display name and one eligible active owner at creation. Email, phone, last name, company and other profile fields are optional unless a specific workflow requires them. Preserve original multilingual names and distinguish identity from display-name equality. Companies require a non-empty valid display name and one eligible active owner at creation. Legal name, website, country, industry, employee count and other fields are optional. Display names are not globally unique.
**Conditions** — Apply to each relevant customer operation. Reject unauthorized changes and preserve existing history.
**Related** — FR-044, FR-058.
**Policy decisions** — OQ-022, OQ-023, OQ-025.
**Status** — Approved. Product Owner policy, Phase 02.4 instructions.

## BR-026 — Scoped access

**Features** — F-03-01, F-03-02, F-04-01, F-04-02
**Sources** — PD-020, STD-019, STD-012.
**Actors** — Authorized customer users and system-controlled processes.
**Rule** — Authorize each action using current resource-specific grants and eligible records. Related records require independent authorization.
**Conditions** — Apply to each relevant customer operation. Reject unauthorized changes and preserve existing history.
**Related** — FR-042, FR-043, FR-049, FR-051, FR-052, FR-056, FR-057, FR-062, FR-064, FR-065.
**Policy decisions** — OQ-040.
**Status** — Approved. Product Owner policy, Phase 02.4 instructions.

## BR-027 — Customer association

**Features** — F-03-06, F-04-07
**Sources** — PD-020, STD-019, STD-012.
**Actors** — Authorized customer users and system-controlled processes.
**Rule** — A Contact has zero or one current primary Company and a Company may have many Contacts. Preserve historical links and independent Contacts. Changing a link MUST NOT rewrite historical Deals, Quotes or Orders.
**Conditions** — Apply to each relevant customer operation. Reject unauthorized changes and preserve existing history.
**Related** — FR-043, FR-047, FR-057, FR-062.
**Policy decisions** — OQ-024.
**Status** — Approved. Product Owner policy, Phase 02.4 instructions.

## BR-028 — Ownership and assignment

**Features** — F-03-07, F-04-11
**Sources** — PD-020, STD-019, STD-012.
**Actors** — Authorized customer users and system-controlled processes.
**Rule** — Each Contact and Company has one active eligible owner at assignment and one optional independent assigned user. Preserve inactive-owner history, identify records for authorized remediation and never silently transfer or delete them. Keep creator, owner, assignee, team and historical actor distinct. Transfer requires current source access, explicit transfer authority, eligible destination owner and team, delegation checks and audit attribution. Related ownership MUST NOT cascade.
**Conditions** — Apply to each relevant customer operation. Reject unauthorized changes and preserve existing history.
**Related** — FR-047, FR-048, FR-066.
**Policy decisions** — OQ-025, OQ-026.
**Status** — Approved. Product Owner policy, Phase 02.4 instructions.

## BR-029 — Archive and restoration

**Features** — F-03-04, F-04-03
**Sources** — PD-020, STD-019, STD-012.
**Actors** — Authorized customer users and system-controlled processes.
**Rule** — Archive and restore are non-destructive. Preserve relationships, commercial history, audit attribution and authorized reporting. Distinguish archived records and restrict new relationships by default. Company archive does not archive Contacts. Exceptions require explicit policy.
**Conditions** — Apply to each relevant customer operation. Reject unauthorized changes and preserve existing history.
**Related** — FR-044, FR-045, FR-058, FR-063, FR-067.
**Policy decisions** — OQ-027.
**Status** — Approved. Product Owner policy, Phase 02.4 instructions.

## BR-030 — Deletion integrity

**Features** — F-03-03, F-04-03
**Sources** — PD-020, STD-019, STD-012.
**Actors** — Authorized customer users and system-controlled processes.
**Rule** — Permanent deletion requires explicit permission, confirmation, dependency eligibility, retention policy, audit attribution and historical safeguards. Disable it until retention and dependency policies exist. Never cascade commercial deletion. Retention durations and anonymization remain open.
**Conditions** — Apply to each relevant customer operation. Reject unauthorized changes and preserve existing history.
**Related** — FR-044, FR-045, FR-058.
**Policy decisions** — OQ-028.
**Open questions** — OQ-042.
**Status** — Approved. Product Owner policy, Phase 02.4 instructions.

## BR-031 — Duplicate privacy

**Features** — F-03-12, F-03-03, F-04-03
**Sources** — PD-020, STD-019, STD-012.
**Actors** — Authorized customer users and system-controlled processes.
**Rule** — Use exact and similarity matching on approved signals under OQ-046. Contact and Lead signals include email, phone and name with Company. Company signals include domain, registration identifier and name with country. Use permission-safe warnings and explicitly authorized reasoned overrides with audit attribution. Preserve shared channels and archived matches. Do not reveal hidden identities, counts or details, automatically merge, or treat matching email, phone, name or domain as definitive identity.
**Conditions** — Apply to each relevant customer operation. Reject unauthorized changes and preserve existing history.
**Related** — FR-044, FR-053, FR-055, FR-058.
**Policy decisions** — OQ-029.
**Open questions** — OQ-046.
**Status** — Approved. Product Owner policy, Phase 02.4 instructions.

## BR-032 — Tags and segments

**Features** — F-03-08
**Sources** — PD-020, STD-019, STD-012.
**Actors** — Authorized customer users and system-controlled processes.
**Rule** — Static Segments with authorized manual membership are the initial direction. Dynamic Segments require separate evaluation. Tags and Segments remain distinct.
**Conditions** — Apply to each relevant customer operation. Reject unauthorized changes and preserve existing history.
**Related** — FR-049.
**Policy decisions** — OQ-030.
**Status** — Approved. Product Owner policy, Phase 02.4 instructions.

## BR-033 — Notes and files

**Features** — F-03-09, F-03-05
**Sources** — PD-020, STD-019, STD-012.
**Actors** — Authorized customer users and system-controlled processes.
**Rule** — Note access requires current parent authorization, applicable Note permissions, Data Scope and record eligibility. Independent private audiences and sharing are outside initial scope. Attachment capability remains in scope. Architecture and security design determine categories, size and count limits, content validation, secure storage and download, unsafe content, interruptions, orphan cleanup, retention and sensitive data protection. No provider is selected.
**Conditions** — Apply to each relevant customer operation. Reject unauthorized changes and preserve existing history.
**Related** — FR-046, FR-050.
**Policy decisions** — OQ-031, OQ-032.
**Open questions** — OQ-043, OQ-045.
**Status** — Approved. Product Owner policy, Phase 02.4 instructions.

## BR-034 — Classification

**Features** — F-04-04, F-04-05
**Sources** — PD-020, PD-029, STD-019, STD-012.
**Actors** — Authorized customer users and system-controlled processes.
**Rule** — Use an internal industry taxonomy with stable identifiers and localized English and Persian labels. Label changes preserve reporting. Custom values and taxonomy lifecycle require separate evaluation. Do not adopt an external taxonomy without review. Support exact employee count, derived range, approximate range when count is unknown, and Unknown. Prevent contradictory count and range. Approved internal bands are Micro 1–9, Small 10–49, Medium 50–249, Large 250–999 and Enterprise 1000 or more. OQ-113 classifies known zero as Non-employer. Unknown means unavailable. Reject negative counts.
**Conditions** — Apply to each relevant customer operation. Reject unauthorized changes and preserve existing history.
**Related** — FR-056, FR-059, FR-060.
**Policy decisions** — OQ-033, OQ-034.
**Policy decisions** — OQ-044, OQ-113.
**Status** — Approved. Product Owner policy, Phase 02.4 instructions.

## BR-035 — Geographic integrity

**Features** — F-04-06
**Sources** — PD-020, STD-019, STD-012.
**Actors** — Authorized customer users and system-controlled processes.
**Rule** — Geography is optional. Use stable standardized identifiers where applicable and preserve canonical values separately from localized labels. Support unknown geography. Do not fabricate coordinates or infer precision without a valid source. Preserve Global Sales Map dependencies.
**Conditions** — Apply to each relevant customer operation. Reject unauthorized changes and preserve existing history.
**Related** — FR-042, FR-056, FR-061.
**Policy decisions** — OQ-035.
**Status** — Approved. Product Owner policy, Phase 02.4 instructions.

## BR-036 — Commercial visibility

**Features** — F-03-11, F-04-08, F-04-09
**Sources** — PD-020, STD-019, STD-012.
**Actors** — Authorized customer users and system-controlled processes.
**Rule** — Keep Open Pipeline Value, Won Deal Value, Quote Value and Order Value distinct. Avoid summing overlapping lifecycle measures or equating won value with collected payments. Exact commercial and analytics definitions remain future work.
**Conditions** — Apply to each relevant customer operation. Reject unauthorized changes and preserve existing history.
**Related** — FR-043, FR-052, FR-057, FR-063, FR-064.
**Policy decisions** — OQ-036.
**Status** — Approved. Product Owner policy, Phase 02.4 instructions.

## BR-037 — Bulk integrity

**Features** — F-03-13, F-04-12
**Sources** — PD-020, STD-019, STD-012.
**Actors** — Authorized customer users and system-controlled processes.
**Rule** — Authorize and validate every record independently. Support partial success for independent operations and all-or-nothing behavior where business invariants require it. Report selected, eligible, successful and failed counts with safe details. Confirm as appropriate, audit, reconcile uncertainty and retry only outstanding work.
**Conditions** — Apply to each relevant customer operation. Reject unauthorized changes and preserve existing history.
**Related** — FR-054, FR-055, FR-067.
**Policy decisions** — OQ-037.
**Status** — Approved. Product Owner policy, Phase 02.4 instructions.

## BR-038 — Import and export

**Features** — F-03-14
**Sources** — PD-020, STD-019, STD-012.
**Actors** — Authorized customer users and system-controlled processes.
**Rule** — Require preview, column mapping, validation, duplicate detection and explicit resolution. Authorize creation and updates separately. Existing records MUST NOT be silently overwritten. Updates require explicit selection and permission. Report errors safely. Shared import/export remains Phase 02.9. All export formats MUST respect current effective permissions, Data Scope, authorized selection, field allowlists and sensitive information restrictions. Export cannot bypass access controls.
**Conditions** — Apply to each relevant customer operation. Reject unauthorized changes and preserve existing history.
**Related** — FR-055.
**Policy decisions** — OQ-038, OQ-039.
**Status** — Approved. Product Owner policy, Phase 02.4 instructions.

## BR-039 — Activity provenance

**Features** — F-03-10, F-04-10
**Sources** — PD-020, STD-019, STD-012.
**Actors** — Authorized customer users and system-controlled processes.
**Rule** — Order business events by recorded event time with actor attribution. Filter related events independently and avoid duplicate events for one operation. Keep security audit separate.
**Conditions** — Apply to each relevant customer operation. Reject unauthorized changes and preserve existing history.
**Related** — FR-042, FR-051, FR-065.
**Open questions** — None specific.
**Status** — Proposed.

## BR-040 — Concurrent changes

**Features** — F-03-03, F-04-03, F-03-13, F-04-12
**Sources** — PD-020, STD-019, STD-012.
**Actors** — Authorized customer users and system-controlled processes.
**Rule** — Recheck current authorization, lifecycle and relationships before committing changes. Reject stale conflicting edits and reconcile uncertain outcomes before retry.
**Conditions** — Apply to each relevant customer operation. Reject unauthorized changes and preserve existing history.
**Related** — FR-044, FR-054, FR-058, FR-067.
**Open questions** — None specific.
**Status** — Proposed.

## Cross-module dependencies

Sales owns deal lifecycle and eligibility. Commercial modules own quote, order and financial definitions. Activities and audit modules own their respective events. Settings owns organization-level tags and geographic analytics remain with Dashboard in Phase 02.7. Geographic flows require meaningful authorized origin and destination data. Do not fabricate flows for missing geography.

Bulk selection must distinguish current page, explicitly selected records and a filtered result set. Recheck permissions and eligibility at execution. Summarize completed, rejected and uncertain outcomes without disclosing hidden records. Cancellation may stop remaining work where safe. Retry only reconciled outstanding work.

Customer privacy and cache isolation follow PD-020 and STD-019. Related record counts use authorized underlying records. Retention, privacy deletion and anonymization require separate decisions. No regulatory compliance is claimed.

## Shared quality requirements

### NFR-007 — Customer privacy

**Scope** — F-03-01–F-03-14, F-04-01–F-04-12.
**Sources** — STD-001, STD-010, STD-019, STD-021.
**Actors** — Customer users and system processes.
**Requirement** — Customer queries, caches, exports and aggregates MUST isolate data by current action and record scope. Restricted matches and related records MUST NOT be disclosed.
**Verification method** — Review direct and indirect access with users having disjoint scopes. Not executed.
**Threshold** — Qualitative target pending verification.
**Acceptance** — AC-139.
**Status** — Proposed.

### NFR-008 — Localization

**Scope** — F-03-01–F-03-14, F-04-01–F-04-12.
**Sources** — STD-001, STD-010, STD-019, STD-021.
**Actors** — Customer users and system processes.
**Requirement** — Customer displays and validation MUST support English and Persian, RTL/LTR, mixed text, localized numerals, dates, time zones and currency. Preserve canonical values and original names. Search normalization MUST handle Persian and Arabic variants without changing display values.
**Verification method** — Compare search and display for mixed-script names and canonical identifiers. Not executed.
**Threshold** — Qualitative target pending verification.
**Acceptance** — AC-140.
**Status** — Proposed.

### NFR-009 — Accessible customer workflows

**Scope** — F-03-01–F-03-14, F-04-01–F-04-12.
**Sources** — STD-001, STD-010, STD-019, STD-021.
**Actors** — Customer users and system processes.
**Requirement** — Tables, forms, selectors, file uploads, bulk confirmation and feedback MUST support keyboard operation, focus recovery, accessible names, non-color status and reduced motion. WCAG 2.2 AA remains a target.
**Verification method** — Review keyboard and screen reader scenarios in both locales and themes. Not executed.
**Threshold** — Qualitative target pending verification.
**Acceptance** — AC-141.
**Status** — Proposed.

## Shared acceptance criteria

### AC-139 — Customer privacy

**Related** — NFR-007.
**Given** — A representative customer workflow with different permissions, locales or interaction needs.
**When** — The relevant customer privacy scenario is exercised.
**Then** — Customer queries, caches, exports and aggregates MUST isolate data by current action and record scope. Restricted matches and related records MUST NOT be disclosed.
**Status** — Proposed. Not executed.

### AC-140 — Localization

**Related** — NFR-008.
**Given** — A representative customer workflow with different permissions, locales or interaction needs.
**When** — The relevant localization scenario is exercised.
**Then** — Customer displays and validation MUST support English and Persian, RTL/LTR, mixed text, localized numerals, dates, time zones and currency. Preserve canonical values and original names. Search normalization MUST handle Persian and Arabic variants without changing display values.
**Status** — Proposed. Not executed.

### AC-141 — Accessible customer workflows

**Related** — NFR-009.
**Given** — A representative customer workflow with different permissions, locales or interaction needs.
**When** — The relevant accessible customer workflows scenario is exercised.
**Then** — Tables, forms, selectors, file uploads, bulk confirmation and feedback MUST support keyboard operation, focus recovery, accessible names, non-color status and reduced motion. WCAG 2.2 AA remains a target.
**Status** — Proposed. Not executed.

### AC-142 — Uncertain bulk result

**Related** — BR-037, BR-040, FR-054, FR-067.
**Given** — A bulk request loses its response after some records may have changed.
**When** — The actor checks the outcome.
**Then** — Show confirmed and uncertain results separately. Permit retry only for reconciled eligible work without duplicates.
**Status** — Proposed. Not executed.

### AC-143 — Independent related access

**Related** — BR-026, BR-036.
**Given** — An actor can view a contact but cannot view its company or deals.
**When** — The actor opens related sections.
**Then** — No restricted details or counts are returned.
**Status** — Proposed. Not executed.

### AC-144 — Stale ownership

**Related** — BR-028, BR-040.
**Given** — Ownership changes after an editor opens a record.
**When** — The editor submits a conflicting update.
**Then** — Recheck access and reject the stale change without overwriting the current owner.
**Status** — Proposed. Not executed.

## Audit and notification dependencies

Record actor, affected resource, operation, outcome, timestamp and relevant redacted changes for creation, edits, archive, restore, deletion, transfer, assignment, associations, bulk actions, import/export and sensitive file access. Preserve attribution. Candidate notifications go to authorized owners or managers for material changes, subject to Phase 02.8 recipient rules. Ordinary edits do not require persistent notifications. Business timelines, transient feedback and security audit remain distinct.

## Concurrency and recovery

Recheck grants, lifecycle and destination eligibility at the point of change. Reject conflicting edits and preserve valid form input. Concurrent creation may produce duplicate candidates without imposing unsupported uniqueness. Interrupted uploads must not expose unvalidated files. Reconcile partial or uncertain imports and bulk operations before retry. Technical transaction and storage choices remain open.

## Remaining policy and design decisions

OQ-042 covers retention and anonymization, OQ-043 attachment controls, OQ-044 defines size bands, OQ-045 governs Note editing and OQ-046 governs duplicate warnings. OQ-113 resolves the zero-count classification under PD-029. Permanent deletion remains disabled until retention and dependency policies are defined. Approved policies do not settle technical mechanisms.

## Phase 02.3 acceptance review

Specified indicates defined behavior and acceptance criteria. Individual requirement approvals remain separate. The remaining gaps below prevent a full specification claim.

| Feature | Coverage | Review outcome |
| --- | --- | --- |
| F-03-01 | Partially Specified | List filtering and count scope need review. |
| F-03-02 | Partially Specified | Detail visibility and field disclosure need review. |
| F-03-03 | Partially Specified | Deletion retention and duplicate matching remain open. |
| F-03-04 | Partially Specified | Retention and dependent restoration remain open. |
| F-03-05 | Partially Specified | File controls and limits remain open. |
| F-03-06 | Specified | Primary company cardinality and dated history specified. |
| F-03-07 | Specified | Owner eligibility and transfer history specified. |
| F-03-08 | Specified | Segment membership and approved taxonomy specified. |
| F-03-09 | Partially Specified | Note editing and visibility implementation detail remain open. |
| F-03-10 | Partially Specified | Attachment policy requires file controls and limits. |
| F-03-11 | Partially Specified | Timeline disclosure and history visibility need review. |
| F-03-12 | Specified | OQ-046 specifies safe matching and authorized override. |
| F-03-13 | Partially Specified | Analytics cohorts and permission scope need review. |
| F-03-14 | Partially Specified | Export format and recipient controls need review. |
| F-04-01 | Partially Specified | List filters and count scope need review. |
| F-04-02 | Partially Specified | Detail visibility and field disclosure need review. |
| F-04-03 | Partially Specified | Deletion retention and duplicate matching remain open. |
| F-04-04 | Specified | Stable industry classification and history specified. |
| F-04-05 | Specified | OQ-044 and OQ-113 define count bands and known zero. |
| F-04-06 | Partially Specified | Geographic classification and visibility need review. |
| F-04-07 | Specified | Primary contact relationship and history specified. |
| F-04-08 | Specified | Independent related Deal access and archive guards are specified. |
| F-04-09 | Partially Specified | Revenue metric definitions require review. |
| F-04-10 | Partially Specified | Timeline visibility and history need review. |
| F-04-11 | Specified | Owner eligibility and transfer history specified. |
| F-04-12 | Partially Specified | Bulk operation safeguards require review. |

## Commercial history boundary

Commercial documents preserve authorized customer and price snapshots under the proposed [commercial rules](commercial-management.md). Changes to live customer or Deal records do not rewrite issued Quotes or Orders. Current access to each related record remains independent.
