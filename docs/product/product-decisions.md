# Product decision register

These records capture approved product decisions and directions. Implementation choices remain pending where stated. Decision dates and approval history are unavailable.

## PD-001 — Product Type

**Status:** Approved

**Rationale** — Provide coherent sales and customer workflows.

**Implications** — Plan across sales, relationships and administration.

**Open details** — Detailed workflows remain pending.

Comprehensive Sales CRM.

The application focuses on sales management, customer relationships, commercial workflows, productivity, administration, and sales intelligence.

## PD-002 — Organization Model

**Status:** Approved

**Rationale** — Support team separation within one organization.

**Implications** — Do not assume tenant isolation.

**Open details** — Team membership rules remain pending.

Single Organization with Multiple Teams.

Do not assume multi-tenancy or multiple independent organizations.

## PD-003 — Authorization Model

**Status:** Approved

**Rationale** — Control access to records and actions.

**Implications** — Enforce permissions and scopes on the server.

**Open details** — Exact role permissions remain pending.

System roles, custom roles, granular permissions, and data scopes.

Authorization must be enforced server-side.

Frontend visibility is not a security boundary.

## PD-004 — User Registration

**Status:** Approved direction, implementation details pending

**Rationale** — Keep onboarding under administrative control.

**Implications** — Provide invitations and exclude public registration.

**Open details** — Invitation delivery remains undecided.

Administrator-managed user creation and invitation.

Public self-registration is not part of the approved initial product scope.

The invitation delivery mechanism remains undecided.

## PD-005 — Sales Pipeline

**Status:** Approved

**Rationale** — Accommodate different sales processes.

**Implications** — Support configurable stages and multiple pipelines.

**Open details** — Transition rules remain pending.

Multiple configurable sales pipelines with custom stages.

## PD-006 — Data Model

**Status:** Approved direction, implementation details pending

**Rationale** — Exercise realistic persistent CRM workflows.

**Implications** — Use application-owned APIs and relational storage.

**Open details** — Database engine and data rules remain pending.

Large, realistic, relational synthetic data stored in a real local relational database.

The application must use a real application API and persistent data rather than depending on external fake REST APIs.

## PD-007 — Dashboard Personalization

**Status:** Approved

**Rationale** — Adapt intelligence views to user needs.

**Implications** — Persist layouts and enforce scope on widgets.

**Open details** — Grid behavior remains pending.

Users can configure, add, remove, reorder, drag, resize, and persist dashboard widgets.

## PD-008 — Commercial Scope

**Status:** Approved

**Rationale** — Cover commercial work from pricing to orders.

**Implications** — Exclude full accounting and ERP.

**Open details** — Commercial calculations remain pending.

Products, services, pricing, price lists, quotes, and orders.

Full accounting and ERP functionality are excluded.

## PD-009 — Notifications

**Status:** Approved direction, implementation details pending

**Rationale** — Keep users informed within the application.

**Implications** — Support real-time notifications.

**Open details** — Transport remains undecided.

In-app and real-time notifications.

The transport mechanism remains undecided.

Do not select WebSockets, SSE, polling, or another technology during this phase.

## PD-010 — Synthetic Data Languages

**Status:** Approved

**Rationale** — Exercise realistic bilingual scenarios.

**Implications** — Include mixed bidirectional synthetic content.

**Open details** — Detailed data generation remains pending.

Mixed Persian and English synthetic data.

The data must support realistic bidirectional text scenarios.

## PD-011 — Internationalization

**Status:** Approved

**Rationale** — Support English and Persian users.

**Implications** — Plan localized formatting and both layout directions.

**Open details** — Locale routing and storage rules remain pending.

Complete English and Persian interface support.

Include LTR, RTL, locale-specific typography, localized numerals, Gregorian and Jalali calendars, and localized formatting.

## PD-012 — Theme System

**Status:** Approved

**Rationale** — Support different viewing preferences.

**Implications** — Offer light, dark and system themes.

