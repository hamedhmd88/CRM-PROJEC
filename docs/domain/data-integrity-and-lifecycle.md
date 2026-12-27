# Data integrity and lifecycle

## Invariants

### INV-001 — Organization, OrganizationPolicy

One organization owns configuration and its resources. Source BR-001.

### INV-002 — User, Invitation, AuthenticationIdentity, RecoveryCredential, Session, UserProfile

Only valid unexpired credentials and active accounts establish sessions. Revocation and recovery invalidate access according to current policy. Source BR-005.

### INV-003 — Role, Permission, PermissionGrant, RoleAssignment, DelegationBoundary

Effective grants require current action and scope authority. Delegation cannot exceed the administrator boundary. Pending sensitive grants confer no access. Source BR-004.

### INV-004 — Team, TeamMembership

Membership and management alone grant no unrelated permission. Preserve membership intervals and eligible assignments. Source BR-003.

### INV-005 — Contact, Company, ContactCompanyLink

A Contact has at most one current primary Company link. Links do not transfer ownership or grant access. Source BR-027.

### INV-006 — ResponsibilityHistory, Contact, Company

Owner and assignee are independent. Retain attributed transfers and require eligible targets. Source BR-028.

### INV-007 — Company, Industry, Tag, TagAssignment, Segment, SegmentMembership

Stable classification identities survive label changes. Manual segment membership is unique per target and segment. Known zero employees classify as Non-employer, negative counts are invalid and Unknown remains distinct. Sources BR-032, BR-034 and OQ-113.

### INV-008 — Note, NoteVersion, FileReference

Preserve note authors and versions. Files remain inaccessible before validation and current authorization. Source BR-033.

### INV-009 — Lead, LeadHistory

Lead status follows New, Contacted, In Qualification, Qualified, Disqualified and Converted. Conversion ends ordinary editing. Source BR-044.

### INV-010 — ScoringConfiguration, ScoreAssessment, ScoreOverride

Scores use the recorded configuration and explainable components. Missing signals are neutral. Scores range from 0 to 100 and cannot qualify a Lead. Source BR-045.

### INV-011 — LeadConversion

A qualified Lead has at most one successful conversion with one Contact and optional Company and Deal. Authorize each target independently and preserve link versus creation. Source BR-047.

### INV-012 — Deal, DealContact, DealCompany

A Deal requires at least one valid Contact or Company relationship. Owner and assignee remain independent. Source BR-054.

### INV-013 — Pipeline, Stage

An active Pipeline has at least one Open Stage and exactly one Won and Lost Stage. Stage identities survive reordering. Source BR-059.

### INV-014 — DealTransition, ProbabilityOverride, DealCatalogReference

Validate destination and Pipeline on movement. Entering a different Stage resets effective probability. Preserve override and closure history. Deal Value is independent of catalog prices. Source BR-060.

### INV-015 — CatalogItem, CatalogCategory, PriceList, PriceEntry

SKU identity is unique under the approved comparison policy. Select an eligible price list entry or compatible valid base price. Source BR-068.

### INV-016 — DiscountRule, TaxRule

Apply line discount, document discount allocation, then tax. Use deterministic rounding and preserve currency compatibility. Source BR-076.

### INV-017 — Quote, QuoteVersion, QuoteLine, QuoteDecision

Issuance requires a customer and one currency. Issued versions and their financial snapshots are immutable. Corrections create a new version. Source BR-079.

### INV-018 — Order, OrderLine, OrderHistory

An accepted Quote permits at most one Order. Cancellation never restores conversion eligibility. Preserve accepted terms and enforce Order transitions. Source BR-084.

### INV-019 — Task, TaskHistory

Owner and assignee are independent. Preserve completion and reassignment history when reopening. Source BR-095.

### INV-020 — Activity, ActivityLink

Call and meeting details follow their activity kind. Related resources require independent access. Source BR-098.

### INV-021 — RecurrenceSeries, OccurrenceException, Reminder

A series has exactly one source. Exceptions identify a single occurrence. Recheck current access and validity before a reminder. Source BR-096.

### INV-022 — CalendarEvent, TaskLink

Timed events retain instants and timezone context. Date-only values retain local dates. Links and projections preserve their source. Source BR-097.

