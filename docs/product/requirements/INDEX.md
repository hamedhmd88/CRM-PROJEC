# Product requirements

Phase 02 defines observable product behavior and business logic for the approved CRM scope. Phase 02.1 establishes conventions and the initial feature inventory. Phase 02.2 integrates approved access policies. Phase 02.3 integrates approved customer policies. Phase 02.4 prepares sales specifications for review.

## Reading order

1. [Requirements framework](requirements-framework.md) defines classification, review and traceability.
2. [Specification templates](specification-templates.md) provides reusable record structures.
3. [Traceability matrix](traceability-matrix.md) owns feature coverage and requirement references.
4. Consult the [feature catalog](../feature-catalog.md), [module catalog](../module-catalog.md), [product decisions](../product-decisions.md) and [product standards](../product-standards.md) for authoritative scope and sources.

## Ownership

The product vision and scope own objectives and boundaries. Product decisions and standards own approved decisions and shared requirements. The module and feature catalogs own identifiers and names. The framework owns conventions, templates own record structures, and the matrix owns coverage and links. Domain specifications own detailed requirements and business rules. The [engineering roadmap](../../project/roadmap.md) owns phase planning.

## Review workflow

Draft a specification using the templates, link it to catalog features, record open questions, and submit it for review. The Technical Lead reviews consistency and traceability. The Product Owner approves material product decisions. Update the matrix only with evidence from the specification and review. See the framework for status transitions.

## Planned specification areas

Phases 02.2–02.9 cover organization and access, customers, sales, commercial work, productivity, intelligence, notifications and audit, and settings and utilities. Phase 02.10 addresses shared rules, 02.11 consolidates coverage, and 02.12 prepares review and the Git checkpoint. Phase 02.3 domain files are available below.

## Coverage

All 253 features have inventory rows. 104 features are Specified, 149 are Partially Specified and none are Not Specified. Detailed policy approval is tracked independently. No features are implemented or verified.

## Phase 02.2 specifications

1. [Organization and access](organization-and-access.md) owns shared access rules.
2. [Authentication](authentication.md) owns sign-in, credentials and sessions.
3. [User management](user-management.md) owns account administration.
4. [Team management](team-management.md) owns team and membership behavior.
5. [Roles and permissions](roles-and-permissions.md) owns role lifecycle and assignment.
6. [Permission registry](permission-registry.md) owns proposed permission records.
7. [Role-permission matrix](role-permission-matrix.md) records candidate grants.
8. [Feedback coverage](feedback-coverage-matrix.md) records feature feedback scenarios.
9. [Open questions](open-questions.md) records decisions requiring review.

Phase 02.2 policy decisions OQ-001 through OQ-020 are approved. Detailed requirements and grants retain their individual review status. Phase 02.3 approved policies are integrated, with remaining detailed gaps recorded in customer management.

## Phase 02.3 specifications

1. [Customer management](customer-management.md) owns shared customer rules.
2. [Contacts](contacts.md) owns contact behavior.
3. [Companies](companies.md) owns company behavior.

## Phase 02.4 specifications

1. [Sales lifecycle](sales-lifecycle.md) owns shared workflow and rules.
2. [Leads](leads.md) owns Lead behavior.
3. [Deals](deals.md) owns Deal behavior.
4. [Sales pipeline](sales-pipeline.md) owns pipeline behavior.

Permissions, feedback and decisions extend the shared registries. Phase 02.4 policies are approved under PD-025. Detailed records and technical dependencies retain their review status.

## Phase 02.5 specifications

1. [Commercial management](commercial-management.md) owns shared calculation and lifecycle rules.
2. [Products and Services](products-and-services.md) owns catalog behavior.
3. [Quotes](quotes.md) owns Quote behavior.
4. [Orders](orders.md) owns Order behavior.

Commercial policies follow PD-026. Detailed requirements and grants retain their review status.

## Phase 02.6–02.9 domain specifications

1. [Productivity and collaboration](productivity-and-collaboration.md) owns Tasks, Activities and Calendar.
2. [Sales intelligence and analytics](sales-intelligence-and-analytics.md) owns metrics, Dashboard and Reports.
3. [Notifications and auditability](notifications-and-auditability.md) owns recipient and audit behavior.
4. [Settings and global utilities](settings-and-global-utilities.md) owns settings, profile, search and import/export.

The final domain review and cross-cutting consolidation are recorded below. The Phase 02 exit gate remains blocked pending the identified sales decisions.

## Final requirements baseline assessment