**Open details** — Exact tokens remain pending.

Light, dark, and system themes.

## PD-013 — Visual Direction

**Status:** Approved direction, implementation details pending

**Rationale** — Establish a distinctive premium visual identity.

**Implications** — Review effects for accessibility and performance.

**Open details** — Exact visual parameters remain pending.

Premium glassmorphism, selective frosted and liquid glass effects, subtle grain, vibrant semantic colors, and advanced motion.

## PD-014 — Design Workflow

**Status:** Approved

**Rationale** — Review the interface before feature implementation.

**Implications** — Design shared components and responsive patterns first.

**Open details** — Detailed designs remain pending.

Figma-first UI/UX design.

Design System, component specifications, interaction patterns, page templates, and responsive layouts must be established before feature implementation.

## PD-015 — Development Workflow

**Status:** Approved

**Rationale** — Keep implementation traceable to reviewed specifications.

**Implications** — Deliver integrated vertical slices.

**Open details** — Workflow details remain pending.

AI-assisted, specification-driven, design-first, contract-first, and vertical-slice development.

## PD-016 — Application Architecture Direction

**Status:** Approved direction, implementation details pending

**Rationale** — Provide independent full-stack persistence and APIs.

**Implications** — Use Prisma as the approved ORM direction.

**Open details** — Database engine and authentication library remain pending.

Next.js full-stack application with a real backend, real database, and application-owned API.

Prisma is the approved ORM direction.

The database engine, authentication library, detailed architecture, and supporting dependencies will be evaluated in future technical phases.

## PD-017 — Repository Convention

**Status:** Approved

**Rationale** — Keep repository conventions consistent.

**Implications** — Use main, src and the source import alias.

**Open details** — No further convention is decided here.

Repository name: crm-project.

Primary local branch: main.

Source code convention: src/.

