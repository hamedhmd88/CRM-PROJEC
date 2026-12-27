# Design execution and governance

## Scope

Phase 12.0 establishes readiness and planning. Phase 11 directions are approved. No Figma files, variables, components, frames or prototypes have been created. Phase 12.1 and later require separate execution authorization and the relevant access checks.

## Execution ownership

| Workflow | Assessment |
|---|---|
| A · ChatGPT creates and reviews, Codex maintains documentation | Viable only where the ChatGPT environment has an authorized integration and receives a sanitized brief. Cross-environment file access is unverified. |
| B · Codex creates through the integration, ChatGPT reviews | The Codex connection authenticated. Write capability and target file access are unverified. Review requires explicitly supplied design evidence. |
| C · Hybrid automation and manual design | Recommended. Codex maintains contracts and uses authorized tools after validation. A designer handles unsupported operations. Product Owner approves visual checkpoints. |

The Product Owner owns visual decisions and sharing authorization. The designer owns composition quality and manual inspection. Codex owns repository traceability and later approved implementation. ChatGPT can review supplied frames and annotations where accessible. Figma stores editable design assets. The integration performs only authorized operations. No environment automatically inherits another environment's files or permissions.

Transfer a sanitized brief with approved identifiers, selected contracts, synthetic examples, acceptance criteria and applicable design constraints. Provide approved Figma links and node references back to the repository after creation. Review privacy and sharing before transfer. Use manual entry when the integration cannot perform an authorized operation.

## Staged roadmap

| Stage | Deliverable | Stop condition |
|---|---|---|
| 12.0 | Documentation, access assessment and design plan | Stop after this preflight |
| 12.1 | Visual exploration and art direction | QG-12-B requires Product Owner visual approval |
| 12.2 | Foundations, variable strategy, typography, spacing and materials | Resolve plan and font constraints before foundation creation |
| 12.3 | Editable core components, variants and layout quality | QG-12-C validates foundations and component reuse |
| 12.4 | Shell, navigation, interaction patterns, templates and states | Review composition and permission scenarios |
| 12.5 | KPI, charts, widgets and geographic intelligence | QG-12-D validates templates and intelligence |
| 12.6 | Domain-based product designs across eight domains | Cover 22 modules and 253 features through shared surfaces |
| 12.7 | Responsive, theme and localization review | Resolve representative overflow and direction defects |
| 12.8 | Supported prototypes and motion annotations | Review high-risk transitions and reduced motion |
| 12.9 | Design audit and developer handoff | QG-12-E validates coverage and traceability |

## Visual checkpoints

| Gate | Owner and evidence | Approval |
|---|---|---|
| QG-12-A | Technical Lead reviews readiness, capability evidence, scope and blockers | Documentation passed with scoped access deferrals |
| QG-12-B | Product Owner reviews representative visual explorations and reference deviations | Pending |
| QG-12-C | Designer and Technical Lead inspect variables or approved fallback, editable components, modes and variants | Pending |
| QG-12-D | Product Owner and Technical Lead review shell, templates, dashboard, charts and geography | Pending |
| QG-12-E | Product Owner and Technical Lead review coverage, accessibility design, locale, motion and handoff | Pending |

Record evidence, deviations and corrections at each gate. Stop dependent work on failed approval. Design review cannot establish runtime authorization or accessibility conformance.

## Phase 12.1 visual exploration brief

Explore the approved Hybrid Art Direction of Precision Minimal, Midnight Glass and Ambient Intelligence. Preserve the neutral foundation, blue accent, semantic colors, Geist and Vazirmatn, light and dark themes, English LTR and Persian RTL. Apply Operational Material, selective Premium Glass and bounded Expressive Glass. Use subtle grain, purposeful motion, Lucide iconography and ECharts First. Supply remains a priority reference under its terms.

Use a compact set of representative studies to test distinct decisions.

- Dashboard and chart card for hierarchy, density, material and metric labels.
- CRUD collection and feedback for operational clarity, selection and recovery.
- Record detail and shared controls for identity, focus and contextual actions.
- Authentication for typography, direction and restrained surface treatment.
- Geographic intelligence for attributed country flows and accessible alternatives.

Compare visual quality, brand-neutral consistency, hierarchy, typography, material, color, contrast, density, responsive and RTL potential, motion, feasibility, accessibility and Design System compatibility. Use synthetic data. Record source references and independent CRM deviations. Present the studies for Product Owner selection. No brand name or logo is finalized.

## Proposed decisions

All entries remain Proposed and require Product Owner approval.

### FDR-001 — Execution ownership

