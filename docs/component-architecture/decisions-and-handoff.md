# Decisions and handoff

## Proposed decision records

CAD-001–012 directions are Approved by the Product Owner in the Phase 10 instructions. Existing approved technology and Design System directions retain their authority. Evidence is the linked [architecture](architecture.md), [contracts](contracts.md), [research](external-research.md) and [Supply audit](supply-audit.md). Dependencies and validation are listed per record. Phase numbers indicate future work.

### CAD-001 — Hybrid ownership

Shared UI overlaps feature behavior. The recommendation is seven layers with downward dependencies. Alternatives include single library or feature-only components. Clear ownership adds boundary review. The main risk is domain leakage. Affected domains are All domains. Relevant phases are 16, 18. Future validation should review import graph and server boundaries. Dependencies include Design System and modular monolith boundaries. Status is Approved at direction level. Implementation remains subject to validation.

### CAD-002 — Feature organization

Shared abstractions can obscure domain ownership. The recommendation is co-locate feature components and services. Alternatives include atomic folders or global component tree. Local changes stay contained with some duplication. The main risk is premature extraction. Affected domains are All domains. Relevant phases are 16, 18. Future validation should check ownership and duplicate patterns. Dependencies include CAD-001 and feature ownership. Status is Approved at direction level. Implementation remains subject to validation.

### CAD-003 — Typed contracts

Inconsistent props complicate composition. The recommendation is bounded typed props and explicit slots. Alternatives include universal component props or unrestricted strings. More API review with clearer behavior. The main risk is breaking public apis. Affected domains are All domains. Relevant phases are 16, 18. Future validation should type and interaction contract tests. Dependencies include CAD-001 and React TypeScript baseline. Status is Approved at direction level. Implementation remains subject to validation.

### CAD-004 — Variants and tokens

Visual options can diverge from foundations. The recommendation is semantic roles with reviewed component aliases. Alternatives include raw styles or extensive alias registry. Restricts local styling while preserving themes. The main risk is token drift. Affected domains are All domains. Relevant phases are 16, 19. Future validation should resolve themes and contrast. Dependencies include DSD-001–007 and canonical token registry. Status is Approved at direction level. Implementation remains subject to validation.

### CAD-005 — Interaction sources

Complex focus behavior requires maintained primitives. The recommendation is native first with conditional Radix and selective shadcn source. Alternatives include entire custom library or wholesale source import. Review dependencies and own wrappers. The main risk is focus and supply chain. Affected domains are All domains. Relevant phases are 16, 18. Future validation should keyboard and dependency review. Dependencies include CAD-001 and accessibility contracts. Status is Approved at direction level. Implementation remains subject to validation.

### CAD-006 — Supply governance

Visual reference has restricted source rights. The recommendation is reference first and gated licensed adoption. Alternatives include independent custom work or licensed adaptation after approval. Limits direct reuse pending rights. The main risk is redistribution and provenance. Affected domains are All domains. Relevant phases are 12, 14, 16, 19. Future validation should verify project rights and exact source notices. Dependencies include VREF-057–058 and RISK-017. Status is Approved at direction level. Implementation remains subject to validation.

### CAD-007 — Table engine

Large scoped lists need consistent state. The recommendation is conditional TanStack Table with owned markup. Alternatives include native table only or full grid suite. Flexible state needs adapter ownership. The main risk is selection scope and performance. Affected domains are Customer, Sales, Commercial, Audit. Relevant phases are 16, 18. Future validation should test paging, sorting, selection and keyboard. Dependencies include CAD-003 and feature query contracts. Status is Approved at direction level. Implementation remains subject to validation.

### CAD-008 — Feedback

Multiple layers can duplicate messages. The recommendation is typed feedback routing with conditional Sonner. Alternatives include owned presenter or direct library calls. Central routing requires operation ownership. The main risk is false success and duplicate announcements. Affected domains are All domains. Relevant phases are 10, 16, 18. Future validation should check outcomes, focus, deduplication and live regions. Dependencies include CAD-003 and approved feedback architecture. Status is Approved at direction level. Implementation remains subject to validation.

### CAD-009 — Visualization

Charts need consistent meaning and alternatives. The recommendation is eCharts first with native or SVG for simple indicators. Alternatives include single chart engine for everything or other chart suite. Adapters require lifecycle handling. The main risk is misleading data and rendering cost. Affected domains are Sales Intelligence. Relevant phases are 11, 16, 18, 19. Future validation should reconcile data, resize and reduced motion. Dependencies include DSD-006 and authorized analytics DTOs. Status is Approved at direction level. Implementation remains subject to validation.

### CAD-010 — Rendering boundaries

