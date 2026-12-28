# Page architecture

Phase 11 specifies page composition and data presentation. PTDEC-001–012 directions are approved. Phase 11 is finalized at specification level with scoped validation deferrals. No UI, Figma assets or runtime tests have been created.

## Reading order

- [Template system](template-system.md) owns TPL contracts and shell regions.
- [Collections and workflows](collections-and-workflows.md) owns table, board, calendar, commercial and workflow composition.
- [Data visualization](data-visualization.md) owns VIZ contracts and metric integrity.
- [Dashboard and geography](dashboard-and-geography.md) owns WGT layout and country intelligence.
- [Responsive and Figma](responsive-and-figma.md) owns design validation and handoff.
- [Research and Supply](research-and-supply.md) records evidence and adoption limits.
- [Decisions and validation](decisions-and-validation.md) records proposals, gates and deferrals.

## Coverage by Phase 11 scope

| Scope | Specification |
|---|---|
| 01 Shell and navigation | Template system |
| 02 Sidebar and header | Template system |
| 03 Page header and toolbar | Template system |
| 04 Dashboard | Dashboard and geography |
| 05 CRUD lists | Collections and workflows |
| 06 Record details | Template system |
| 07 Create and edit | Template system |
| 08 Advanced DataTable | Collections and workflows |
| 09 Kanban and pipeline | Collections and workflows |
| 10 Calendar and activity | Collections and workflows |
| 11 Commercial documents | Collections and workflows |
| 12 Reports and analytics | Data visualization |
| 13 Authentication | Template system |
| 14 Settings and administration | Template system |
| 15 Charts | Data visualization |
| 16 Metric integrity | Data visualization |
| 17 Geographic intelligence | Dashboard and geography |
| 18 Widgets | Dashboard and geography |
| 19 Responsive architecture | Responsive and Figma |
| 20 Inventory and traceability | [Page Inventory](../product/page-inventory.md) and [feature presentation](../ui-patterns/domain-traceability.md) |

## Business coverage

The [Page Inventory](../product/page-inventory.md) reconciles 36 page identities. The [feature presentation matrix](../ui-patterns/domain-traceability.md) maps all 253 features across 22 modules and eight domains. Feature-specific policy and grants remain owned by the approved requirements and domain model. Global and contextual features may use the shell or an overlay within a page. A mapped template does not create a new route or permission.

Use the [requirements index](../product/requirements/INDEX.md), [architecture index](../architecture/INDEX.md), [Design System](../design-system/INDEX.md), [Component Architecture](../component-architecture/INDEX.md) and [Pattern System](../ui-patterns/INDEX.md) for their authoritative decisions.
## Phase 11 finalization

PTDEC-001–012 directions are approved. The [Figma readiness index](../figma-design/INDEX.md) consumes these contracts for Phase 12.0 planning. Detailed proposals and implementation verification retain their documented statuses.

## R3 page coverage

The generator records page, template and module identifiers and provides scoped responsive batches. The coverage matrix distinguishes base scenes from planned variants. Some screens remain illustrative compositions requiring domain review. See the [design handoff](../figma-design/design-traceability-and-handoff.md).


## R4 visual foundation gate

Preserve approved template and page identities. Authentication uses an independent layout. Full page, responsive and dashboard designs follow foundation approval. The [Figma handoff](../figma-design/INDEX.md) records current scope.

## R4.2 foundation handoff

Responsive foundation examples demonstrate layout adaptation without creating product pages. Template and metric ownership remains unchanged.

## Phase 16 templates

Reusable page headers, containers, grids, cards, form, collection, detail, settings and authentication layouts live in src/components/templates. The workspace and profile use the protected shell. The templates provide composition points for future modules. Full business pages remain deferred.


## Phase 16.1 composition

The development-only dashboard uses the shared application shell and widgets with synthetic fixtures. The real workspace presents session and profile information only. Responsive grids preserve reading order and constrain chart canvases. Table overflow remains within its container. Authentication retains its independent public layout.
