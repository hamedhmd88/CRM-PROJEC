# Design traceability and handoff

## Authority and mapping

The repository owns product scope, identifiers and business behavior. Figma will own editable visual assets after creation and approval. The [Page Inventory](../product/page-inventory.md) owns PAGE identities. The [feature presentation matrix](../ui-patterns/domain-traceability.md) owns feature traceability. The [Page Architecture](../page-architecture/INDEX.md), [Design System](../design-system/INDEX.md), [Component Architecture](../component-architecture/INDEX.md) and [Pattern System](../ui-patterns/INDEX.md) own their respective contracts.

Use existing MOD, F, PAGE, TPL, PAT, CMP, VIZ, WGT, token, decision and AC identifiers. Name frames with the relevant page and purpose. A collection study may use PAGE-003 / Contacts / List. A template study may use TPL-002 / Collection. A widget study may use WGT-005 / Geographic Intelligence. Link the owning identifiers in annotations. Nested layers use meaningful names without mandatory IDs.

After real assets exist, record the authorized file URL, page, node ID, repository identifiers, design revision, approval state and review date in the owning handoff record. No file URLs or node IDs exist in this preflight. Reconcile renamed or removed nodes during design audit. Repository links and Figma annotations should refer to the same approved revision.

## Proposed file organization

Begin with one file subject to the approved plan and sharing policy. Sections can group work inside pages. Use a project guide and research, foundations, components and patterns, templates, intelligence, domain compositions, responsive validation and handoff. Separate authentication, customer, sales, commercial, productivity, administration and global utilities through sections as needed. Split files only after assessing size, access and library availability. This is a proposed organization and has no created pages.

## Token and component mapping

The [token registry](../design-system/tokens-and-themes.md) owns canonical names and values. Map primitives to local variables where supported. Alias semantic roles such as text.primary and surface.default to their primitives. Map chart.axis-text and chart.series.1 to semantic chart roles. Preserve names and type relationships. Use text styles for typography and effect styles for material profiles where appropriate. Map motion.data.update to an annotation with duration and easing from the [motion system](../design-system/motion-system.md). Validate font availability and Persian shaping.

Use local styles and explicit light and dark frames when variable modes are unavailable. Record manual mappings and audit drift. System theme resolves to light or dark. A published cross-file library and variable modes require the plan strategy described in [capabilities](figma-capabilities-and-readiness.md).

Map the 99 review units to reusable components, variants and feature compositions according to [inventory](../component-architecture/inventory.md). Preserve native semantics in annotations. Use properties for supported states and content, nested instances for composition and auto layout for resizing. Avoid a separate component for every feature. PAT contracts describe interaction and recovery. TPL contracts describe page regions. VIZ and WGT describe scoped data presentation and layout. Reuse component instances in template and domain frames.

## Synthetic design data

Use explicitly fictional names, organizations, values, identifiers and dates. Keep the same synthetic cohort and currency within comparisons. Separate currencies, record unknown values and zero denominators, and label sample timestamps. Include empty, partial, denied, stale, loading and error cases. Use role and Data Scope annotations without real customer or employee data. Never copy production exports or secrets into Figma.

For WGT-003 label weighted pipeline estimates and their coverage. Include undated and unknown cases. For WGT-005 use fictional values attributed between known countries, with an accessible table. Illustrate unknown endpoints separately. No shipping or payment implication. The [metric specification](../page-architecture/data-visualization.md) owns calculation boundaries. Synthetic numbers do not approve a metric or target.

## Responsive and localization plan

Review English LTR and Persian RTL, light and dark, desktop, tablet and mobile. The 12 baseline combinations apply to representative compositions. Use shared instances for other pages. Review widths 320, 390, 600, 768, 820, 1024, 1280, 1440, 1920 and ultrawide as validation viewports. Existing CSS breakpoints remain authoritative.

Add focused frames for dense tables, long forms, Kanban, calendar, geography, commercial documents, long Persian strings, mixed direction text, permissions and complex dashboards. Check logical alignment, sidebar mirroring, directional icons, text expansion, Persian digits, Gregorian and Jalali dates, currency, BiDi, focus, reflow, touch targets and reduced motion. WCAG 2.2 AA remains the target. Design inspection cannot establish runtime conformance.

