# Requirements framework

## Classification

Functional requirements describe observable system obligations. Non-functional requirements describe verifiable quality attributes across security, performance, accessibility, reliability, maintainability, localization, responsiveness and data integrity. Record a measurement method and an approved threshold or a pending question. Avoid invented targets and compliance claims.

Business rules describe domain constraints, eligibility, calculations and invariants independently of UI and storage. User stories express value as “As a [actor], I want [capability], so that [value].” Use cases describe actors, preconditions, triggers, main and alternative flows, exceptions and postconditions. Acceptance criteria describe observable conditions, using Given / When / Then where useful. They are specifications until tests are executed.

State transitions describe permitted lifecycle changes. Edge cases cover boundaries, invalid operations, concurrent changes, missing data and recovery. Permission records relate actors, resources, actions and data scopes. Open questions capture unresolved decisions and their impact.

## Identifiers

Preserve PD-XXX, MOD-XX, F-XX-XX, STD-XXX, PAGE-XXX, RISK-XXX and REL-X.X from their authoritative registers. Reserve ADR-XXX, API-XXX, PAT-XXX and TC-XXX for future architecture, API, UI pattern and test records.

Allocate FR-XXX for functional requirements, NFR-XXX for non-functional requirements, BR-XXX for business rules, US-XXX for user stories, UC-XXX for use cases, AC-XXX for acceptance criteria, ST-XXX for transitions, EC-XXX for edge cases, PERM-XXX for permissions and OQ-XXX for open questions. Allocate the next unused number within each family when creating a real record. Numbers may grow beyond three digits. The owning domain specification records each ID and the matrix links to it. Check uniqueness across all specifications before allocation. Never reuse retired IDs or renumber for display order. Preserve supersession links.

Human-readable keys such as contacts.view accompany PERM IDs. Allocate keys and IDs in the shared permission registry.

## Lifecycle and review

Specification statuses are Draft, Proposed, In Review, Approved, Deferred, Rejected and Superseded. Draft may move to Proposed and then In Review. Review may return a record to Draft, approve it, defer it or reject it. Deferred records may return to Draft for reconsideration. An approved record may be superseded by a reviewed replacement with a reference to both records. Preserve rejected and superseded history.

The author records sources and questions. The Technical Lead reviews clarity, feasibility, consistency, security and traceability. The Product Owner explicitly approves material product decisions and scope changes. Approval requires recorded evidence; review alone does not imply approval.

Keep product planning, specification, implementation and verification statuses separate. Approved Planning Scope does not imply specified, implemented or verified. Coverage is Not Specified, Partially Specified, Specified, Reviewed or Approved according to evidence. A feature may have several linked records. Mark partial coverage when only some behavior is documented. Mark Reviewed or Approved only with corresponding evidence. Verification records executed evidence separately.

## Quality and normative language

Requirements MUST be clear, necessary, traceable, consistent and testable. State one specific obligation per normative record. Use MUST for mandatory obligations, SHOULD for recommendations and MAY for optional behavior. Separate notes and examples from obligations. Keep requirements technology-independent where possible. Record assumptions, dependencies and feasibility questions. Where thresholds are undecided, record the quality objective and an open question.

## Workflow specification

For each applicable workflow record its purpose, actors, entry conditions, trigger, main flow, alternatives, exceptions, validation and authorization points. Describe state changes, integrity constraints, cross-module effects, notifications, audit needs, recovery, acceptance criteria and unresolved decisions.

A business lifecycle describes domain states and outcomes. A user interaction flow describes the actor's steps. A technical execution flow describes implementation processing and belongs to later technical specifications. Leave UI patterns, endpoints and database transaction mechanisms open.

## Lifecycle and transition modeling

Record initial, active and terminal states where applicable. Identify reversible and irreversible transitions, allowed and forbidden changes, actor permissions, required data, guards, side effects, concurrent modifications, audit, notifications and recovery. Describe invalid transition outcomes. Keep business states separate from request states and UI states such as loading or error. Final domain state enumerations remain pending.

## Cross-cutting review checklist

Classify each item as Applicable or Not Applicable with a reason where needed. Link shared requirements and rules instead of duplicating them.