Phase 02.10 established shared policy applicability in the [framework](requirements-framework.md#cross-domain-product-governance). Phase 02.11 reviewed the 253 catalog rows by domain. The [traceability matrix](traceability-matrix.md) owns the feature-level coverage and review findings. Phase 02.12 records a blocked exit gate pending material sales decisions. The baseline is a reviewable documentation checkpoint with 104 Specified and 149 Partially Specified features. No detailed feature has full approval, implementation or verification evidence. PD-027 approves only the listed product policies. Detailed records and grants retain their individual statuses.

### Domain gates

| Domain | Modules | Features | Specified / partial | Gate and evidence |
| --- | --- | ---: | --- | --- |
| Organization and Access | 01, 14–16 | 39 | 7 / 32 | Passed with scoped deferrals. Current action grants, independent Own and Assigned and protected recovery govern access. OQ-041 defers security controls. Role changes must not grant beyond delegation. |
| Customer Management | 03–04 | 26 | 6 / 20 | Passed with scoped deferrals. Archive preserves commercial links. Retention and anonymization, file controls, note editing and duplicate matching remain under OQ-042–046. Permanent deletion stays disabled until authorized. |
| Sales Lifecycle | 05–07 | 39 | 28 / 11 | Blocked for dependent modeling. OQ-070 scoring configuration, OQ-071 later override behavior and OQ-072 bulk closure need Product Owner decisions. Conversion preserves one authorized outcome under OQ-051 and OQ-068. OQ-069 defers coordination. |
| Commercial Management | 08–10 | 35 | 11 / 24 | Passed with scoped deferrals. OQ-091–094 fix financial boundaries. Preserve issued snapshots and one Order per Quote across versions. OQ-089 defers coordination and OQ-090 restricts jurisdiction claims. |
| Productivity and Collaboration | 11–12 | 26 | 19 / 7 | Passed with scoped deferrals. OQ-095–098 fix month-end behavior, explicit local-time selection, independent assignment and limited recovery. Recurrence storage and recovery windows remain design decisions. |
| Sales Intelligence | 02, 13 | 26 | 6 / 20 | Passed with scoped deferrals. OQ-099–102 distinguish historical cohorts, server-persisted layouts, country-level geography and personal reports. Reauthorize before aggregation and execution. |
| Notifications and Auditability | 17–18 | 20 | 12 / 8 | Passed with scoped deferrals. OQ-103–106 protect mandatory notices, attributable outcomes and field allowlists. Delivery and audit coordination remain architectural. |
| Settings and Global Utilities | 19–22 | 42 | 15 / 27 | Passed with scoped deferrals. OQ-107–112 govern precedence, field evolution, search, partial imports, export allowlists and file safety. Numeric limits and migration mechanisms remain deferred. |

These gates assess documentation boundaries. The remaining partial findings identify acceptance or policy refinements in the matrix. The gates do not establish executable acceptance or approval of each grant. Domain exceptions are recorded with their owning specifications and the shared governance section.

### Decision and evidence boundaries

[Open Questions](open-questions.md) retains 100 Approved and 12 Open records. OQ-070–072 require product decisions before modeling the affected scoring, Stage override and bulk closure behavior. OQ-044–046 are nonblocking refinements for the initial specification. OQ-041, OQ-043, OQ-069 and OQ-089 require security or architecture evidence. OQ-042 requires retention and privacy authority before permanent deletion or anonymization. OQ-090 requires jurisdiction-specific review before tax compliance claims. These restrictions remain effective until reviewed. OQ-091–112 preserve separate technical deferrals in their approved answers.

The [permission registry](permission-registry.md) owns permission identities and the [role matrix](role-permission-matrix.md) owns candidate grants. The [Feedback matrix](feedback-coverage-matrix.md) owns feature scenarios. A permission candidate is not an implemented grant. Shared rules distinguish inline validation, optional confirmed-success Toasts, persistent recovery guidance, recipient notifications and security audit history.

### Phase 03 handoff inventory

The next eligible work is decision closure for the blocked sales behaviors and a Technical Lead review of this baseline. After the gate is cleared, Domain and Database Modeling can use the [module catalog](../module-catalog.md), [feature catalog](../feature-catalog.md), domain specifications and shared rules as inputs.

- Identity and access: one organization, multiple team memberships, optional eligible primary team, multiple roles and action-specific record scopes. Account, invitation, session and lockout lifecycles remain separate. Protect recovery authority.
- Customer and sales: Contact and Company links, primary relationship history, accountable ownership and independent assignment. Leads convert with an authorized Contact. Deals have independent value, Pipeline and Stage history. Active Pipelines require Open and unique Won and Lost categories. Resolve scoring, override persistence and bulk closure before modeling those behaviors.
- Commercial: stable SKU identity, unit-dependent quantity, currency-specific pricing, deterministic discounts and tax treatment, immutable issued versions and accepted snapshots. One Order per Quote across versions. Preserve source identities, cancellation history and independent access. Define numeric representation and unit boundaries during modeling. Tax jurisdiction remains externally reviewed.
- Productivity: stable recurring occurrence identity, original pattern preservation, date-only versus timed values, independent Task owner and assignee, and scoped edits. Keep reporting calendars independent from display preferences.
- Analytics: historical event and cohort attribution, currency and unit separation, authorized country aggregation, server-persisted per-user dashboard preferences and personal report definitions. Handle missing history explicitly.
- Notifications and audit: current recipient eligibility, mandatory security categories, bounded valid recovery, duplicate prevention, durable attributable sensitive outcomes and explicit redaction allowlists. Architecture owns coordination and transport.
- Configuration and files: mandatory policy precedence, controlled Custom Field changes with historical preservation, Contacts-first independent import outcomes, eligible export resources and fields, reauthorization at download and bounded safe file processing. Search and recency must not disclose inaccessible data.
- Security, legal and verification dependencies remain in [Open Questions](open-questions.md) and the [risk register](../../project/risk-register.md). This handoff contains no database schema, API contract or implementation design. Later phases retain their existing sequence.