Import alias: @/* → ./src/*.

## PD-018 — Product Independence

**Status:** Approved

**Rationale** — Keep core workflows available locally.

**Implications** — Avoid mandatory paid services and hosted fake data.

**Open details** — Optional integrations remain pending.

The CRM must operate locally without requiring paid external API subscriptions or externally hosted fake data services for its core functionality.

Future optional integrations and deployment requirements remain separate decisions.

## PD-019 — Documentation Strategy

**Status:** Approved

**Rationale** — Keep information authoritative and maintainable.

**Implications** — Create documentation incrementally with stable references.

**Open details** — Future documentation details remain pending.

Incremental documentation creation throughout the engineering lifecycle.

Maintain a single authoritative source for each category of information.

Avoid duplicate and conflicting documentation.

Record the status, rationale, implications, and unresolved details of each decision.

Do not invent decision dates or approval history.

## Technology decision boundaries

Existing repository technologies are Next.js, React, TypeScript, Tailwind CSS, npm, Git and ESLint. Approved directions include Next.js App Router, Prisma, a real local relational database, an application-owned REST API, synthetic relational data, reusable components, Figma-first design and specification-driven development.

Candidates for evaluation include SQLite, PostgreSQL, Axios, native fetch, TanStack Query, TanStack Table, React Hook Form, Zod, Auth.js, next-intl, next-themes, shadcn/ui, Radix UI, custom reusable UI components, Motion, GSAP, dnd-kit, dashboard grid libraries, Apache ECharts, Recharts, D3.js, MapLibre, Three.js, Faker, Lucide, Storybook, Vitest, Playwright, Zustand, MSW, Jalali calendar libraries, local fonts and notification transports. Evaluate alternatives in their designated phases. Feature-based architecture with shared UI is a direction for evaluation alongside strict Atomic Design and hybrid approaches. No candidate is finalized by this register.

## PD-020 — Access Control and Administration

**Status**: Approved

**Rationale** — Integrate the Product Owner's Phase 02.3 approval of OQ-001–OQ-011 and OQ-018–OQ-019.

**Implications**

Seven fixed system roles: Super Admin, Administrator, Sales Manager, Sales Representative, Account Manager, Analyst and Viewer. Custom roles remain supported. Support Agent was evaluated and rejected for current scope. Protect system roles from unauthorized modification and deletion. Exact grants remain separately reviewable.

Users may hold multiple roles. Combine positive grants independently per resource and action. Removing a role removes only its grants unless another valid grant independently provides access.

Multiple team memberships are permitted. Prevent duplicates and validate user and team eligibility. Membership alone grants no team permissions.

An optional primary team may provide preferences and defaults. It must reference an eligible membership and must not independently expand authorization.

Team manager designation requires explicit permission for each action, subject to Data Scope, delegation and administrative safeguards.

None means no effective grant, not an explicit deny. Own uses ownership, Assigned uses assignment, Team uses authorized teams for the action, and Organization uses eligible records in the single organization. Apply only meaningful scopes per resource.

Union eligible record sets for the same resource and action. Default deny when no grant applies. No explicit deny precedence or global maximum scope is introduced.

Explicit delegation boundaries govern role, permission, scope and membership changes. Prevent self-escalation and bypass through bulk operations or imports.

Protect the last active account with effective administrative recovery authority across suspension, deactivation, role removal, permission and scope changes, including concurrent operations. Role name alone is insufficient.

Deactivation is the default operational removal. Preserve historical ownership and audit attribution. Hard deletion and privacy anonymization require separate explicit rules and authorization. No silent cascading deletion.

Use Pending Activation, Active, Suspended and Deactivated. Keep invitation, session, lockout, rate-limit and UI states separate. Suspended and deactivated accounts lose protected access. Reactivation requires authorization and eligibility checks.

Server decisions must use current effective access. Changes apply to subsequent decisions without requiring login. Caches and snapshots must support revocation and sensitive data isolation. Preserve RISK-005.

Confirm high-impact operations including privileged role and scope changes, deactivation, role deletion, team archiving, all-session revocation, destructive bulk actions and high-impact security changes. Ordinary edits need no universal confirmation. Authorization remains mandatory. Reauthentication awaits security design.

**Approval provenance** — Product Owner instructions for Phase 02.3. Approval date not supplied. Detailed permission assignments and implementation choices remain subject to review.

## PD-021 — Authentication and Recovery

**Status**: Approved

**Rationale** — Integrate the Product Owner's Phase 02.3 approval of OQ-012–OQ-017.

**Implications**

Initial invitation validity is 72 hours, single-use. Resend invalidates the previous credential. Revoked, expired and consumed credentials cannot be reused. Concurrent acceptance cannot duplicate accounts or activation. Duration remains subject to later security review.

Minimum 15 characters for single-factor passwords, maximum supported length at least 64. No arbitrary character-class rules or silent truncation. Reject common, compromised or blocklisted passwords. No periodic changes without security reason. Confirm where appropriate, support secure changes and appropriate session revocation. Technical parameters await security design.

Reset credentials expire after 30 minutes and are single-use. Reject expired, invalid, revoked and consumed credentials. Prevent enumeration and secret logging. Handle sessions securely. Successful recovery revokes all active sessions and Remember Me credentials and requires fresh authentication. Renewal and failed-attempt thresholds remain technical security decisions.

Idle timeout 30 minutes, ordinary absolute lifetime 12 hours. Remember Me permits at most 30 days of remembered authentication with controls, never an uninterrupted privileged session. Multiple sessions, listing, individual revocation, all-device logout and appropriate expiry warnings are supported. Suspension and deactivation revoke access. Current permissions apply to subsequent decisions. Security architecture must reconcile renewal, reauthentication and sensitive actions.

MFA and 2FA are deferred from initial implementation. Keep architecture extensible. Review privileged-account production readiness separately.

Support secure local invitation and password recovery delivery in development. Local sandbox or controlled delivery and approved production SMTP/provider remain implementation candidates. No paid external service is mandatory. Never expose secrets through public endpoints, ordinary logs or unauthorized interfaces.

**Approval provenance** — Product Owner instructions for Phase 02.3. Approval date not supplied. Detailed permission assignments and implementation choices remain subject to review.

## PD-022 — Consistent Feedback and Recovery

**Status**: Approved

**Rationale** — Integrate the Product Owner's Phase 02.3 approval of OQ-020.

**Implications**

Communicate uncertain outcomes without claiming success or failure. Reconcile where possible, allow safe retry after checks and prevent duplicates. Apply across CRM.

**Approval provenance** — Product Owner instructions for Phase 02.3. Approval date not supplied. Detailed permission assignments and implementation choices remain subject to review.

## PD-023 — Customer identity and lifecycle

**Status**: Approved

**Rationale** — Preserve customer identity, ownership and historical integrity.

**Implications** — Contacts require a non-empty valid display name and one eligible active owner at creation. Email, phone, last name, company and other profile fields are optional unless a specific workflow requires them. Preserve original multilingual names and distinguish identity from display-name equality.

Companies require a non-empty valid display name and one eligible active owner at creation. Legal name, website, country, industry, employee count and other fields are optional. Display names are not globally unique.

A Contact has zero or one current primary Company and a Company may have many Contacts. Preserve historical links and independent Contacts. Changing a link MUST NOT rewrite historical Deals, Quotes or Orders.

Each Contact and Company has one active eligible owner at assignment and one optional independent assigned user. Preserve inactive-owner history, identify records for authorized remediation and never silently transfer or delete them. Keep creator, owner, assignee, team and historical actor distinct.

Transfer requires current source access, explicit transfer authority, eligible destination owner and team, delegation checks and audit attribution. Related ownership MUST NOT cascade.

Archive and restore are non-destructive. Preserve relationships, commercial history, audit attribution and authorized reporting. Distinguish archived records and restrict new relationships by default. Company archive does not archive Contacts. Exceptions require explicit policy.

Permanent deletion requires explicit permission, confirmation, dependency eligibility, retention policy, audit attribution and historical safeguards. Disable it until retention and dependency policies exist. Never cascade commercial deletion. Retention durations and anonymization remain open.

**Approval provenance** — Product Owner, Phase 02.4 instructions, OQ-022 through OQ-028. Approval date not supplied.

## PD-024 — Customer data operations

**Status**: Approved

**Rationale** — Establish consistent customer data handling and access boundaries.

**Implications** — Use exact and potential matching signals, permission-safe warnings and explicitly authorized overrides with audit attribution. Preserve shared channels and archived matches. Do not reveal hidden identities, counts or details, automatically merge, or treat matching email, phone, name or domain as definitive identity.

Static Segments with authorized manual membership are the initial direction. Dynamic Segments require separate evaluation. Tags and Segments remain distinct.

Note access requires current parent authorization, applicable Note permissions, Data Scope and record eligibility. Independent private audiences and sharing are outside initial scope.

Attachment capability remains in scope. Architecture and security design determine categories, size and count limits, content validation, secure storage and download, unsafe content, interruptions, orphan cleanup, retention and sensitive data protection. No provider is selected.

Use an internal industry taxonomy with stable identifiers and localized English and Persian labels. Label changes preserve reporting. Custom values and taxonomy lifecycle require separate evaluation. Do not adopt an external taxonomy without review.

Support exact employee count, derived range, approximate range when count is unknown, and Unknown. Prevent contradictory count and range. Candidate boundaries are Micro 1–9, Small 10–49, Medium 50–249, Large 250–999 and Enterprise 1000 or more. Boundaries remain candidates pending review.

Geography is optional. Use stable standardized identifiers where applicable and preserve canonical values separately from localized labels. Support unknown geography. Do not fabricate coordinates or infer precision without a valid source. Preserve Global Sales Map dependencies.

Keep Open Pipeline Value, Won Deal Value, Quote Value and Order Value distinct. Avoid summing overlapping lifecycle measures or equating won value with collected payments. Exact commercial and analytics definitions remain future work.

Authorize and validate every record independently. Support partial success for independent operations and all-or-nothing behavior where business invariants require it. Report selected, eligible, successful and failed counts with safe details. Confirm as appropriate, audit, reconcile uncertainty and retry only outstanding work.

Require preview, column mapping, validation, duplicate detection and explicit resolution. Authorize creation and updates separately. Existing records MUST NOT be silently overwritten. Updates require explicit selection and permission. Report errors safely. Shared import/export remains Phase 02.9.

All export formats MUST respect current effective permissions, Data Scope, authorized selection, field allowlists and sensitive information restrictions. Export cannot bypass access controls.

Extend role grants incrementally with least privilege and default deny. Preserve seven approved system roles, custom roles and multiple-role support. Comprehensive review occurs in Phase 02.11. Individual grants remain proposed.

**Approval provenance** — Product Owner, Phase 02.4 instructions, OQ-029 through OQ-040. Approval date not supplied. Individual grants remain proposed.

## PD-025 — Sales lifecycle and recovery policies

**Status:** Approved

**Source** — Product Owner, Phase 02.5 instructions, OQ-047 through OQ-068. Approval date not supplied.

- OQ-047 — Require a valid non-empty display name and eligible owner. Email, phone and Company remain optional unless a specific workflow requires them. Display names do not establish identity.
- OQ-048 — Use an internally managed taxonomy with stable identifiers, Persian and English labels, authorized configuration, historical attribution and inactive-source handling. Initial values remain configurable. No external marketing integration is required.
- OQ-049 — Use New, Contacted, In Qualification, Qualified, Disqualified and Converted. Permit controlled requalification. Converted Leads cannot return to ordinary editing without a separately approved correction policy. Status, Score and Qualification are distinct.
- OQ-050 — Use explainable rule-based scores from 0 to 100 with configurable rules, explanations, versions, recalculation and attribution. High scores cannot qualify Leads. Weights, bands, evaluation details and overrides remain open. No machine learning or external scoring.
- OQ-051 — Conversion requires qualification and a created or linked authorized Contact. Company and Deal are optional. Independently authorize each creation, association and update. Preserve existing customer data and ownership. Prevent duplicate success and produce an atomic or equivalent consistent outcome.
- OQ-052 — Use permission-safe duplicate warnings and explicit authorized overrides. Validate identity independently, record attribution and handle false positives. Never automatically merge or infer identity from matching channels.
- OQ-053 — Require at least one valid Contact or Company relationship, with both allowed. Require title, eligible owner, Pipeline and Stage. Direct Deal creation is allowed. Remaining field ambiguity stays open for review.
- OQ-054 — Deal Value is an independently maintained estimated commercial amount. Catalog changes cannot reprice it. Preserve historical values and distinguish product reference, Quote, Order and collected payment amounts. It is not an accounting entry.
- OQ-055 — Use Stage defaults for open Deal probability and authorized attributed overrides. Preserve source, effective value, validation and history independently of Lead Score. Won is 100% and Lost is 0%.
- OQ-056 — Expected Closing Date is optional by default and may be required by authorized Stage configuration. Never fabricate dates or automatically close overdue Deals. Distinguish actual closure and support Gregorian and Jalali display.
- OQ-057 — Use Open, Won and Lost. Lost requires a reason. Reopening requires permission, valid destination, reason and attribution. Preserve commercial documents. Won does not automatically create Orders or collected revenue.
- OQ-058 — Archive by default. Permanent deletion requires explicit permission, dependency eligibility, approved retention, confirmation, historical integrity and audit. Keep deletion disabled until retention policies exist. Never cascade-delete commercial records.
- OQ-059 — Preserve historical Product and Service price information on Deals. Catalog changes cannot rewrite it. Deal references remain distinct from Quote and Order lines and independently maintained Deal Value.
- OQ-060 — Require explicit Pipeline access and configurable team applicability within one organization. Deal access remains independent. Never infer organization-wide visibility.
- OQ-061 — Every active Pipeline requires at least one Open Stage, exactly one Won Stage and exactly one Lost Stage. Preserve stable identifiers. Category determines outcome independently of names, colors and order.
- OQ-062 — Allow authorized forward, backward and skipped movement when destination rules pass. Validate current source and destination access, data and Stage rules. Terminal movement requires closure guards. Preserve attributed history.
- OQ-063 — Stage default probability changes apply to subsequent Stage entries. Existing Deal probabilities, overrides and historical values are preserved. Recalculation requires an explicit authorized operation and defined policy. Override behavior on later movement remains open.
- OQ-064 — Before archiving a Pipeline or Stage, resolve active dependencies or explicitly move Deals to eligible destinations under authorization. Preserve historical references and transition history, and maintain terminal invariants.
- OQ-065 — Use derived sorting for initial Kanban card ordering. Drag and Drop controls Stage movement only. Persistent manual card ordering is outside initial scope. Preserve equivalent keyboard movement.
- OQ-066 — Define metric population, cohort, date attribution, time window, numerator, denominator, outcome treatment and permission scope. Keep currencies and commercial measures distinct. Detailed analytics remain with Phase 02.7.
- OQ-067 — Develop grants incrementally with least privilege, default deny, action-specific scope, Own and Assigned distinction, delegation, seven system roles, custom roles and multiple roles. Comprehensive review remains Phase 02.11. Individual grants remain proposed.
- OQ-068 — Sensitive business operations require unique, consistent and recoverable outcomes, duplicate submission prevention, uncertain-result reconciliation, safe retry, concurrency safeguards and historical integrity. Technical mechanisms remain deferred to architecture.

The approved business outcome for OQ-068 leaves technical mechanisms open under OQ-069. Individual requirements and role grants retain their review status.


## PD-026 — Commercial policy integration

**Status:** Approved

**Source** — Product Owner, current execution instructions, sections 5–6, OQ-073 through OQ-088. Approval date not supplied.

The approved policies in the [Open Questions register](requirements/open-questions.md) govern catalog identity, pricing precedence, currency, discounts, tax treatment, financial integrity, quantity, Quote eligibility and versioning, conversion, Order lifecycle and cancellation, metrics, permissions and historical output. Preserve detailed calculation and technical decisions under OQ-079, OQ-080, OQ-089 and OQ-090. Individual requirements and role grants retain their review status.

## PD-027 — Final product policy integration

**Status:** Approved

**Source** — Product Owner, final requirements instructions, section 6, OQ-091 through OQ-112. Approval date not supplied.

The approved answers in the [Open Questions register](requirements/open-questions.md) govern financial precision semantics, quantity units, discount stacking, SKU identity, recurrence, assignment, reminders, reporting, dashboards, geographic privacy, personal reports, security notifications, audit consistency and redaction, settings, custom fields, search, import, export and file safety. Technical mechanisms and individual detailed requirements and grants retain their separate review status.

## PD-028 — Final customer and sales policy closure

**Status:** Approved

**Source** — Product Owner, final closure instructions, section 6, OQ-044–046 and OQ-070–072. Approval date not supplied.

The [Open Questions register](requirements/open-questions.md) owns the approved answers. Customer size bands, Note editing, duplicate matching, Lead scoring defaults, Deal probability after Stage entry and controlled Bulk Won or Lost follow these answers. Technical mechanisms and individual grants remain separately reviewable.

## PD-029 — Known-zero company size

**Status:** Approved

**Source** — Product Owner, Phase 04 instructions, OQ-113. Approval date not supplied.

Classify a known employee count of zero as Non-employer. Preserve Unknown for unavailable counts, reject negative counts and retain existing approximate classification rules. The [Open Questions register](requirements/open-questions.md) owns the approved answer.