## Prototype and motion plan

| Scenario | Representation | Validation focus |
|---|---|---|
| Login | Figma prototype | Success and generic failure |
| Invitation activation | Annotated state transition | Eligibility and expired invitation |
| Password recovery | Figma prototype | Generic response and reset |
| Application navigation | Component interaction | Collapse and focus return |
| Global Search | Figma prototype | Query, results and empty |
| Command Palette | Component interaction | Keyboard open and dismiss |
| Create and Edit | Figma prototype | Dirty state and confirmed save |
| Form validation | Component interaction | Field errors and focus |
| Toast feedback | Component interaction | Required and optional routing |
| Dialog and Drawer | Component interaction | Focus trap and restoration |
| Table filtering | Figma prototype | Scoped results and stale response |
| Table selection | Annotated state transition | Page and all-matching scope |
| Bulk actions | Annotated state transition | Confirmation and partial result |
| Lead conversion | Annotated state transition | Pending and server-confirmed result |
| Pipeline transition | Figma prototype | Guard, cancel and conflict |
| Dashboard editing | Figma prototype | Draft, save and revision conflict |
| Chart drill-down | Figma prototype | Scope and table alternative |
| Geographic interaction | Annotated state transition | Country selection and unknown |
| Theme switching | Component interaction | Light, dark and system |
| Locale switching | Annotated state transition | RTL, mixed text and focus |
| Responsive navigation | Figma prototype | Modal navigation and focus return |

Use engineering motion annotations for timing, interruption and reduced motion when prototype behavior cannot represent the contract. Runtime authorization, persistence, network errors and actual accessibility require implementation tests. Sensitive transitions show pending and confirmed states with a server-confirmed outcome.

## Handoff acceptance

At QG-12-E reconcile PAGE and feature coverage, component reuse, token mappings, theme and locale variants, design deviations, prototype annotations and open risks. Link each approved frame to its repository owner. Record unverified behavior and future tests. Phase 13 owns API contracts. Phase 14 owns agent bootstrap. Phases 15–18 own implementation and service validation. Phases 19–20 own motion polish and audit.

## Proposed page and section grouping

The following groups are candidates within the initial file. Combine related sections where useful. Starter file limits and sharing policy govern the final organization.

| Group | Contents |
|---|---|
| Project Guide | Scope, review status, navigation and ownership |
| Visual Research | Permitted reference notes and independent exploration |
| Foundations and Variables | Token mappings, typography, themes, spacing and material |
| Component Library | Local components, properties and variants |
| Interaction Patterns | State and recovery examples |
| Page Templates | Shell, navigation and reusable compositions |
| Charts and Widgets | Metric encodings, alternatives and layout states |
| Authentication | Login, invitation and recovery |
| Dashboard and Intelligence | KPI, forecast and country attribution |
| Customer Management | Contact and Company workflows |
| Sales Management | Lead and Deal workflows |
| Commercial Management | Quote, Order and catalog workflows |
| Productivity | Task, calendar and activity |
| Administration | Users, roles, teams and audit |
| Settings and Global Utilities | Preferences, search and file exchange |
| Responsive and Localization | Representative theme and locale combinations |
| Prototypes and Developer Handoff | Approved transitions, annotations and links |

Use a neutral project name in file names. Name pages and sections by purpose. Name components by reusable role, variant properties by state and size, variables by canonical token path and styles by semantic purpose. Name prototypes by workflow and revision. Annotations reference the owning ID, data scope, state and acceptance criteria. Record node links after real assets exist.

## Design input readiness

Approved product boundaries and Phase 11 directions supply the design brief. Detailed metric specifications, page variants and sample values retain their documented status. The [Page Inventory](../product/page-inventory.md) identifies 36 candidates with supporting components, patterns and visual references. Use the existing mappings for 253 features across eight domains and 22 modules. Clarify unresolved policy with the Product Owner before depicting a definitive business outcome.

Before foundations, confirm target file access, plan strategy, font availability and the selected local or shared token representation. During design, resolve visual fit, density and responsive variants. Before implementation, validate service contracts, permissions, source history, licensed geographic data and performance.

## Phase 12.1 actual exploration evidence