### Authorization
Check authentication, resource permissions, record scope, ownership, team membership, sensitive operations and server enforcement. Include search, reports, exports and notifications.

### Data integrity
Check required fields, relationships, uniqueness, duplicates, referential integrity, deletion restrictions, archive and restore, atomic operations, concurrent updates and retry safety.

### Localization
Check English and Persian, RTL/LTR, mixed bidirectional data, localized validation and numerals, Gregorian and Jalali presentation, canonical values, timezones, currency and number formatting.

### Security and privacy
Check sensitive information, unauthorized access, privilege escalation, data isolation, sessions, audit redaction and export restrictions.

### User experience
Check success, invalid input, empty data, loading, pending and failure states, permission denial, unsaved changes, duplicate submissions, recovery, accessibility and keyboard alternatives.

### Performance and reliability
Check large datasets, pagination, aggregation, concurrency, long-running operations, retry, recovery and freshness needs. Record pending thresholds.

### Auditability and notifications
Check auditable actions, actor attribution, change history, recipients, preferences and sensitive value redaction.

## Traceability

Link product decisions to modules and features, then to functional and non-functional requirements, business rules, stories, use cases, transitions, edge cases and acceptance criteria. Relationships may be many-to-many. Reference shared records from their owner. The matrix owns feature coverage and references; the domain specification owns record content.

Future work may extend links to domain entities, database models, ADRs, API contracts, Figma designs, patterns, components, tasks and tests. Reserved identifiers do not imply those artifacts exist.

## Change management

Record missing capabilities, conflicts, new modules, material scope changes, security decisions and changes to approved rules as open issues. Request appropriate review. Clarifications may be proposed under existing feature IDs. Material scope changes require explicit Product Owner approval. Preserve history through status changes, supersession references and Git checkpoints. Do not silently expand the approved 253-feature scope.

## Phase 02 gates

Each domain subphase produces traceable requirements, applicable rules and acceptance criteria, with open questions recorded. Phase 02.10 reviews shared rules, 02.11 checks all 253 features and cross-module consistency, and 02.12 prepares the final review and checkpoint. Phase 03 awaits the requirements approval gate. Phase 02.1 establishes the framework and inventory only.

## Feedback coverage

For each feature, record applicable success, validation, failure, denial and recovery feedback in the [feedback coverage matrix](feedback-coverage-matrix.md). Mark inapplicable channels with a reason. Shared feedback requirements must follow the future Design System for semantic severity, accessibility, motion and theme behavior. Toasts may acknowledge completed actions. Blocking errors and uncertain outcomes require persistent guidance. Audit events and persistent notifications have separate eligibility and ownership. Preserve canonical values and support English, Persian, RTL and LTR presentation. Final component and token choices remain with the Design System.

Approved feedback obligations are recorded in [STD-021](../product-standards.md). Apply the approved policies in [PD-020](../product-decisions.md), [PD-021](../product-decisions.md) and [PD-022](../product-decisions.md). Approval of a policy does not approve every detailed requirement or permission assignment.

## Cross-domain product governance

This section owns applicability and precedence of shared policies. Linked domain documents own detailed obligations and exceptions. Approved decisions in [PD-027](../product-decisions.md) and earlier decisions take precedence over proposed details. The [standards](../product-standards.md) own shared quality objectives. Rules below express approved boundaries and existing shared proposals for review. Individual grants and detailed requirements retain their recorded status.