Context and evidence · The integration authenticated without file-write evidence. Cross-environment access is unverified. Recommend workflow C. Alternatives are A and B. Hybrid work supports manual recovery with additional coordination. Risk is inconsistent handoff. Dependencies include an authorized destination, privacy review and capability validation. Affects Phases 12.1–12.9.

### FDR-002 — File organization

Context and evidence · Starter currently limits file organization and shared libraries. Recommend one editable design file with organized sections and pages for the initial scope, subject to permission and capacity. Alternatives are separate foundation and product files or a broader published library on an eligible plan. One file reduces cross-file dependencies and can become large. Splitting increases synchronization work. Dependencies include plan limits, file ownership and sharing policy. Affects Phases 12.1–12.9.

### FDR-003 — Foundation representation

Context and evidence · Figma documents variables and modes with plan restrictions. Recommend semantic token mapping with local styles and components and explicit theme frames where modes are unavailable. Alternatives include an eligible multi-mode library or postponing foundations until plan access is resolved. Explicit frames require manual consistency checks. Risk is token drift. Dependencies include the approved Design System, font availability and plan validation. Affects Phases 12.2–12.9.

## Gate B results

| Category | Result | Evidence |
|---|---|---|
| B1 Repository and documentation | Passed | Links, identifiers, ownership and scoped changes checked |
| B2 Figma capabilities | Passed with scoped deferrals | Identity confirmed, target file and write validation outstanding |
| B3 Design System | Passed with scoped deferrals | Mapping planned, font and mode rendering unverified |
| B4 Product readiness | Passed | Existing catalogs and page mapping referenced |
| B5 Supply | Passed with scoped deferrals | Public text reviewed, rendered and interactive checks outstanding |
| B6 Metric integrity | Passed with scoped deferrals | Weighted estimate and attribution limitations recorded |
| B7 Inclusive design | Passed with scoped deferrals | Locale and viewport plan recorded, rendered checks pending |
| B8 Roadmap | Passed | Ten stages, five gates and stop conditions documented |
| B9 Visual exploration | Passed | Representative brief and approval criteria defined |
| B10 Preservation | Passed | Documentation-only scope and baseline preservation checked |

## Validation boundaries

Structural and documentation checks were executed. Tool discovery and read-only identity assessment succeeded. Public documentation inspection was performed. Static visual inspection, interactive inspection, source-code inspection of Supply, Figma write validation, runtime validation and independent review were not executed. Application runtime checks are outside this documentation task. Accessibility requirements were reviewed at specification level. Actual design and runtime conformance remain unverified.

The scoped access blocker prevents Figma execution until a destination, permission and plan strategy are established. The Product Owner must approve new FDR proposals. Font rendering and visual fit can be resolved during design. Source data quality, authorization, map licensing and performance block dependent implementation validation. No Phase 12.1 work has started.

## Preflight evidence and limitations

Repository preflight found main at the expected Phase 11 commit with a clean working tree. The local upstream comparison was ahead 0 and behind 0. The expected ahead 16 was not reproduced because the local tracking reference already pointed at the same commit. Its local reflog records an earlier update by push. No synchronization was performed during this task. The documentation directory contained 109 Markdown files at preflight.

The capability assessment used a read-only identity call. The actual destination, file-level read and write permissions, node operations, font availability and plan-specific execution remain unverified. The [capability matrix](figma-capabilities-and-readiness.md) distinguishes tool discovery from successful operations. The [research evidence](../page-architecture/research-and-supply.md) identifies public textual observations and outstanding rendered checks.

## Validation categories

| Category | Result | Boundary |
|---|---|---|
| Documentation | Passed | Ownership and status references reviewed |
| Structural | Passed | Identifiers, links, anchors and changed scope checked |
| Tool discovery | Passed | Figma interfaces found |
| Read-only capability assessment | Passed with scoped deferrals | Identity confirmed, target file unknown |
| Static visual inspection | Not Executed | Public text reviewed, rendered previews unverified |
| Interactive inspection | Not Executed | No preview interaction or prototype inspected |
| Source-code inspection | Not Executed | Restricted Supply source was not accessed |
| Figma write validation | Not Executed | File and asset operations are outside Phase 12.0 |
| Runtime validation | Not Applicable | Documentation-only preflight |
| Accessibility testing | Not Executed | Design requirements reviewed, runtime conformance unverified |
| Independent review | Not Executed | Technical Lead and Product Owner review remain pending |

Gate B passed with scoped deferrals for access, visual evidence and subsequent validation. The documentation gate does not authorize design execution. Resolve access before Phase 12.1 execution, plan and font constraints before Phase 12.2, and visual direction before scaling product design. Data, security, accessibility and performance remain implementation validation responsibilities.
