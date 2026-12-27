# Research and Supply evidence

## Supply supplementary research

Research date 2026-12-27. The [existing 30-record audit](../component-architecture/supply-audit.md) retains the source and licensing gates. The public descriptions below were revisited through the official catalog. A local static browser capture attempt produced no image. Static visual inspection, interactive inspection and runtime validation remain unexecuted. The observations are text-based descriptions, with proposed CRM interpretations.

Across references, evaluate hierarchy through title, value and action priority. Use existing type and spacing roles, semantic colors and bounded materials. Avoid copying visual assets or distinctive designs. Responsive behavior, RTL, keyboard access, contrast, motion cost and reduced motion need rendered validation. Use solid data surfaces and selective glass only. No account, restricted source or scripts were used.

| Reference | CRM mapping | Proposed composition and density | Interaction and validation |
|---|---|---|---|
| [Revenue Pulse](https://supply.madebyoversight.com/components/analytics-revenue-pulse) | VIZ-001, WGT-002, TPL-001 | Prioritize period and value before plot | Period switch and scrub need keyboard equivalent |
| [Usage Meters](https://supply.madebyoversight.com/components/charts-usage-meters) | CMP-029, PAT-026 | Show measured value and threshold on a clear scale | Use only for an approved measurable limit |
| [Editor Sliders](https://supply.madebyoversight.com/components/controls-editor-sliders) | CMP-016, PAT-027 | General slider principles only | Provide keyboard and numeric alternatives |
| [Notification Stack](https://supply.madebyoversight.com/components/notifications-notification-stack) | TPL-002, PAT-001, CMP-052 | Separate durable notices from transient feedback | Preserve focus and unread state |
| [Leaderboard 3D](https://supply.madebyoversight.com/components/social-leaderboard-3d) | VIZ-006, WGT-006 | Defer podium treatment in favor of labeled comparison | No 3D requirement or performance evidence |
| [Status Toaster](https://supply.madebyoversight.com/components/notifications-status-toaster) | PAT-001, CMP-052 | Keep message, status and action clearly separated | Deduplicate and preserve critical guidance |
| [Liquid Gauge](https://supply.madebyoversight.com/components/charts-liquid-gauge) | CMP-029, PAT-025 | Keep any expressive fill subordinate to a readable number | Static fallback and reduced motion required |
| [Profile Card](https://supply.madebyoversight.com/components/social-profile-card) | TPL-003, CMP-092 | Use identity and authorized summary before actions | Remove social follow behavior |
| [Goal Rings](https://supply.madebyoversight.com/components/analytics-goal-rings) | TPL-001, CMP-028, PAT-026 | Bound concentric indicators to a small labeled set | Target definition required before use |
| [Format Save](https://supply.madebyoversight.com/components/controls-format-save) | PAT-024, CMP-091 | Group supported export formats and status | Verify allowlists and actual job state |
| [Upload Queue](https://supply.madebyoversight.com/components/notifications-upload-queue) | PAT-023, CMP-088 | Group file name, actual progress and retry per item | No simulated transfer progress |
| [Points Rail](https://supply.madebyoversight.com/components/social-points-rail) | PAT-026, CMP-028 | General progress principles only | Exclude rewards and gamification |
| [Pill Toggles](https://supply.madebyoversight.com/components/controls-pill-toggles) | TPL-011, CMP-013 | Use labeled compact controls with clear selected state | Native semantics and directional focus |
| [Activity Timeline](https://supply.madebyoversight.com/components/social-activity-timeline) | TPL-007, CMP-096 | Group chronological entries with expandable detail | Preserve time and actor in both directions |

The source descriptions identify area plots, rings, ruler tracks, layered notices, progress and compact controls. Their precise typography, spacing, colors, material and motion timing could not be visually verified. Phase 12 must review rendered CRM alternatives in both themes and directions. Source adoption remains conditional on license, provenance, security and implementation authorization.
## Supplemental technical evidence

Public documentation was reviewed for the following decisions. Text inspection supports specification direction. Rendered comparisons, licensed asset reuse, live integration and performance measurements remain unverified. Review source terms and current versions before adoption.

| Source | Relevance | Evidence limit |
|---|---|---|
| [Linear board layout](https://linear.app/docs/board-layout) | Board grouping and navigation | Text documentation only |
| [Linear display options](https://linear.app/docs/display-options) | Display controls and scoped views | Product behavior can change |
| [Vercel design](https://vercel.com/design) | Design language and hierarchy | General direction only |
| [ECharts sizing](https://echarts.apache.org/handbook/en/concepts/chart-size/) | Container resize and lifecycle | Runtime behavior untested |
| [ECharts accessibility](https://echarts.apache.org/handbook/en/best-practices/aria/) | Descriptions and decals | Manual assistive technology validation remains |
| [TanStack selection](https://tanstack.com/table/v8/docs/guide/row-selection) | Selection state and stable IDs | Server-wide selection needs a service contract |
| [TanStack pagination](https://tanstack.com/table/v8/docs/guide/pagination) | Controlled pagination | No project integration tested |
| [TanStack Virtual](https://tanstack.com/virtual/latest/docs/introduction) | Windowed rendering | Adopt only after measurement |
| [React Grid Layout](https://github.com/react-grid-layout/react-grid-layout) | Responsive grid and layout state | Keyboard and persistence need validation |
| [FullCalendar](https://fullcalendar.io/docs) | Calendar views and navigation | Review feature licensing before adoption |
| [MapLibre](https://maplibre.org/maplibre-gl-js/docs/) | Conditional geographic rendering | Dataset licensing remains separate |
| [WCAG quick reference](https://www.w3.org/WAI/WCAG22/quickref/) | Reflow, contrast and keyboard criteria | Conformance requires testing |
| [ARIA practices](https://www.w3.org/WAI/ARIA/apg/) | Interaction semantics and focus | Examples need adaptation |
| [Complex images](https://www.w3.org/WAI/tutorials/images/complex/) | Equivalent chart descriptions | Use scoped tables and summaries |

## Evidence method

Research date for the supplemental technical and Supply records is 2026-12-27. Evidence type is public documentation inspection. The source links identify the inspected pages. Recommendations follow the relevance column and remain proposed until the associated design or implementation gate. Phase 12 validates rendered composition and interaction. Phases 16–18 validate integration, accessibility and performance when authorized. Public documentation inspection provides no source code compatibility evidence. No protected assets or component source were adopted.

## Phase 12.0 supplementary evidence

Research date 2026-12-27. The public catalog, terms and individual descriptions were inspected as documentation. The listed observations describe public text. Static visual inspection and interactive inspection were not completed. No source, scripts, restricted assets or account access were used. Preserve all 30 audit classifications and adoption gates.

| Reference | CRM context | Public description | Proposed adaptation and future check |
|---|---|---|---|
| [Revenue Pulse](https://supply.madebyoversight.com/components/analytics-revenue-pulse) | VIZ-001, WGT-002 | Period selector and day-level area reading | Use a metric title and period before trend. Keyboard access to values. |
| [Conversion Funnel](https://supply.madebyoversight.com/components/analytics-conversion-funnel) | VIZ-004 | Ordered stages with drop-off and conversion | Use only with a defined ordered cohort. Provide stage counts and denominator. |
| [Goal Rings](https://supply.madebyoversight.com/components/analytics-goal-rings) | WGT-001 | Small set of concentric goal indicators | Require a target source. Label values and use a bar alternative. |
| [Cohort Retention](https://supply.madebyoversight.com/components/analytics-cohort-retention) | VIZ-012 | Triangular cohort cells and count or percent switch | Deferred. Cohort retention needs a separate approved definition. |
| [Usage Meters](https://supply.madebyoversight.com/components/charts-usage-meters) | CMP-029, PAT-026 | Measured values on a limit scale | Use only for known limits. Include units and readable remaining value. |
| [Petal Chart](https://supply.madebyoversight.com/components/charts-petal-chart) | WGT-001 | Radial category comparison | Deferred. Prefer labeled bars for accurate comparison. |
| [Liquid Gauge](https://supply.madebyoversight.com/components/charts-liquid-gauge) | PAT-025 | Layered fill with a bounded measure | Conditional expressive treatment with static fallback and explicit target. |
| [Status Toaster](https://supply.madebyoversight.com/components/notifications-status-toaster) | PAT-001 | Status notices with dismiss timing | Use scenario routing and durable recovery for critical results. |
| [Notification Stack](https://supply.madebyoversight.com/components/notifications-notification-stack) | CMP-052 | Compact unread stack and expanded list | Preserve recipient scope, focus and durable notification access. |
| [Upload Queue](https://supply.madebyoversight.com/components/notifications-upload-queue) | PAT-023 | Per-file progress and recovery | Show measured transfer state and accessible cancel or retry. |
| [Profile Card](https://supply.madebyoversight.com/components/social-profile-card) | TPL-003 | Identity and contextual actions | Use scoped identity and omit social actions. |
| [Activity Timeline](https://supply.madebyoversight.com/components/social-activity-timeline) | TPL-007 | Chronological activity with filters and detail | Retain actor, time and independent access to related records. |
| [Pill Toggles](https://supply.madebyoversight.com/components/controls-pill-toggles) | CMP-013 | Compact selectable controls | Use labeled native semantics and directional focus. |
| [Editor Sliders](https://supply.madebyoversight.com/components/controls-editor-sliders) | PAT-027 | Continuous controls with value preview | Use numeric and keyboard alternatives where a slider is justified. |

Phase 12.1 reviews accessible public previews where permitted and records actual evidence. Evaluate hierarchy, typography, spacing, color, material, motion, density, responsive behavior and RTL against the independent CRM direction. Validate keyboard access, reduced motion and rendering cost during the responsible design and implementation stages. The public [terms](https://supply.madebyoversight.com/terms) retain licensing and redistribution limits. Do not recreate restricted previews or import source. Supply remains a permanent priority reference.
