# CRM documentation

This directory records the approved product scope and the engineering plan. It is the entry point for incremental documentation. Product Discovery is checkpointed. Phase 02.1 is structurally accepted. Phase 02.2 access and Phase 02.3 customer policies are integrated. Phase 02.4 sales policies are integrated. Phase 02.5 commercial policies are integrated. Phase 02.12 closed the requirements baseline with scoped deferrals under PD-028. See the [baseline assessment](product/requirements/INDEX.md).

## Reading order and ownership

The [domain modeling index](domain/INDEX.md) owns Phase 03 logical modeling, integrity and the Phase 04 handoff.

1. [Product vision](product/product-vision.md) defines purpose and outcomes.
2. [Product scope](product/product-scope.md) owns boundaries and assumptions.
3. [Product decisions](product/product-decisions.md) records approved decisions and open details.
4. [Product standards](product/product-standards.md) owns cross-cutting requirements.
5. [Module catalog](product/module-catalog.md) describes module responsibilities.
6. [Feature catalog](product/feature-catalog.md) is the authoritative feature register.
7. [Page inventory](product/page-inventory.md) proposes navigation and page candidates.
8. [Release roadmap](product/release-roadmap.md) owns milestone sequencing.
9. [Glossary](product/glossary.md) owns shared terminology.
10. [Engineering roadmap](project/roadmap.md) owns phase gates.
11. [Current state](project/current-state.md) records observed and historical evidence.
12. [Risk register](project/risk-register.md) owns risks and mitigation directions.
13. [Requirements documentation](product/requirements/INDEX.md) owns the requirements reading order, conventions and coverage references.
14. [Phase 17 Contacts evidence](development/contacts-phase-17.md) records implementation traceability and remaining gates.

## Maintenance

Update the authoritative document when a decision changes and link to it elsewhere. Record unresolved details explicitly. Review product changes with the Product Owner before changing approved scope. Update the current-state snapshot after verified milestones. Future business rules, architecture decisions, API contracts, UI patterns and tests will be added in their designated phases.

## Conventions

PD-XXX identifies decisions, MOD-XX modules, F-XX-XX features, PAGE-XXX pages, STD-XXX standards, RISK-XXX risks and REL-X.X releases. Use the requirements framework for FR, NFR, BR, US, UC, AC, ST, EC, PERM and OQ identifiers. Reserve ADR-XXX, API-XXX, PAT-XXX and TC-XXX for future records. Preserve identifiers and never reuse retired identifiers for unrelated work. Future specifications and tests should reference feature IDs.

Approved Planning Scope describes scope approval. Not Started describes implementation. To Be Specified describes unresolved business rules. Proposed allocations and pages remain subject to review. Completed describes verified phase completion, In Progress describes current work, and Planned describes future work.

## Technical research

The [technology index](technology/INDEX.md) owns Phase 04 research and approved directions.

## Software architecture

The [architecture index](architecture/INDEX.md) owns the Phase 05 approved directions, conditional mechanisms and review gates.

## AI engineering

The [AI engineering index](ai-engineering/INDEX.md) owns the Phase 06 operating model, skill research and future bootstrap plan. Architecture approvals remain in the architecture decision register.

## Visual direction

The [visual direction index](visual-direction/INDEX.md) records the approved Phase 07 directions. Supplemental visual research is mandatory in Phases 08 and 12.

## Design System

The [Design System index](design-system/INDEX.md) owns Phase 08 specification foundations, proposed token values, motion and governance. Component contracts are maintained in the component architecture index.

Phase 08 directions are approved. Supply research and licensing are recorded in the [visual reference catalog](visual-direction/reference-catalog.md).

## Component architecture

The [component architecture index](component-architecture/INDEX.md) owns Phase 09 specifications, proposed decisions and feature mapping. The [Supply audit](component-architecture/supply-audit.md) owns component-level research.

## UI/UX Pattern System

The [pattern index](ui-patterns/INDEX.md) owns Phase 10 interaction contracts and traceability. Product requirements, Design System and component architecture retain their existing authority.

## Page architecture

The [Page Architecture index](page-architecture/INDEX.md) owns Phase 11 template, visualization and widget contracts. PTDEC-001–012 directions are approved. The [Page Inventory](product/page-inventory.md) retains page identities. The [feature presentation matrix](ui-patterns/domain-traceability.md) connects features to presentation. Approved product, architecture, component and pattern directions remain authoritative.

## Design delivery

The Product Owner reports successful R4.2.1 foundation generation and accepts a partial baseline. Full Figma coverage is deferred. [Figma governance](figma-design/design-execution-and-governance.md) records the supporting role of Figma. [Visual direction](visual-direction/INDEX.md) identifies the Phase 16 image as the sole visual authority. [Design System](design-system/INDEX.md) owns specifications and proposed values. Product and architecture contracts govern behavior. The application is the primary environment for visual refinement and browser validation.

[Skills strategy](ai-engineering/skills-strategy.md) owns project skill inventory and adoption. [Roadmap](project/roadmap.md) records the implementation sequence. [Phase 13](architecture/INDEX.md) records the API specification baseline. Phase 15 and Phase 15.1 are complete at foundation scope. Phase 15.2 records persistence closure. Phase 16 frontend foundations have a verified representative implementation pending visual acceptance.

## Backend development

[Local backend development](development/backend-local.md) describes the Phase 15 infrastructure, test isolation, bootstrap and API boundaries.

## Engineering verification

The [testing strategy](architecture/testing-strategy.md) owns test scope and execution expectations. The [command reference](development/commands.md) owns developer command behavior. The [documentation governance policy](project/documentation-governance.md) defines impact review and completion criteria.