Broad client boundaries increase hydration cost. The recommendation is server first with small interactive islands. Alternatives include client-only shell or server-only interaction. Serialization and provider design need care. The main risk is data exposure and hydration. Affected domains are All domains. Relevant phases are 16, 18. Future validation should check serialized props and hydration. Dependencies include CAD-001 and Next.js rendering constraints. Status is Approved at direction level. Implementation remains subject to validation.

### CAD-011 — Inclusive contracts

Interaction must work across languages and devices. The recommendation is wCAG target with logical layout and locale-aware formatting. Alternatives include per-page fixes or duplicated locale components. Manual verification remains necessary. The main risk is rtl and accessibility regressions. Affected domains are All domains. Relevant phases are 10, 12, 16, 20. Future validation should manual assistive technology and width matrix. Dependencies include DSD-007 and locale architecture. Status is Approved at direction level. Implementation remains subject to validation.

### CAD-012 — Quality and lifecycle

Reusable APIs need evidence and ownership. The recommendation is risk-based tests and documented lifecycle. Alternatives include ad hoc examples or uniform test suites. Evidence maintenance requires ownership. The main risk is unverified regression claims. Affected domains are All domains. Relevant phases are 14, 16, 18, 20. Future validation should review examples, source provenance and test evidence. Dependencies include CAD-003 and existing quality governance. Status is Approved at direction level. Implementation remains subject to validation.

## Domain ownership

| Domain | Modules | Main component responsibilities |
|---|---|---|
| Organization & Access | MOD-01, MOD-14, MOD-15, MOD-16 | Authentication, users, roles, permissions and teams |
| Customer Management | MOD-03, MOD-04 | Contacts, companies, ownership, notes and history |
| Sales Lifecycle | MOD-05, MOD-06, MOD-07 | Leads, deals, stages and conversion |
| Commercial Management | MOD-08, MOD-09, MOD-10 | Catalog, quotes, orders and exact values |
| Productivity & Collaboration | MOD-11, MOD-12 | Tasks, activities, recurrence and calendar |
| Sales Intelligence | MOD-02, MOD-13 | Dashboard, reports, charts and geographic views |
| Notifications & Auditability | MOD-17, MOD-18 | Notifications, recovery and read-only audit records |
| Settings & Global Utilities | MOD-19, MOD-20, MOD-21, MOD-22 | Preferences, profile, search and file exchange |

[Feature traceability](feature-traceability.md) maps every approved feature to a primary surface. The [page inventory](../product/page-inventory.md) remains proposed. List pages compose tables and filters, detail pages compose summaries and timelines, and overlays support bounded actions. Dashboard, pipeline and calendar pages consume feature-owned views. Route choices remain with Phase 10 and 11.

## Lifecycle

A proposal records purpose, owner, reuse evidence and alternatives. Review overlapping inventory entries before adding shared UI. Move from Proposed through review and explicit specification approval. Ready for Implementation requires a scoped owner and validation plan. Implemented and Verified require separate evidence. Deprecation records replacement, migration and removal timing. Rejected proposals retain their IDs. Review breaking API changes, token additions, external revisions and accessibility regressions with the responsible owner. Synchronize contracts, examples, traceability and decision records.

## Handoff

| Phase | Inputs and responsibility |
|---|---|
| 10 | Define interaction patterns for fields, feedback, overlays, navigation and accessible controls. Review Supply interaction references. |
| 11 | Specify page templates, table and chart patterns, widget composition and responsive visualizations. |
| 12 | Validate rendered Figma variants, states, tokens, material levels, motion and both locales. Continue supplemental visual research. |
| 14 | Include provenance, decision authority and component boundaries in agent bootstrap. Continue skill research under existing governance. |
| 16 | Validate dependencies, server/client boundaries, token mapping and foundational components before adoption. |
| 18 | Implement feature compositions with server authorization and scoped tests. |
| 19 | Validate justified motion and visual polish with reduced motion and performance evidence. |
| 20 | Audit accessibility, security, performance, localization and regression evidence. |

Phase 10 uses these approved directions. No downstream implementation is authorized by this specification.

## Phase 09 finalization

The Product Owner approved CAD-001–012 as architectural directions in the Phase 10 instructions. CAD-007 remains conditional on technical validation. CAD-005 permits selective shadcn source consideration with CRM styling and ownership. CAD-006 permits licensed research candidates subject to all access and adoption gates. Approval does not authorize installation, source import, runtime compatibility, accessibility certification or performance verification. The [inventory reconciliation](inventory.md) and [Supply audit](supply-audit.md) retain those boundaries.

Quality Gate A passed with scoped deferrals at documentation level. The 99 conceptual units and 290 tokens remain unchanged. Runtime, source, visual and security validation remain unexecuted.
