# Governance and validation

## Ownership and change lifecycle

The Design System index identifies canonical owners. Change a primitive in its owning document and review all semantic consumers in both themes and languages. Change semantic roles before component aliases. Record rationale, affected modules, evidence and migration impact. Deprecate names with an owner and replacement before removal. Product Owner approval is required for consequential visual or policy changes. Technical Lead reviews feasibility, compatibility and implementation impact. Exceptions require a scope, rationale, owner, expiry and validation evidence. Preserve approved product and security decisions.

Token metadata includes identifier, category, type, value or alias, unit where applicable, responsibility, theme and locale behavior, accessibility constraints, status, evidence and deprecation. Phase 08 values are specification baselines. Approved VDEC and DSD directions remain authoritative. Color metadata and theme aliases live in tokens and themes. Typography and spacing values live in typography and layout. Material and layer values live in materials. Motion values live in motion. Do not copy independent registries.

## Figma and agent handoff

Map canonical names to Figma variable collections for primitives and semantic roles. Use Light and Dark modes for semantic color. System is application resolution of those modes. Typography styles reference the documented scale with locale-specific fonts. Record any Figma capability or plan limitation. Component variants and published library structure require later review. Phase 12 must compare rendered screens in both themes and languages, including dense tables, forms, dashboard, map and feedback. No Figma file was created.

Agents load the index and relevant owner progressively. Use canonical names and existing roles. Do not invent values, bypass accessibility or change approved directions. Escalate missing semantics or conflicts to the owner. Collect evidence for changes and distinguish specification review from execution. Phase 14 must evaluate skill boundaries after downstream specifications mature. No operational skills are authorized.

## Approved Design System directions

The Product Owner approved DSD-001–007 in the Phase 09 request at architectural and design direction level. Detailed implementation, exact dependencies, runtime verification and accessibility certification remain outside approval. Existing VDEC decisions remain approved.

| ID and title | Recommendation and alternatives | Evidence and rationale | Trade-offs, risks, phases |
|---|---|---|---|
| DSD-001 — Canonical Token Ownership and three-layer Token Architecture | Three layers, documented canonical values, CSS properties and selective Tailwind mapping. Alternative generated interchange. | VREF-031, 036, 039–042. Clear ownership supports review. | Manual synchronization needs checks. Generator adds tooling. Phases 09, 12, 16. |
| DSD-002 — Neutral Foundation, Blue Accent, Light/Dark/System themes | Cool neutrals, blue actions, role-specific status colors and System resolution. Alternative warmer neutrals or dark-first default. | VREF-019, 032, 042. Contrast pairs support readable hierarchy. | Theme parity and first-paint validation remain open. Phases 09, 12, 16, 20. |
| DSD-003 — Geist, Vazirmatn, local fonts, contextual information density | Geist and Vazirmatn, rem scale, compact data and standard forms. Inter alternative. | VREF-013–015, 050. Local assets support controlled delivery. | Font metrics, licenses and Persian rendering require validation. Phases 09, 12, 16. |
| DSD-004 — Logical Layout, Responsive Architecture, and three material levels | Logical responsive grid, selective frost and bounded grain with solid fallback. Alternative solid-only surfaces. | VREF-033, 039, 043. Layering can distinguish navigation and insight. | Blur cost and contrast depend on context. Phases 09, 11, 12, 16, 19. |
| DSD-005 — Purposeful Motion, CSS/Motion, Lucide, and Supply visual references | CSS first, Motion for justified layout, ECharts for charts, Lucide icons, reduced motion and Supply as a priority reference subject to licensing. Alternative static states or more expressive motion. | VREF-047, 048, 051, 052. Purposeful motion supports orientation. | Engine complexity and motion sensitivity need review. Phases 09, 10, 16, 19. |
| DSD-006 — Unified Feedback System, ECharts First, and Supply visual references | Shared status roles, ECharts First, labeled charts, geographic table alternatives and Supply visual references. Alternative more visual map-first presentation. | VREF-035, 034, 049. Preserve interpretation and recovery. | Map assets, accessibility and performance remain conditional. Phases 10, 11, 16, 20. |
| DSD-007 — WCAG 2.2 AA target, RTL/LTR, Localization, and Reduced Motion | WCAG 2.2 AA target, visible focus, logical RTL and LTR, responsive validation and keyboard alternatives. Alternative stronger project targets where feasible. | VREF-032, 044–046. Shared rules support consistent use. | Actual conformance requires rendered evidence. Phases 09–12, 16, 20. |

## Technical feasibility and scoped validation

CSS custom properties, logical layout and semantic roles have documented conceptual support. Theme hydration, portal inheritance, font shaping, browser support for glass, chart accessibility and animation cost require implementation evidence. No packages, fonts, prototypes or compatibility spikes were run.

