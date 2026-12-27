# System and module architecture

## Style and boundaries

Recommend a modular monolith in one Next.js repository and deployment, with a separately run worker from the same codebase. Organize server behavior by the eight domain owners and UI by feature. Server Components compose authorized reads. Route Handlers and Server Actions call the same application operations. Domain policies express rules independent of transport. Prisma access stays inside the owning module, with infrastructure adapters for external effects.

Use selective domain modeling for state transitions, permissions and money. Simple CRUD may use a validated service and a focused data function. Complex commands own orchestration and transactions. Interfaces are useful at external boundaries and where substitution is needed for tests. A generic repository over Prisma adds little. Separate services and event sourcing increase operational and consistency costs without a demonstrated need. Strict Clean Architecture for every operation and strict Atomic Design add unnecessary layers.

## Context and containers

```mermaid
flowchart LR
  User[CRM user] --> App[CRM application]
  App --> Mail[Local mail sandbox or approved mail transport]
  App --> DB[(PostgreSQL)]
  App --> Files[(Private storage)]
  Worker[CRM worker] --> DB
  Worker --> Files
  Worker --> Mail
```

```mermaid
flowchart TB
  Browser[Browser] --> Web[Next.js server]
  Web --> Services[Authorized application services]
  Services --> Modules[Domain modules]
  Modules --> DB[(PostgreSQL)]
  Modules --> Store[Private storage adapter]
  Worker[Worker process] --> DB
  Worker --> Store
  Worker --> Mail[Mail adapter]
  Web --> SSE[Authenticated SSE]
  SSE --> DB
  SSE --> Browser
```

## Domain dependencies

Arrows represent permitted consumption of public operations or contracts. Authorization is a prerequisite across all domains. Audit and notification recording use a shared transactional integration contract with no reverse dependency on business internals.

```mermaid
flowchart LR
  A[Organization and Access]
  C[Customer Management]
  S[Sales Lifecycle]
  M[Commercial Management]
  W[Productivity and Collaboration]
  I[Sales Intelligence]
  N[Notifications and Auditability]
  G[Settings and Global Utilities]
  C --> A
  S --> A
  S --> C
  M --> A
  M --> C
  M --> S
  W --> A
  W --> C
  W --> S
  I --> A
  I --> S
  I --> M
  G --> A
  G --> C
  N --> A
```

Business modules append events through an infrastructure contract. Consumers obtain scoped facts through owner interfaces. Global imports delegate writes to the owner. Dependency direction is enforced by import restrictions and architecture tests in Phase 15. Prevent cycles by moving shared data contracts to the narrow owner or an explicitly neutral contract. Avoid cross-module table writes.

## Execution boundaries

```mermaid
flowchart LR
  UI[Feature UI] --> Client[Client interaction]
  Client --> HTTP[Route Handler or Server Action]
  RSC[Server Component] --> Service[Application operation]
  HTTP --> Service
  Service --> Policy[Domain and access policy]
  Service --> Data[Owner data access]
  Data --> DB[(PostgreSQL)]
```

```mermaid
sequenceDiagram
  participant B as Browser
  participant S as Next server
  participant D as Application service
  participant P as PostgreSQL
  B->>S: Navigate or submit
  S->>D: Validated input and session context
  D->>P: Current grants and scoped data
  P-->>D: Authorized facts
  D-->>S: Safe DTO or normalized error
  S-->>B: Rendered result or response
```

Browser modules may import public DTOs and UI contracts. Secrets, database clients and policies stay server-only. Server Components use service calls directly. Client boundaries contain interaction, browser APIs and query caches. Server Actions are public entry points requiring validation and authorization.

## Conceptual directory tree

The following is a proposal. No application directories are created in Phase 05.

```text
src/
  app/
    [locale]/
      (public)/                 authentication pages
      (app)/                    protected shell and feature routes
    api/                        explicit HTTP boundaries and SSE
  features/
    contacts/                   feature UI, hooks, schemas, query keys
    deals/                      feature UI and interactions
    quotes/                     feature UI and interactions
  components/
    ui/                         owned primitives and variants
    shared/                     reusable composition
    layouts/                    layout and page templates
  server/
    modules/
      organization-access/      operations, policies, data
      customer-management/
      sales-lifecycle/
      commercial-management/
      productivity-collaboration/
      sales-intelligence/
      notifications-audit/
      settings-utilities/
    infrastructure/             database, storage, mail, outbox, logging
    worker/                     process entry and job handlers
  shared/
    contracts/                  transport-safe shared types
    validation/                 genuinely shared value validation
  lib/                          narrow framework adapters
  hooks/                        shared browser hooks when justified
  config/                       typed configuration boundaries
  i18n/                         locale routing and messages
  styles/                       tokens and global CSS
prisma/                         future schema and migrations
tests/                          integration, E2E and architecture suites
docs/                           authoritative documentation
scripts/                        reviewed engineering tasks
```