### INV-023 — DashboardLayout, WidgetInstance

A user owns their layout and widgets. Validate grid constraints and preserve compatible preferences. Source BR-101.

### INV-024 — SavedReport, MetricDefinition, GeographicReference

Evaluate metrics over currently authorized records with explicit cohorts, currency and time boundaries. Missing values remain unknown. Source BR-102.

### INV-025 — Notification, NotificationPreference

A logical event and recipient identify a notice. Recheck access to targets and preserve mandatory notification policy. Source BR-103.

### INV-026 — AuditRecord

Audit records are immutable to ordinary users. Exclude secrets and restrict historical values by current authority. Source BR-105.

### INV-027 — OrganizationPolicy, UserPreference

Mandatory organization policy precedes user preference. Missing preference inherits the current default. Source BR-107.

### INV-028 — CustomFieldDefinition, CustomFieldVersion, CustomFieldValue

Values retain their definition version. Type changes require explicit validation or migration without silent truncation. Source BR-108.

### INV-029 — Favorite, RecentView

Personal references confer no target access. Revalidate visibility and bound recent-view retention. Source BR-109.

### INV-030 — ImportJob, ImportRowOutcome, ExportRequest

Authorize each imported or exported record. Preserve confirmed row outcomes and retry only eligible unresolved rows. Recheck export access at retrieval. Source BR-110.

## State models

The following transitions are logical. Every mutation rechecks current authority and revision. Invalid transitions preserve prior state and return a safe refusal. Record actor, time, reason and outcome where required. No state transition is inferred from a display change.

| Model | Transition | Guard and history | Source |
|---|---|---|---|
| SM-001 User | Active ↔ Inactive | Admin authority and recovery boundary. Invalidate sessions on deactivation. | BR-012, BR-021 |
| SM-002 Invitation | Issued → Accepted / Expired / Revoked | Valid unused secret and identity uniqueness. Consume once. | BR-006–008 |
| SM-003 Session | Active → Revoked / Expired | Current account and expiry checks on use. | BR-010, BR-021 |
| SM-004 Recovery | Issued → Consumed / Expired / Revoked | Single use. Successful reset invalidates sessions. | BR-009 |
| SM-005 Team | Active → Archived / Restored | Preserve membership intervals and restrict new assignments. | BR-014–016 |
| SM-006 Contact | Active ↔ Archived | Current permission and link validation. Preserve attribution. | BR-029–030 |
| SM-007 Company | Active ↔ Archived | Retain historical links and commercial references. | BR-029–030 |
| SM-008 Lead | New → Contacted → In Qualification → Qualified / Disqualified; Qualified → Converted | Explicit decisions and reasons. Requalification requires authority. Converted is terminal for ordinary editing. | BR-044, BR-046–047 |
| SM-009 Score override | Active → Removed | Authorized reason. Restore current calculated score. | BR-045 |
| SM-010 Deal | Open → Won / Lost; controlled reopen → Open | Valid terminal or Open Stage, reason for Lost, preserve closure history. | BR-056, BR-060 |
| SM-011 Pipeline | Active ↔ Archived | Handle active Deals before removal and preserve historical references. | BR-058–060 |
| SM-012 Stage | Active ↔ Archived; reorder | Stable identity, terminal counts, explicit destination validation. | BR-059–060 |
| SM-013 Catalog item | Active ↔ Inactive | Prevent new selection when inactive. Preserve issued snapshots. | BR-065–066 |
| SM-014 Quote version | Draft → Issued → Accepted / Rejected / Expired / Cancelled where permitted | Customer and valid totals at issuance. Corrections create new versions. | BR-081–083 |
| SM-015 Order | Draft → Confirmed → Completed; eligible Draft / Confirmed → Cancelled | Accepted source is unique. Cancellation requires reason and never restores eligibility. | BR-084–088 |
| SM-016 Task | To Do → In Progress → Completed / Cancelled; controlled reopen | Eligible owner and independent assignee. Preserve completion history. | BR-095 |
| SM-017 Recurrence | Series → occurrence exception / future revision / cancellation | Preserve original occurrence key and pattern. Validate local time and current authority. | BR-096–097 |
| SM-018 Reminder | Scheduled → delivered / expired / cancelled | Recheck record state, recipient and bounded recovery. Suppress duplicates. | BR-096, BR-103 |
| SM-019 Notification | Unread → Read; eligible notice → Expired | Recipient isolation, repeat read is safe. | BR-103–104 |
| SM-020 File | Uploaded → validation pending → eligible / rejected / archived | No access before validation and current parent authority. | BR-033 |
| SM-021 Custom definition | Current → new version / archived | Preserve interpretation. Explicit migration for incompatible changes. | BR-108 |
| SM-022 Import | Preview → processing → completed / partial / failed | Per-row authority, preserve confirmed outcomes and safe retry. | BR-110 |