| Missing evidence | Scope and impact | Reason | Owner and validation |
|---|---|---|---|
| Rendered material and typography comparisons | Visual fidelity, contrast and dense reading remain uncertain | No Figma or application implementation authorized | Design lead, Phase 12 rendered comparisons |
| First paint and local fonts | Theme flash, shaping and layout shift | Runtime work deferred | Frontend lead, Phase 16 browser tests |
| Glass and motion performance | Mobile scrolling and compositing | No benchmark executed | Frontend lead, Phases 16 and 19 profiling |
| Chart and map access | Data interpretation and keyboard alternatives | No chart integration executed | Analytics lead, Phases 11 and 16 review and tests |
| Accessibility and responsive behavior | Focus, reflow and assistive technology | No implemented UI in scope | Accessibility lead, Phases 09–12 specifications and Phase 20 testing |

RISK-015 and RISK-016 remain open. RISK-003 retains network font exposure until local delivery is validated. Existing risks and policy deferrals remain in the [risk register](../project/risk-register.md).

## Quality gates

Self-review of the documentation is separate from independent Technical Lead review. Gate outcomes require the validation results below and the documented scoped deferrals.

| Gate | Review scope |
|---|---|
| B1 | Official sources, visual evidence, architecture and token ownership |
| B2 | Token names, references, theme mapping and contrast calculations |
| B3 | Typography, spacing, layout, materials and fallbacks |
| B4 | Motion, feedback, chart and geographic foundations |
| B5 | Localization, accessibility and responsive standards |
| B6 | Governance, domain coverage and downstream handoff |
| B7 | Repository integrity, protected deferrals and authorized Git scope |

## Phase 09 handoff

Phase 09 owns component classification, composition, size and variant contracts, state matrices and TypeScript interfaces. Use Radix where interaction primitives fit, selectively adapt shadcn/ui, and build custom CRM components where justified. Reference semantic tokens and representative aliases. Review focus, keyboard, themes, RTL, motion and feedback for each component. DSD-001–007 directions are approved. Consequential implementation changes require Product Owner review. Phase 10 owns interaction patterns, Phase 11 page templates and detailed charts, Phase 12 rendered designs, Phase 14 agent bootstrap and Phase 16 frontend foundations. None is started here.

## Phase 08 section coverage

| Section | Authoritative owner |
|---|---|
| 08.1 Architecture | [Foundations](foundations.md) |
| 08.2 Token architecture | [Tokens](tokens-and-themes.md) and category owners |
| 08.3 Color | [Tokens](tokens-and-themes.md) |
| 08.4 Themes | [Tokens](tokens-and-themes.md) |
| 08.5 Typography | [Typography](typography-layout-and-density.md) |
| 08.6 Spacing and sizing | [Typography and layout](typography-layout-and-density.md) |
| 08.7 Layout and breakpoints | [Typography and layout](typography-layout-and-density.md) |
| 08.8 Geometry and elevation | [Materials](materials-and-iconography.md) |
| 08.9 Material and grain | [Materials](materials-and-iconography.md) |
| 08.10 Icons | [Materials and icons](materials-and-iconography.md) |
| 08.11 Motion | [Motion](motion-system.md) |
| 08.12 Feedback | [Interface](interface-and-visualization-foundations.md) |
| 08.13 Visualization | [Interface](interface-and-visualization-foundations.md) |
| 08.14 Localization | [Inclusive design](accessibility-localization-and-responsive.md) |
| 08.15 Accessibility and responsive | [Inclusive design](accessibility-localization-and-responsive.md) |
| 08.16 Governance | This document |
| 08.17 Consolidation and quality | This document and index |

## Research coverage

The [reference catalog](../visual-direction/reference-catalog.md) contains the supplemental evidence and inspection limitations. Material and chart documentation was viewed, while actual CRM glass, grain, Persian text, theme parity, dense tables, forms and toast rendering remain unverified. Phase 12 must compare rendered examples across themes and languages. Phase 08 did not download fonts or create design files.

## Phase 08 self-review

| Gate | Result | Evidence |
|---|---|---|
| B1 Research and architecture | Passed with scoped deferrals | Official source versions and inspection status recorded. Rendered CRM material and typography comparisons remain for Phase 12. Architecture and ownership documented. |
| B2 Tokens, colors and themes | Passed | Documentation registry parsed for duplicate identifiers, missing references and cycles. Both theme mappings and contrast calculations reviewed. Browser theme initialization remains untested. |
| B3 Typography, layout and materials | Passed with scoped deferrals | Type, spacing, size, layout, layers and material profiles specified. Actual font shaping and compositing require Phases 12 and 16 evidence. |
| B4 Motion, feedback and visualization | Passed with scoped deferrals | Motion roles, reduced motion, feedback and chart alternatives specified. Runtime behavior and cost require Phases 16–20 validation. |
| B5 Localization and accessibility | Passed with scoped deferrals | WCAG targets, focus and responsive matrix documented. Rendered keyboard and assistive technology tests remain for Phase 20. |
| B6 Governance and handoff | Passed | Owners, decision status, Figma mapping and downstream boundaries documented. Independent approval remains pending. |
| B7 Project integrity | Passed | Documentation-only changes, protected feature and risk counts, open questions and unexecuted spikes reviewed. Local links, anchors and whitespace checked. |

