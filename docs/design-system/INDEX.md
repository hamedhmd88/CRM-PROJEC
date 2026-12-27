# CRM Design System

Phase 08 specification baseline for Technical Lead and Product Owner review. VDEC-001–007 and DSD-001–007 directions are approved. Detailed implementation remains conditional. No application, Figma or token artifacts have been implemented.

## Ownership and reading order

- [Foundations](foundations.md) owns architecture, principles, domain coverage and boundaries.
- [Tokens and themes](tokens-and-themes.md) owns color primitives, semantic aliases, theme mappings and contrast evidence.
- [Typography and layout](typography-layout-and-density.md) owns type, spacing, sizing, density and responsive foundations.
- [Materials and icons](materials-and-iconography.md) owns geometry, layers, material profiles and icon rules.
- [Motion](motion-system.md) owns motion primitives, semantic roles, patterns and reduced motion.
- [Interface foundations](interface-and-visualization-foundations.md) owns feedback, toast and visualization foundations.
- [Accessibility and localization](accessibility-localization-and-responsive.md) owns measurable inclusive design and validation expectations.
- [Governance and validation](governance-and-validation.md) owns decision review, research evidence, quality gates and downstream handoff.

Each document owns its values and references other owners by name. These specifications extend the [approved visual direction](../visual-direction/INDEX.md) and [architecture](../architecture/INDEX.md). Update the authoritative owner when a decision changes. Product behavior stays in product requirements.

## Scope

All 22 modules and eight domains use the same foundations. Phase 09 owns component contracts, Phase 10 interaction patterns, Phase 11 page templates and detailed visualization, and Phase 12 rendered Figma design. Phase 14 owns agent bootstrap and Phase 16 frontend foundations. None of those phases is started here.

## Document boundaries

The approved visual direction records intent. It cannot own implementation-ready scales and mappings. The following specification owners separate change frequencies and review responsibilities.

- Foundations is needed for dependency and architecture boundaries used by Technical Leads and component designers. Update when ownership changes.
- Tokens and themes is needed for canonical color aliases and contrast evidence used by frontend and accessibility reviewers. Update when roles or theme values change.
- Typography and layout is needed for coordinated scales and responsive thresholds used by designers and frontend developers. Update when density, fonts or layout change.
- Materials and icons is needed for layer and rendering constraints used by design and frontend teams. Update when material profiles or icon rules change.
- Motion is needed for timing and interruption rules used by interaction designers. Update when motion roles or accessibility boundaries change.
- Interface foundations is needed for feedback and data interpretation used by product and analytics teams. Update when shared presentation roles change.
- Accessibility and localization is needed for measurable inclusive design checks used by reviewers and localization teams. Update when requirements or validation targets change.
- Governance is needed for approval, evidence and handoff used by Product Owners and Technical Leads. Update when decisions or gate evidence change.
