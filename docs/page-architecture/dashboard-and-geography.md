# Dashboard and geographic intelligence

## Dashboard ownership

Widget type defines a reusable view. Instance identifies one user layout item. Configuration contains allowlisted filters. Data comes from scoped metric services. Layout stores position, size and revision. Preferences belong to the current user. Persist layouts on the server under OQ-100 and BR-101. Revalidate widget access on save and restore.

View mode shows confirmed layout. Edit mode holds a local draft with add, remove, configure, move and resize where permitted. Provide keyboard controls for each operation. Save against the current revision. On conflict preserve the draft and offer review or reload. Reconcile unknown save outcomes before retry. Cancel discards only the local draft after confirmation where needed. Reset previews approved defaults and requires save. Remove revoked widgets and their data immediately. Independent widget failure never replaces the whole dashboard.

## Widget catalog

Sizes are proposed column × row spans on a conceptual 12-column desktop grid. They are design inputs for validation. Tablet uses bounded spans and mobile stacks in reading order. Minimum readable content takes precedence over resizing. Each widget inherits the [visualization contract](data-visualization.md), current metric grants and Data Scope. Headers identify title, period, freshness and permitted actions. Loading, empty, partial, denied and error states remain local. Refresh preserves still-authorized data. Use solid chart backing, selective Premium Glass card surfaces and reduced motion.

| ID | Purpose and feature | Metric | Configuration | Default | Min | Max | Visualization | Actions |
|---|---|---|---|---|---|---|---|---|
| WGT-001 · KPI summary | F-02-03 | Selected authorized metric | Metric selection and period | 3×2 | 2×2 | 6×3 | VIZ-001 | Show value, unit and comparison context |
| WGT-002 · Sales value trend | F-02-04 | Won Deal Value by closure period | Period and currency | 6×4 | 4×3 | 12×6 | VIZ-001 | Label metric explicitly and link to scoped analysis |
| WGT-003 · Forecast | F-02-05 | Weighted Pipeline Value | Expected close period and currency | 6×4 | 4×3 | 12×6 | VIZ-002 | Disclose undated or unknown inputs |
| WGT-004 · Pipeline summary | F-02-06 | Open Pipeline Value by stage | Pipeline and currency | 6×4 | 4×3 | 12×6 | VIZ-003 | Show stage labels and authorized totals |
| WGT-005 · Geographic intelligence | F-02-01, F-02-02 | Confirmed Order Value by country and known flow | Metric, period and currency | 8×5 | 6×4 | 12×8 | VIZ-007, VIZ-008 | Provide ranked table and country drill-down |
| WGT-006 · Team performance | F-02-08 | Attributed Won Deal Value by team | Period and currency | 6×4 | 4×3 | 12×6 | VIZ-006 | Show unknown attribution separately |
| WGT-007 · Recent activity | F-02-07 | Authorized recent business activities | Eligible activity types and period | 4×4 | 3×3 | 8×6 | — | Use chronological list and independent record access |

The approved dashboard features support these proposed compositions. Goal rings and liquid gauges require an approved target source and remain conditional. Task or notification summaries require additional scope evidence before becoming dashboard widgets. React Grid Layout remains conditional on keyboard, responsive and persistence validation.

## Geographic sales intelligence

Country aggregation follows OQ-101. Use authorized standardized country identifiers from customer and historical team attribution. A flow connects the recorded team country to the customer country where both are known. Group by origin, destination, selected metric, period and currency. Weight represents the labeled aggregate. Arcs express attribution and direction. They carry no implication of shipment, travel or payment. Missing endpoints appear as unknown coverage without invented coordinates.

Use a solid map with subdued boundaries, labeled selected countries and a directional legend. Show period, metric, unit, currency and freshness in the tooltip and accessible detail. Country selection, zoom, pan, reset and drill-down retain scope. Provide a ranked table with origin, destination, value and equivalent navigation. Static arcs remain under reduced motion. Do not expose restricted locations or hidden counts.

ECharts First is the primary country map and flow direction. MapLibre is conditional on a demonstrated need beyond that scope. A 3D globe is deferred and nonessential. Review locally hostable geographic dataset licenses, attribution, boundary policy and offline behavior before adoption. No paid map API is mandatory. No dataset was downloaded. Validate geographic integrity, accessibility, rendering cost and licensing before implementation. RISK-016 remains open.
## Widget access and actions

These references identify relevant permission contexts. Resolve exact grants and Data Scope for each underlying metric and action through the [permission registry](../product/requirements/permission-registry.md). A dashboard grant does not grant record or financial access. Layout editing also requires PERM-162.

| Widget | Access context | Action and fallback |
|---|---|---|
| WGT-001 | PERM-161, selected metric grants | Change metric only within allowlist, hide unauthorized values |
| WGT-002 | PERM-161, PERM-163, PERM-164 | Open scoped analysis, show unavailable for unknown values |
| WGT-003 | PERM-161, PERM-163, PERM-164 | Open forecast scope, disclose incomplete input coverage |
| WGT-004 | PERM-161, PERM-091 and applicable financial grants | Open stage-filtered deals, recheck record access |
| WGT-005 | PERM-161, PERM-163, PERM-164, PERM-143 | Open country or pair scope, omit restricted locations |
| WGT-006 | PERM-161, PERM-163, PERM-164 | Open team scope, preserve unknown attribution |
| WGT-007 | PERM-161, PERM-156 | Open independently authorized activity, retain safe empty state |

