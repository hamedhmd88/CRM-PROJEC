# Component Architecture

Phase 09 is closed at specification level. CAD-001–012 directions are approved with scoped validation deferrals. No implementation or dependency adoption is authorized.

- [Architecture and ownership](architecture.md)
- [Master inventory](inventory.md)
- [Feature traceability](feature-traceability.md)
- [Contracts and state conventions](contracts.md)
- [Specialized components](specialized-components.md)
- [Inclusive interaction and quality](quality.md)
- [External research](external-research.md)
- [Supply audit](supply-audit.md)
- [Decision proposals and handoff](decisions-and-handoff.md)
- [Quality Gate B](quality-gate.md)

The [Design System](../design-system/INDEX.md) owns foundations and tokens. The [visual reference catalog](../visual-direction/reference-catalog.md) owns permanent reference registration. Product and architecture documents retain authority over business scope and system boundaries.

## Pattern handoff

The [UI/UX Pattern System](../ui-patterns/INDEX.md) consumes component contracts. CAD-001–012 directions are approved with the documented conditions.

## Page composition handoff

The [Page Architecture](../page-architecture/INDEX.md) consumes approved CAD directions and existing component contracts. New page proposals do not change component ownership or grant adoption rights.

## R3 design traceability

The generated catalog in design/CRM Design Generator/src/catalog.generated.ts tracks the approved inventory. The generator prepares compact component specimens and selected state variants. Review the [handoff](../figma-design/design-traceability-and-handoff.md) for limitations before treating specimens as approved production components.


## R4 visual foundation gate

Preserve the approved component inventory and interaction ownership. Future components derive visual values from the [reconstructed Design System](../design-system/INDEX.md). Only representative controls are prepared for this gate. Previous R3 specimen coverage is historical.

## R4.2 foundation handoff

The proposed component token mappings and representative controls consume existing component contracts. Full component library and interaction variants remain deferred. No new feature permissions or workflows are introduced.

## Phase 16 implementation

Shared controls, Radix overlays, table, feedback and chart hosts live in one folder per component under src/components/ui. Component-owned CSS is colocated; tokens and cross-component layout rules stay in src/styles. Auth art and feedback live in src/features/auth/components, and the preview's stage filter lives in src/features/foundations. The inventory above remains the specification baseline. Future specialized components require feature-specific validation.


## Phase 16.1 shared implementation

The shell, overlays, controls and preview reuse shared components. Filter drafts apply together and support individual clearing and reset. Tables support controlled sorting and selection, with pagination and column visibility owned by the caller. Preview row details are local fixtures. Explain non-obvious accessibility and lifecycle behavior in English comments.
