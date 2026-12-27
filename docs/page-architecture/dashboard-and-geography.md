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