## Phase 11 widget coverage review

The seven existing widget identities remain stable. Candidate displays below inherit current server authorization, Data Scope and the [metric definitions](../product/requirements/sales-intelligence-and-analytics.md). The design representations are proposed. Validate data ownership and permissions in Phase 17 and presentation in Phase 12. No additional widget or target policy is approved.

| Candidate | Feature and purpose | Metric and availability | Access context | Classification and relationship | Design and validation |
|---|---|---|---|---|---|
| Sales target progress | F-02-03, compare performance to target | Approved target source absent | PERM-161 and metric grants, scoped | Conditional WGT-001 variant, unsupported target capability until defined | Labeled placeholder, validate target ownership |
| Lead conversion | F-13-03, review conversion | Lead Conversion Rate, cohort required | PERM-163 and lead grants, scoped | Existing analysis composition, possible WGT-001 metric | Labeled value and denominator, validate cohort |
| Sales funnel | F-13-05, inspect stages | Open Pipeline Value by stage, snapshot available in specification | PERM-163 and deal grants, scoped | WGT-004 variant, VIZ-003; ordered conversion requires stage history | Stage bars, validate stage order |
| Win and loss | F-13-01, compare outcomes | Win Rate and Loss Rate, closure cohort | PERM-163 and deal grants, scoped | Existing report composition, possible WGT-001 metric | Counts and rates, validate denominator |
| Upcoming tasks | F-11-08, plan work | Eligible due tasks, source scope requires confirmation | Task action grants and Data Scope | Existing task composition, no independent widget | Compact list study, validate due dates |
| Overdue tasks | F-11-08, identify overdue work | Due time and eligible unfinished tasks | Task action grants and Data Scope | Task composition variant, scope review before dashboard use | Status and date labels, validate timezone |
| Activity summary | F-13-01, completion overview | Activity Completion, eligible planned cohort | PERM-163 and activity grants, scoped | Existing report composition, possible KPI variant | Fraction and bar, validate cutoff |
| Recent records | F-02-07, revisit business activity | Authorized recent business activities | PERM-156 and record grants, scoped | WGT-007 variant for eligible activity | Chronological rows, validate independent record access |
| Notification summary | F-17-01, inspect own notices | Authorized unread notices, count semantics require review | Recipient eligibility and current scope | Existing notification surface, new widget unsupported | Link to notice center, validate privacy |
| Compact analytical table | F-13-01, compare scoped metrics | Approved metric and dimensions | PERM-163 and source grants, scoped | Shared presentation for WGT-002–006 | Table alternative, validate values against chart |
| Goal rings | F-02-03, show progress to target | Approved target and measured value absent | PERM-161 and metric grants, scoped | Conditional encoding, WGT-001 only with approved target | Labeled static rings, validate target definition |
| Progress bars | F-11-08, show task completion | Task Completion cohort | Task grants and Data Scope | Shared encoding VIZ-010 | Fraction and bar, validate zero denominator |
| Sparklines | F-02-04, show trend context | Won Deal Value time series by currency | PERM-161 and financial grants, scoped | WGT-002 / VIZ-001 variant | Compact trend with full table, validate periods |
| Animated counters | F-02-03, emphasize confirmed value | Selected authorized KPI | PERM-161 and metric grants, scoped | Shared presentation variant | Immediate final value under reduced motion |
| Gauge | F-02-03, show bounded target | Approved target and scale absent | PERM-161 and metric grants, scoped | Conditional encoding | Prefer labeled bar, validate scale |
| Liquid gauge | F-02-03, expressive progress | Approved target and scale absent | PERM-161 and metric grants, scoped | Conditional encoding, no independent widget | Static labeled fallback, validate motion and contrast |

## Geographic source ownership

The logical model and historical attribution requirements own the source relationships. Customer country supplies destination where recorded. Recorded sales team country supplies origin where available. Authorized Order relationships identify the confirmed value and confirmation period. Phase 17 must establish historical source availability and compatible currency, endpoint and time fields. Unknown attribution remains visible as a safe coverage limitation.

Use synthetic country pairs for design only, for example synthetic team country A to customer country B with an explicitly fictional value. Label the arrow as sales attribution. Country examples can use documented standardized identifiers with fictional amounts. No coordinates, physical movement or payment are inferred. ECharts remains first, MapLibre conditional and 3D Globe deferred. License and offline dataset validation remain prerequisites for implementation.

## Approved widget strategy

The Product Owner approved the seven existing WGT identities and the use of visualization variants where supported by valid data and approved requirements. WGT-003 is Weighted Pipeline Estimate. Its approved business semantics are owned by the [Sales Intelligence requirements](../product/requirements/sales-intelligence-and-analytics.md). The widget displays scope, period, currency, coverage and freshness.

Sparklines, progress bars, radial progress, goal rings, gauges, funnels, animated counters and compact analytical tables remain conditional presentation options. Use the source metric and an accessible alternative. Target displays require an approved target source. No Sales Target feature or new metric is authorized.