These are separate self-review passes. Independent human review has not occurred. The final gate passes with scoped deferrals at specification level. No executable compatibility, accessibility or performance checks were run.

## Registry review method

The current documentation contains 290 unique named tokens. Counting each registry row once gives 150 primitives, 131 semantic roles and 9 representative component aliases. The semantic count includes 97 color roles, 19 typography roles, 10 motion roles and 5 material roles. The primitive count includes 49 color values, 30 font values and 19 motion values. Theme aliases are counted once per role, with two resolved color values. Profiles and validation widths are not tokens.

A documentation parser checked duplicate names, missing aliases and circular references. The contrast review includes 50 representative opaque surface and chart pairs, six compositing scenarios and four initial vibrant-color examples with corrections. A further chart correction changes the light orange series. These are mathematical checks on specified values. They do not measure rendered compliance.


## Phase 08 approval boundary

DSD-001–007 are approved directions. Supply is a permanent priority research reference through [VREF-057–058](../visual-direction/reference-catalog.md). Selective licensed free components are candidates subject to source, security, accessibility and redistribution review. No dependency or component source is approved for import. Phase 09 evaluates candidates and component boundaries. Phases 10–12, 14, 16, 18–20 retain their scoped research and validation responsibilities.

## Phase 08 finalization gate

Gate A passed with scoped deferrals. Seven DSD directions, three material levels and the permanent Supply reference are recorded. Documentation links and scope were checked. Source adoption, visual rendering, runtime compatibility and accessibility certification remain unverified. The six open questions, sixteen risks and twenty unexecuted spikes remain tracked.

## Component handoff

The [component contracts](../component-architecture/contracts.md) consume canonical Design System tokens. New component aliases require review and a distinct need. The [Supply audit](../component-architecture/supply-audit.md) preserves licensing and evidence limits.

## Pattern handoff

The [UI/UX Pattern System](../ui-patterns/INDEX.md) consumes canonical tokens, motion and material rules. Pattern exceptions require review with the Design System owner.

## Page validation handoff

The [responsive and Figma contract](../page-architecture/responsive-and-figma.md) applies existing semantic roles, material levels and motion rules to page compositions. Rendered contrast, localization and reflow remain unverified.

## Phase 12.0 design handoff

The [Figma readiness index](../figma-design/INDEX.md) maps canonical tokens and component contracts to planned design assets. Validate mode, font and plan constraints before foundations. Visual approval checkpoints retain WCAG 2.2 AA as a design target. Runtime conformance requires later testing.


## Implementation-led delivery

The Product Owner accepts the native R4.2.1 foundations as a partial starting point. VR-03 remains the sole visual identity reference. Approved product, security and architecture contracts govern behavior. Specifications and the approved token registry govern implementation values within their ownership. Figma is supporting evidence and selective design work can continue when useful.

During frontend foundations, implement reusable CSS tokens, theme mappings, typography, primitives and shared composition. Review actual browser renders against VR-03 with the Product Owner. Keep proposed values separate until the token change is approved. Use browser interaction tests alongside visual comparison.

Cover English LTR and Persian RTL in Light and Dark. Select widths by risk from 320, 390, 600, 768, 820, 1024, 1280, 1440, 1920 and ultrawide. Check focus, keyboard, contrast over composited surfaces, text expansion, overflow, loading, errors, empty states and reduced motion. Record actual browser evidence and outstanding defects. Complete Figma coverage is not a prerequisite for implementation.


## Shared implementation rules

The authenticated shell composes permission-aware sidebar and nested navigation, header, global search, command palette, quick creation, notifications, profile, theme and language controls. Mirror logical placement for Persian. Support Light, Dark and System. Server authorization remains mandatory for every action.

Authentication uses an independent layout with ambient lighting, a restrained glass card and accessible forms. Keep protected navigation and user data outside it. Login, invitation, recovery, reset, session and logout behavior follows approved security contracts.

Reuse semantic HTML, selective Radix and shadcn/ui primitives and custom CRM composition. Preserve feature-based ownership. Cover relevant sizes, variants, loading, errors, focus, keyboard, themes and directions. Avoid adopting library defaults that conflict with VR-03.

The table contract owns server pagination, sorting, search, filters, selection, bulk and row actions, columns and state recovery where applicable. Evaluate TanStack Table under the approved technology decision. Use contextual filter triggers, popovers, searchable selections, date ranges, active chips and reset or apply controls. Use advanced panels when warranted by the workflow.

Centralize feedback through the approved contracts. Use inline validation, alerts, banners, confirmation dialogs, notifications and loading states according to urgency and persistence. Toasts support transient outcomes and use the shared semantic materials and motion. Evaluate Sonner during implementation. Preserve partial success and uncertain outcomes.

Supply remains secondary interaction research subject to licensing. ECharts is the first visualization candidate under the architecture. Provide accessible data alternatives and meaningful labels. Motion follows the approved timing and reduced-motion policy. Measure glass rendering cost and provide a readable fallback.