The [private Drafts design file](https://www.figma.com/design/jDOTB1oPmDsmkWKxMXCGVn) contains two pages. Foundations & Library holds the write test and local components. Visual Research & Explorations holds the three studies below. Drafts was the tool's documented default destination. Sharing settings could not be independently inspected. No sharing was changed.

| Study and owner references | Created and inspected | Evidence and observations |
|---|---|---|
| EXP-01 Dashboard · PAGE-002, TPL-001, WGT-001–004, VIZ-001–003, PAT-022, PAT-026 | [Light](https://www.figma.com/design/jDOTB1oPmDsmkWKxMXCGVn?node-id=4-4) and [Dark](https://www.figma.com/design/jDOTB1oPmDsmkWKxMXCGVn?node-id=4-104) created, rendered and visually inspected. | Editable text, shapes and local instances. Clear KPI hierarchy and pipeline comparison. Header alignment and outline corrected. Ambient treatment is restrained. [Light](phase-12-1-exp-01-light.png) · [Dark](phase-12-1-exp-01-dark.png) |
| EXP-02 Contacts · PAGE-003, TPL-002, CMP-058, CMP-062, PAT-009, PAT-010 | [English](https://www.figma.com/design/jDOTB1oPmDsmkWKxMXCGVn?node-id=6-6) and [Persian](https://www.figma.com/design/jDOTB1oPmDsmkWKxMXCGVn?node-id=6-168) created, rendered and visually inspected. | Editable table, labels and local instances. Header and columns corrected for RTL, excess height and toast size reduced. Persian status pills remain wide. Bulk action controls and responsive layouts remain unvalidated. [English](phase-12-1-exp-02-en.png) · [Persian](phase-12-1-exp-02-fa.png) |
| EXP-03 Contact detail · PAGE-004, TPL-003, CMP-092, CMP-015, CMP-096, CMP-093, PAT-006, PAT-004, PAT-016 | [Light](https://www.figma.com/design/jDOTB1oPmDsmkWKxMXCGVn?node-id=8-18) created, rendered and visually inspected. [Dark](https://www.figma.com/design/jDOTB1oPmDsmkWKxMXCGVn?node-id=8-121) created, screenshot unavailable. | Editable identity, tabs and information/activity panels. Clear separation of details and activity, with spare vertical space. Further correction and dark review remain open. [Light](phase-12-1-exp-03-light.png) |
| EXP-04 Authentication · PAGE-001, TPL-010, PAT-018, PAT-019 | Planned only | No frame or screenshot. |
| EXP-05 Geographic Intelligence · PAGE-002, TPL-001, WGT-005, VIZ-007, VIZ-008 | Planned only | No frame or screenshot. |

All studies await Product Owner approval. Data is synthetic. The rendered examples do not establish runtime permissions, accessibility, responsive behavior or working interactions. No mobile frames or motion prototypes were completed. The existing file should be continued after tool access returns.

## Phase 12.1 visual quality evaluation

The matrix records observed evidence. No overall numerical score is assigned while critical studies and checks are missing.

| Criterion | Weight | Observed evidence |
|---|---:|---|
| Design System consistency | 15 | Local components and semantic fill verified in sample. Full coverage Not Evaluated. |
| Visual hierarchy and readability | 15 | Dashboard KPIs and contact headings readable in inspected frames. Detail has spare vertical space. |
| UI/UX pattern consistency | 10 | Shared controls and table presentation visible. Interaction behavior Not Evaluated. |
| Typography and spacing | 10 | Geist and Vazirmatn rendered in inspected examples. Persian status pills remain wide. |
| Material and color quality | 10 | Light and dark dashboard inspected. Dark detail Not Evaluated. |
| Accessibility design | 10 | Runtime focus and contrast checks Not Evaluated. |
| Localization and RTL | 10 | Persian contacts inspected after alignment corrections. Wider coverage Not Evaluated. |
| Responsive potential | 5 | Not Evaluated. No mobile frames created. |
| Data and business integrity | 10 | Synthetic dashboard data and approved metric semantics reviewed. Geographic example Not Evaluated. |
| Implementation feasibility | 5 | Editable local components and Auto Layout demonstrated. Runtime behavior Not Evaluated. |

Recommend the restrained enterprise direction provisionally. Complete the missing studies, responsive examples and visual review before requesting final visual approval. No interactive motion prototype was built.