| Concern | Shared policy and authoritative detail |
| --- | --- |
| Identity | One organization supports multiple teams. Account, invitation, session and lockout states are independent. Recovery invalidates all prior sessions. An optional primary team supplies defaults without access. [Organization and access](organization-and-access.md), [Authentication](authentication.md). |
| Authorization | Evaluate the current resource and action grant against eligible records. Union scopes only for the same action and resource. Own and Assigned are independent. Protect the last effective recovery authority and prevent self-escalation. Recheck related records, bulk operations and server-side access. [Access](organization-and-access.md), [Permission registry](permission-registry.md). |
| Integrity | Validate references and state at the point of change. Archive by default. Permanent deletion requires explicit authority, retention eligibility and historical safeguards. Do not cascade into commercial records. Preserve attribution and independent ownership. [Customer rules](customer-management.md), [Sales lifecycle](sales-lifecycle.md). |
| Lifecycle | Check source and destination guards, protect terminal invariants and retain history. A confirmed sensitive operation must have a unique recoverable outcome. Reconcile uncertain outcomes before retry. Partial success is allowed only for independently eligible work. [Sales](sales-lifecycle.md), [Commercial](commercial-management.md). |
| Finance | Preserve exact arithmetic semantics and deterministic rounding. Apply line discounts before document discounts. Retain currency and historical snapshots. Never reprice an issued version or accepted conversion. Deal estimates, Quotes, Orders and payments are distinct. Tax jurisdiction remains subject to review. [Commercial](commercial-management.md), OQ-079, OQ-080, OQ-090–094. |
| Time | Distinguish timed instants from date-only values. Clamp invalid monthly occurrences without changing the original recurrence pattern. Require explicit valid time selection at ambiguous or nonexistent local times. Display calendar preferences do not change reporting attribution. [Productivity](productivity-and-collaboration.md), OQ-095–096. |
| Validation | Reject invalid values with safe field-level guidance. Preserve valid input on recoverable failure. Do not disclose hidden records through errors. Confirm outcomes before presenting success. [Feedback](feedback-coverage-matrix.md). |
| Feedback | Inline validation belongs to the field. Blocking failures and uncertain results require persistent guidance. Confirmed user actions may use a Toast according to shared standards. Routine refresh does not produce success Toasts. Severity, placement, timing, focus, dismissal and announcements must remain consistent across themes and locales. [Feedback](feedback-coverage-matrix.md). |
| Notifications | Essential security notices cannot be disabled by ordinary preferences. Recover only valid missed notifications after reevaluating access, relevance and duplication. Event catalog and delivery mechanisms remain deferred. [Notifications and auditability](notifications-and-auditability.md). |
| Audit | Sensitive outcomes require durable attribution and recovery consistency. Use an explicit field allowlist, current audit authority and necessary before/after values. Exclude credentials and equivalent secrets. [Notifications and auditability](notifications-and-auditability.md). |
| Files | Allow only eligible resources, fields and formats. Validate types, sizes and row limits and reject active content. Recheck download authority. Contacts-first import supports preview and independent row outcomes. Preserve planned CSV, Excel and PDF capabilities for eligible resources. [Settings and utilities](settings-and-global-utilities.md). |
| Analytics | Define cohort, event attribution, period and reporting calendar explicitly. Apply access before aggregation and drill-down. Country-level geography is the initial policy. Personal reports use permitted fields and datasets. Shared custom reports remain deferred. [Sales intelligence](sales-intelligence-and-analytics.md). |
| Configuration | Mandatory system and organization policies take precedence, followed by eligible user preferences and organization defaults. Custom Field changes require validation, explicit migration where necessary and historical preservation. Reevaluate dependent reports and imports. [Settings](settings-and-global-utilities.md). |
| Localization | Preserve canonical values and support English and Persian, RTL/LTR, mixed-direction values, Gregorian and Jalali display and locale-aware formatting. Keep time zones explicit. [Standards](../product-standards.md). |
| Accessibility | Provide keyboard alternatives, visible focus, accessible names and restrained announcements. Respect reduced motion, theme preferences and non-color status cues. WCAG 2.2 AA remains a target pending verification. [Feedback](feedback-coverage-matrix.md). |
| Reliability and privacy | Apply current access before returning results, counts or cached data. Preserve history and isolate users. Limit disclosure in search, exports and recovery. Record unresolved performance limits and mechanisms for responsible review. [Access](organization-and-access.md), [Risk register](../../project/risk-register.md). |

## Exceptions and deferred mechanisms

Public authentication and self-service operations use their own eligibility checks. A Task owner and optional execution assignee are independent. A Quote can exist without a Deal; issuance requires an eligible customer. An Order is created from an eligible accepted Quote version and does not establish payment. Notification Center, transient Feedback, Toast and Audit Log have distinct responsibilities. Domain specifications describe further guards. Financial representation, time storage, audit coordination, notification transport, file scanning and security thresholds remain with the phases recorded in [Open Questions](open-questions.md). No specific storage, library or architecture pattern is selected here.