Use kebab-case directories and files, PascalCase React components, camelCase functions and descriptive PascalCase type names. Co-locate unit tests with owners. Use @/* for src imports. Export narrow public entry points and avoid broad barrels or deep imports into another module. Mark server entry modules server-only and client entry modules with the client directive. Keep environment reads in configuration and expose only explicitly public values. Shared UI cannot import features or server modules.

## Domain ownership

| Domain | Owned data and rules | Public operations and dependencies |
|---|---|---|
| Organization and Access | ENT-001–014, identity eligibility, teams, grants and delegation | Authenticate via adapter, invite, change account and grants, evaluate current permission and scope. Protect last effective recovery administrator. |
| Customer Management | ENT-015–026, ownership history, links, notes, tags and segments | Create, assign, archive, restore, detect duplicates and manage links. Use access checks and private file adapter. Duplicate signals require review. |
| Sales Lifecycle | ENT-027–040, scoring, conversion, pipelines, stages and history | Qualify and convert leads, transition deals, bulk close and record probability changes. Reference customer identities through scoped operations. |
| Commercial Management | ENT-041–053, catalog, dated prices, tax and discount configuration, snapshots | Issue, revise, accept and convert quotes, cancel orders. Consume customer and deal references. Preserve immutable issued terms. |
| Productivity and Collaboration | ENT-054–062, tasks, activities, recurrence, reminders and links | Schedule, assign and edit occurrences. Resolve authorized customer and sales references. Timezone ambiguity requires validated policy. |
| Sales Intelligence | ENT-063–067, layouts, saved reports, metric definitions and geography | Aggregate authorized facts from sales and commercial owners. Persist configurations; derived metrics remain projections. |
| Notifications and Auditability | ENT-068–070, recipient notices, preferences, audit | Persist recipient-specific notices and redacted attributable audit records. Consume durable events; enforce current visibility. |
| Settings and Global Utilities | ENT-071–080, preferences, custom fields, favorites, imports and exports | Manage policy and versioned fields, scoped search and import/export requests. Delegate domain writes and permission checks to owners. |

Each owner validates actions and record scopes before data access, writes audit intent for sensitive changes and emits durable events for relevant outcomes. Queries produce scoped DTOs. Error categories include validation, denied access, conflict, unavailable dependency and uncertain outcome. Features select feedback channels from normalized results. Tests cover each owner's rules and cross-domain contracts. Implement only after relevant product gaps and compatibility gates are resolved.

## Server and client execution

```mermaid
flowchart TB
  RSC[Server rendering] --> Service[Server-only services]
  RSC --> Props[Serializable safe DTO]
  Props --> Client[Client interaction]
  Client --> Action[Action or HTTP boundary]
  Action --> Service
  Service --> Data[Owner data access]
```

## Data access execution

```mermaid
flowchart LR
  Request --> Auth[Current authority]
  Auth --> Policy[Domain policy]
  Policy --> Tx[Transaction owner]
  Tx --> Data[Scoped data access]
  Tx --> Audit[Audit and outbox]
  Data --> DB[(PostgreSQL)]
  Audit --> DB
```

## Domain execution contracts

| Owner | Transaction and events | Errors and feedback | Audit, tests and prerequisites |
|---|---|---|---|
| Organization and Access | Coordinate role changes and recovery administrator protection. Publish eligibility changes through durable intent. | Denied delegation, stale assignment and invalid invitation use safe codes. | Audit grant and account changes. Test pending grants and concurrent administrator removal after identity integration. |
| Customer Management | Write ownership history and current links together. Publish authorized lifecycle outcomes. | Duplicate candidates, archive conflicts and invalid primary links produce actionable results. | Audit ownership and lifecycle changes. Test link uniqueness and restore after scoped access exists. |
| Sales Lifecycle | Convert lead and create deal atomically. Record transition and probability changes. | Stale stage, invalid transition and duplicate conversion return conflicts. | Audit state changes. Test conversion races after customer identity contracts are available. |
| Commercial Management | Issue immutable snapshots and coordinate order source uniqueness. Publish committed lifecycle facts. | Invalid prices, totals and stale versions produce safe field or conflict feedback. | Audit issuance, acceptance and cancellation. Test exact totals after price and tax policy review. |
| Productivity and Collaboration | Coordinate series edits and reminder intent. Publish work changes. | Invalid time, recurrence conflict and inaccessible link require correction. | Audit assignments and edits. Test DST and occurrence identity after calendar validation. |
| Sales Intelligence | Save layouts and report definitions with version checks. Read scoped aggregates. | Invalid configuration and unavailable source return scoped errors. | Audit configuration changes where required. Test aggregate isolation after source contracts exist. |
| Notifications and Auditability | Persist deduplicated notices and append audit records. Consume committed events. | Retry transient delivery and expose authorized recovery status. | Test recipient isolation and redaction after outbox integration. |
| Settings and Global Utilities | Version definitions and process import rows independently through owners. | Invalid mapping, forbidden overwrite and partial results remain actionable. | Audit policy and export access. Test per-row authorization after owner operations exist. |

Public operations return safe typed results. Read and list operations apply scope before selection. Create validates referenced identities and defaults. Update compares versions. Archive and restore check lifecycle and dependent links. Restricted deletion remains disabled pending policy. Bulk commands return per-record outcomes. Financial commands use server calculations. Import delegates each row to its owner. Export revalidates permission before generation and download.

## Interface and data ownership checks

A module exports operation input and result contracts and scoped read functions. Its data functions and policy internals remain private. Cross-domain commands use explicit application orchestration and a shared transaction context only where atomicity is required. The transaction owner controls commit. Check the caller and target permissions independently. Architecture tests reject forbidden imports and cycles. Review any exception in an ADR before widening boundaries.

## Approved ownership and execution rules

Frontend features own interaction and presentation. Backend modules own business rules and writes. Shared UI owns reusable primitives, layouts and page templates, with templates accepting content and layout slots. Feature utilities stay with their feature. Shared directories require a demonstrated cross-owner responsibility. Public module entries expose operations and DTOs only. Reject imports of another module's data layer and browser imports of server code. Route handlers and actions call the same authorized operation. Server Components may call it directly. Enforce these boundaries with import checks and architecture tests in Phase 15.
