# Design System foundations

## Principles

A coherent premium CRM favors readable operational data, stable hierarchy, selective depth and meaningful analytics. Apply Precision Minimal to the shared foundation, Midnight Glass to selective material depth and Ambient Intelligence to bounded analytics expression. Support English and Persian equally. Every essential operation remains discoverable and keyboard accessible.

## Architecture and ownership

The Design System owns visual rules and documented tokens. Shared UI supplies reusable interaction primitives. Shared application components assemble CRM context such as navigation and feedback presentation. Feature components own domain behavior and authorization-aware content. UI patterns describe recurring interactions. Page templates organize patterns. Application pages compose them with feature data. Figma mirrors approved specifications and records visual evidence.

Conceptual dependencies

- Documentation and approved decisions → canonical foundation values → semantic roles → optional component aliases.
- Semantic roles → shared UI → shared application components → feature components → page composition.
- UI patterns reference shared UI and feature behavior. Page templates reference patterns.
- Figma variables and styles mirror canonical values. Design review feeds changes back to the documentation owner.

Keep Feature-Based architecture. Atomic Design vocabulary can describe small controls and compositions during review. It does not determine physical folders or dependency direction. Shared UI must not import feature code. Business rules, access decisions and financial calculations remain in their approved domain owners.

## Hybrid UI

Use Radix primitives where accessible interaction behavior fits. Adopt shadcn/ui selectively after review and adapt its appearance to CRM semantics. Custom reusable components cover product-specific needs. Tailwind CSS 4 and CSS custom properties expose approved visual roles. Library defaults do not override the system. Review focus, portals, keyboard behavior and RTL for every adopted primitive. Component APIs, size variants and composition contracts belong to Phase 09.

## Domain coverage

| Domain | Modules | Foundation emphasis |
|---|---|---|
| Organization and Access | MOD-01, 14, 15, 16 | Solid forms, compact users, explicit permission matrix, team records |
| Customer Management | MOD-03, 04 | Dense tables, readable record details and relationships |
| Sales Lifecycle | MOD-05, 06, 07 | Status labels, record hierarchy, keyboard alternatives for board movement |
| Commercial Management | MOD-08, 09, 10 | Solid catalog and documents, tabular amounts and currency |
| Productivity and Collaboration | MOD-11, 12 | Task status, calendar and agenda, clear dates |
| Sales Intelligence | MOD-02, 13 | KPI hierarchy, ECharts First, labeled geographic flows and table alternatives |
| Notifications and Auditability | MOD-17, 18 | Persistent chronology, semantic notifications, solid audit tables |
| Settings and Global Utilities | MOD-19, 20, 21, 22 | Grouped forms, focus-managed commands, import and export progress |

The [feature catalog](../product/feature-catalog.md) remains authoritative for all 253 features. These foundations apply across its page families without changing scope or permissions.


## R4 proposal

The [R4 visual proposals](r4-visual-proposals.md) record reconstructed values. VR-03 governs visual identity. The Product Owner accepted the native R4.2.1 foundation as partial. Preserve approved contracts and validate implementation in the browser.
