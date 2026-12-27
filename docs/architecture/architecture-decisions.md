# Architecture decision records

The Product Owner approved the directions in ADR-001–011 and the conditional governance approach in ADR-012. Approval covers the directions described below. Exact implementations and unresolved policies require the stated validation and authority. Approved TDEC directions remain constraints.

## ADR-001 — System architecture

Status Approved direction. Approved scope · Modular monolith, domain backend, feature frontend, explicit ownership, shared infrastructure, selective DDD and vertical slices. Context Eight domains share transactions and one organization. Related TDEC-001 and domain model. Alternatives Separate services or strict layered Clean Architecture. Decision Keep domain-owned modules in Next.js with selective policies and a worker. Reasoning Preserve transaction locality and manageable operations. Consequences Explicit public interfaces and import restrictions. Risk Circular dependencies. Mitigation Architecture checks and owner review. Verification Dependency graph tests in Phase 15. Authority Technical Lead.

## ADR-002 — Data architecture

Status Approved direction. Approved scope · PostgreSQL, Prisma 7 compatibility direction, UUIDs, relational constraints and historical preservation. Verify adapter-owned tables and exact schema. Context Logical identities need relational enforcement. Related TDEC-002, INV-001–030. Alternatives UUIDv7 or random UUID, generic repositories or focused data functions. Decision PostgreSQL with UUIDs, restrictive references and explicit constraints through Prisma and reviewed SQL where necessary. Reasoning Simple identity and integrity. Consequences Custom migration review. Risk ORM constraint gaps. Mitigation Migration and restore tests. Verification Phase 15 database integration.

## ADR-003 — Authentication and authorization

Status Approved direction. Approved scope · Better Auth and independent CRM authorization, default deny, current action-specific scopes and ineffective pending grants. OQ-041 remains open. Context Approved session policies and scoped permissions need independent enforcement. Related TDEC-003, INV-002–004, OQ-041. Alternatives Auth.js or external policy engine. Decision Better Auth for credentials and sessions with CRM-owned effective grants and scoped queries. Reasoning Keep identity and business authority separate. Consequences Lifecycle integration and revocation tests. Risk Stale access. Mitigation Current grant checks and serialized recovery protection. Verification Phase 15 security tests. Authority Technical Lead and Product Owner for open policies.

## ADR-004 — Application interfaces

Status Approved direction. Approved scope · Shared application services, explicit interfaces, appropriate Route Handlers and Server Actions, direct authorized Server Component calls. Context Multiple entry points share behavior. Related TDEC-001 and STD-021. Alternatives Internal HTTP for all reads or direct service calls. Decision Shared authorized operations with Route Handlers for HTTP and Server Actions for first-party commands. Reasoning Reduce duplicate rules. Consequences Consistent DTO and error mapping. Risk Unprotected entry points. Mitigation Negative authorization tests. Verification Phases 13 and 15. Authority Technical Lead.

## ADR-005 — Frontend architecture

Status Approved direction. Approved scope · Server-first rendering, Fetch, selective TanStack Query, React Hook Form, Zod, controlled caches and URL state. Axios requires demonstrated need. Context Interactive forms and lists coexist with server rendering. Related TDEC-004–005. Alternatives Global client store or server-only interactions. Decision Server-first rendering, Fetch, selective TanStack Query, React Hook Form and Zod. Reasoning Limit duplicate state and keep validation consistent. Consequences Explicit invalidation and session cleanup. Risk Stale sensitive data. Mitigation Scope caches and test revocation. Verification Phase 16. Authority Technical Lead.

## ADR-006 — UI architecture and localization

Status Approved direction. Approved scope · Native HTML, Radix, selective shadcn source, owned components and tokens, Persian and English, RTL and LTR, light, dark and system themes. Design phases remain pending. Context Persian and English premium UI requires accessible owned styling. Related TDEC-004–005. Alternatives Turnkey UI or fully custom primitives. Decision Owned tokens and composition over native HTML and selective Radix and shadcn source, next-intl with calendar adapters. Reasoning Control visual identity and reduce interaction work. Consequences RTL and calendar validation. Risk Focus and date defects. Mitigation Keyboard and Jalali fixtures. Verification Phases 08–16. Authority Technical Lead and design review.