## Logical transactions and concurrency

For each mutation, validate current authorization and the relevant source revision before committing its business outcome. A successful outcome must preserve the associated history and required audit attribution. Mechanisms for atomicity, conflict detection and uncertain-result reconciliation remain technical decisions.

| Operation | Atomic business outcome | Failure and retry |
|---|---|---|
| Invitation acceptance | Consume valid invitation and establish eligible user identity | Refuse expired or reused invitation |
| Credential recovery | Consume recovery authority and invalidate prior sessions | Reject reuse and preserve prior state on failure |
| Role change | Validate delegation and record effective assignment and audit | Reject stale or excessive grant |
| Responsibility transfer | Validate source and destination and retain attribution | Keep prior owner on failure |
| Customer association | Enforce current primary link and retain previous interval | Reject concurrent conflicting link |
| Lead conversion | Validate qualified source and each target, link or create Contact and optional targets, record single outcome | No partial conversion, reconcile uncertain result before retry |
| Score override | Record reason and effective override | Retain calculated value and history on failure |
| Stage movement | Validate target, Pipeline and entry rules, reset probability and record transition | Reject stale destination or conflicting revision |
| Deal closure | Validate terminal Stage and Lost reason where required, record outcome | Each bulk record succeeds or fails independently |
| Quote issuance | Validate customer, lines, price, totals and currency, freeze version | No issued partial version |
| Quote revision | Create a new draft from authorized version | Preserve issued version |
| Order creation | Validate accepted version and uniqueness, copy snapshots and record source | Reconcile existing outcome before retry, never create a second Order |
| Order cancellation | Record reason and terminal history | Never restore Quote conversion eligibility |
| Recurrence edit | Apply selected occurrence or future/series scope with stable identity | Preserve unaffected occurrences |
| Notification read | Update recipient read state consistently | Repeated read has the same outcome |
| Import | Validate and authorize each row independently | Preserve confirmed rows and retry eligible unresolved rows |
| Export | Authorize selected fields and records at generation and retrieval | Deny stale access and expire result as policy requires |

Concurrency requires revision checks or equivalent conflict detection and uniqueness of successful conversion, Order source, current primary link and active override. Bulk operations use per-record outcomes with preview and confirmation where required. A durable generic batch record is unnecessary unless recovery requirements justify it. Physical isolation, locking and idempotency mechanisms remain open.

## History, archival and retention

Business histories own lifecycle transitions, responsibility changes, scoring decisions and commercial versions. Audit owns security attribution and permitted changes. Activity owns actual work. Notifications own delivery and read state. Operational diagnostics remain separate. Historical documents use immutable issued snapshots and current export authorization. Archiving hides records from ordinary active operations and preserves references. Restore requires current permission and validation. Permanent deletion and anonymization remain disabled pending OQ-043. No universal full-record history is assumed.

## Commercial and time semantics

Use exact monetary arithmetic, one canonical currency per Quote and Order, and deterministic rounding and allocation. Calculate gross, line discount, allocated document discount, then tax and totals. Sum line totals to document totals. No automatic currency conversion. An eligible selected list price takes precedence over compatible valid base price. Unknown differs from zero. Issued snapshots preserve item, customer, pricing, discount and tax inputs. Deal Value remains independent. Order Value does not imply payment.

Date-only values retain local dates. Timed events retain instants and timezone context. All-day events retain local dates. Jalali and Gregorian display share canonical dates. Recurrence preserves original pattern and occurrence identity, with monthly adjustment to the last valid day. Explicitly handle ambiguous or nonexistent wall times. Recovery is bounded and rechecks current eligibility.
