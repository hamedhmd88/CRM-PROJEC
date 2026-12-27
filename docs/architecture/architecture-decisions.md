# Architecture decision records

All ADRs below are proposals for Technical Lead review. Product Owner approval is required for changes to product behavior or policy. Approved TDEC directions remain constraints. Status changes require recorded authority and evidence.

## ADR-001 — Modular monolith

Status Proposed. Context Eight domains share transactions and one organization. Related TDEC-001 and domain model. Alternatives Separate services or strict layered Clean Architecture. Decision Keep domain-owned modules in Next.js with selective policies and a worker. Reasoning Preserve transaction locality and manageable operations. Consequences Explicit public interfaces and import restrictions. Risk Circular dependencies. Mitigation Architecture checks and owner review. Verification Dependency graph tests in Phase 15. Authority Technical Lead.

## ADR-002 — Physical data and integrity

Status Proposed. Context Logical identities need relational enforcement. Related TDEC-002, INV-001–030. Alternatives UUIDv7 or random UUID, generic repositories or focused data functions. Decision PostgreSQL with UUIDs, restrictive references and explicit constraints through Prisma and reviewed SQL where necessary. Reasoning Simple identity and integrity. Consequences Custom migration review. Risk ORM constraint gaps. Mitigation Migration and restore tests. Verification Phase 15 database integration.

## ADR-003 — Identity and access

Status Proposed. Context Approved session policies and scoped permissions need independent enforcement. Related TDEC-003, INV-002–004, OQ-041. Alternatives Auth.js or external policy engine. Decision Better Auth for credentials and sessions with CRM-owned effective grants and scoped queries. Reasoning Keep identity and business authority separate. Consequences Lifecycle integration and revocation tests. Risk Stale access. Mitigation Current grant checks and serialized recovery protection. Verification Phase 15 security tests. Authority Technical Lead and Product Owner for open policies.

## ADR-004 — Application contracts

Status Proposed. Context Multiple entry points share behavior. Related TDEC-001 and STD-021. Alternatives Internal HTTP for all reads or direct service calls. Decision Shared authorized operations with Route Handlers for HTTP and Server Actions for first-party commands. Reasoning Reduce duplicate rules. Consequences Consistent DTO and error mapping. Risk Unprotected entry points. Mitigation Negative authorization tests. Verification Phases 13 and 15. Authority Technical Lead.

## ADR-005 — Client state and interface

Status Proposed. Context Interactive forms and lists coexist with server rendering. Related TDEC-004–005. Alternatives Global client store or server-only interactions. Decision Server-first rendering, Fetch, selective TanStack Query, React Hook Form and Zod. Reasoning Limit duplicate state and keep validation consistent. Consequences Explicit invalidation and session cleanup. Risk Stale sensitive data. Mitigation Scope caches and test revocation. Verification Phase 16. Authority Technical Lead.

## ADR-006 — Design system and locale

Status Proposed. Context Persian and English premium UI requires accessible owned styling. Related TDEC-004–005. Alternatives Turnkey UI or fully custom primitives. Decision Owned tokens and composition over native HTML and selective Radix and shadcn source, next-intl with calendar adapters. Reasoning Control visual identity and reduce interaction work. Consequences RTL and calendar validation. Risk Focus and date defects. Mitigation Keyboard and Jalali fixtures. Verification Phases 08–16. Authority Technical Lead and design review.

## ADR-007 — Financial consistency

Status Proposed. Context Issued terms and unique conversion require exact values. Related TDEC-002, OQ-089–090, INV-017–018. Alternatives Integer minor units throughout or decimal arithmetic. Decision Exact decimals, immutable snapshots, coordinated conversion and deterministic allocation. Reasoning Preserve fractional quantities and reconcile totals. Consequences Currency precision and rounding fixtures require review. Risk Duplicate orders and rounding drift. Mitigation Unique source, transaction and idempotency tests. Verification Phase 15 and commercial slices. Authority Technical Lead with Product Owner and legal authority for policy.

## ADR-008 — Durable work and recovery

Status Proposed. Context Notifications and exports must survive process failure. Related TDEC-006, OQ-069. Alternatives Distributed queue or synchronous effects. Decision Transactional outbox and database jobs with leases and idempotent handlers. Reasoning Local independence and durable intent. Consequences At-least-once delivery and reconciliation. Risk Duplicate processing. Mitigation Unique outcomes and bounded retries. Verification Phase 15 crash tests. Authority Technical Lead.

## ADR-009 — Files and documents

Status Proposed. Context Private attachments and historical quotes require controlled access. Related TDEC-006, OQ-042–043. Alternatives Public URLs or object storage first. Decision Private adapter with authorized transfer and conditional Chromium rendering. Reasoning Local development and portability. Consequences Scanning and retention policy remain open. Risk Unsafe files or incorrect Persian output. Mitigation Quarantine review and render fixtures. Verification Phases 15–18. Authority Technical Lead and security/privacy owners.

## ADR-010 — Intelligence and visualization

Status Proposed. Context Scoped metrics, maps and layouts need consistent definitions. Related TDEC-005. Alternatives Client aggregation or server projections. Decision Authorized server aggregates and ECharts adapters, conditional MapLibre. Reasoning Preserve scope and avoid incompatible currency totals. Consequences Layout versions and accessible data alternatives. Risk Information leakage. Mitigation Scoped aggregate tests. Verification Phases 11 and 16. Authority Technical Lead.

## ADR-011 — Testing and deployment

Status Proposed. Context Local independence and repeatable validation are required. Related TDEC-007–008. Alternatives Hosted test services or local Compose. Decision Vitest, Testing Library, Playwright, PostgreSQL integration and Compose with Mailpit. Reasoning Reproducible tests without mandatory paid services. Consequences Isolated databases and worker lifecycle required. Risk Environment drift. Mitigation Locked installs and restore drills. Verification Phases 14–15 and 20. Authority Technical Lead.

## ADR-012 — Session and policy deferrals

Status Conditional. Context OQ-041–043, OQ-069 and OQ-089–090 remain open. Related TDEC-003 and TDEC-006. Alternatives Review scoped mechanisms or defer dependent operations. Decision Propose provider controls, private storage and coordinated recovery while withholding unapproved policies. Reasoning Protect irreversible operations. Consequences Affected workflows need decisions. Risk Premature enablement. Mitigation Explicit feature gates and owner review. Verification See [quality plan](quality-and-validation.md). Authority Product Owner, security, privacy and legal owners as applicable.