## ADR-007 — Financial architecture

Status Approved direction. Approved scope · Exact server-authoritative decimals, historical snapshots and immutable issued QuoteVersion. Precision, rounding, allocation, coordination and tax policy need review. Context Issued terms and unique conversion require exact values. Related TDEC-002, OQ-089–090, INV-017–018. Alternatives Integer minor units throughout or decimal arithmetic. Decision Exact decimals, immutable snapshots, coordinated conversion and deterministic allocation. Reasoning Preserve fractional quantities and reconcile totals. Consequences Currency precision and rounding fixtures require review. Risk Duplicate orders and rounding drift. Mitigation Unique source, transaction and idempotency tests. Verification Phase 15 and commercial slices. Authority Technical Lead with Product Owner and legal authority for policy.

## ADR-008 — Durable processing architecture

Status Approved direction. Approved scope · Transactional outbox, database worker, persistent notifications, SSE and idempotent outcomes. Claiming, leases and recovery require validation. No exactly-once guarantee. Context Notifications and exports must survive process failure. Related TDEC-006, OQ-069. Alternatives Distributed queue or synchronous effects. Decision Transactional outbox and database jobs with leases and idempotent handlers. Reasoning Local independence and durable intent. Consequences At-least-once delivery and reconciliation. Risk Duplicate processing. Mitigation Unique outcomes and bounded retries. Verification Phase 15 crash tests. Authority Technical Lead.

## ADR-009 — Storage and documents

Status Approved direction. Approved scope · Private local storage and adapter portability, conditional PDF rendering. File policy and Persian rendering remain open. Context Private attachments and historical quotes require controlled access. Related TDEC-006, OQ-042–043. Alternatives Public URLs or object storage first. Decision Private adapter with authorized transfer and conditional Chromium rendering. Reasoning Local development and portability. Consequences Scanning and retention policy remain open. Risk Unsafe files or incorrect Persian output. Mitigation Quarantine review and render fixtures. Verification Phases 15–18. Authority Technical Lead and security/privacy owners.

## ADR-010 — Analytics and visualization

Status Approved direction. Approved scope · Permission-aware server aggregation, controlled reports, ECharts First and country-level geography. MapLibre remains conditional. Context Scoped metrics, maps and layouts need consistent definitions. Related TDEC-005. Alternatives Client aggregation or server projections. Decision Authorized server aggregates and ECharts adapters, conditional MapLibre. Reasoning Preserve scope and avoid incompatible currency totals. Consequences Layout versions and accessible data alternatives. Risk Information leakage. Mitigation Scoped aggregate tests. Verification Phases 11 and 16. Authority Technical Lead.

## ADR-011 — Testing architecture

Status Approved direction. Approved scope · Vitest, Testing Library, Playwright, real PostgreSQL integration and layer-appropriate security, localization, accessibility and regression tests. Context Local independence and repeatable validation are required. Related TDEC-007–008. Alternatives Hosted test services or local Compose. Decision Vitest, Testing Library, Playwright, PostgreSQL integration and Compose with Mailpit. Reasoning Reproducible tests without mandatory paid services. Consequences Isolated databases and worker lifecycle required. Risk Environment drift. Mitigation Locked installs and restore drills. Verification Phases 14–15 and 20. Authority Technical Lead.

## ADR-012 — Conditional policies

Status Approved conditional governance. Approved scope · Preserve conditional mechanisms and policies until responsible approval and validation. Governance approval does not approve unresolved policies. Context OQ-041–043, OQ-069 and OQ-089–090 remain open. Related TDEC-003 and TDEC-006. Alternatives Review scoped mechanisms or defer dependent operations. Decision Propose provider controls, private storage and coordinated recovery while withholding unapproved policies. Reasoning Protect irreversible operations. Consequences Affected workflows need decisions. Risk Premature enablement. Mitigation Explicit feature gates and owner review. Verification See [quality plan](quality-and-validation.md). Authority Product Owner, security, privacy and legal owners as applicable.
