# CRM documentation

This directory records the approved product scope and the engineering plan. It is the entry point for incremental documentation. Phase 01.3 prepares the foundation for Product Owner review.

## Reading order and ownership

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

## Maintenance

Update the authoritative document when a decision changes and link to it elsewhere. Record unresolved details explicitly. Review product changes with the Product Owner before changing approved scope. Update the current-state snapshot after verified milestones. Future business rules, architecture decisions, API contracts, UI patterns and tests will be added in their designated phases.

## Conventions

PD-XXX identifies decisions, MOD-XX modules, F-XX-XX features, PAGE-XXX pages, STD-XXX standards, RISK-XXX risks and REL-X.X releases. Reserve ADR-XXX, BR-XXX, API-XXX, PAT-XXX and TC-XXX for future records. Preserve identifiers and never reuse retired identifiers for unrelated work. Future specifications and tests should reference feature IDs.

Approved Planning Scope describes scope approval. Not Started describes implementation. To Be Specified describes unresolved business rules. Proposed allocations and pages remain subject to review. Completed describes verified phase completion, In Progress describes current work, and Planned describes future work.
