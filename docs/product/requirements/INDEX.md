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

Gate A passed with scoped downstream deferrals. PD-028 integrates OQ-044–046 and OQ-070–072. The [traceability matrix](traceability-matrix.md) records 111 Specified and 142 Partially Specified features, with findings, ownership and impact. Specification coverage remains separate from individual approval and verification. The 1,340 requirement-family records retain their individual statuses, including 51 Approved and 1,289 Proposed.

The [Open Questions register](open-questions.md) retains 106 Approved and seven Open records. OQ-113 concerns the known-zero size band only. Preserve the known count without assigning a band pending review. OQ-041–043, OQ-069, OQ-089 and OQ-090 retain scoped security, privacy, architecture and legal restrictions. Permanent deletion remains disabled pending retention authority. No unresolved decision prevents representing the approved logical behavior.

The [permission registry](permission-registry.md) and [role matrix](role-permission-matrix.md) retain independent proposed grants. Sensitive Sales Manager grants remain Pending and ineffective. The [Feedback matrix](feedback-coverage-matrix.md) retains 781 scenarios across 253 features. Neither detailed approval nor implementation verification follows from this gate.

Phase 03 owns conceptual and logical modeling only. The Phase 03 domain index will record modeling status and downstream handoff.
