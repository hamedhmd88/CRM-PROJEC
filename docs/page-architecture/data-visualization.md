# Data visualization system

Apache ECharts remains the primary analytical rendering direction. A metric is a business definition. A dataset supplies authorized facts. Transformation groups those facts. A visualization contract selects encoding. A chart host manages rendering. A card supplies context and a widget composes the card into a layout. Feature services own authorization and metric calculations.

## Metric integrity

The [Sales Intelligence requirements](../product/requirements/sales-intelligence-and-analytics.md) own proposed metric definitions under BR-099 and BR-100 and approved policy OQ-099–102. Filter authorized records before aggregation and drill-down. Use inclusive start and exclusive end in the reporting timezone. Label cutoff, attribution, filters and currency. Historical events retain recorded ownership. Current snapshots use current state. Exclude superseded versions from current totals. Separate Won Deal Value, issued Quote Value and confirmed or completed Order Value. Order value is not accounting revenue or payment. Group incompatible currencies and units separately.

Unknown, missing, restricted, stale and partial values remain distinct. A zero denominator makes a rate unavailable. Show numerator and denominator for rates. Compare equivalent periods and label incomplete periods. Percentage change requires a known nonzero baseline. Do not infer missing values or reveal restricted counts. Revenue-labeled features need an approved metric definition before accounting terminology is used.

## Visualization contract

Each VIZ entry inherits current action-specific grants and Data Scope, approved dataset and field allowlists, localized labels, theme roles, safe tooltips, keyboard controls and an equivalent data table. Provide local loading, empty, error, partial and stale states. Show units, currency, time and filter context. Drill-down independently checks access. Retain the selected period and scope. Data and chart updates reflect confirmed results. Respect reduced motion and provide static alternatives. Future validation reconciles fixtures and checks resizing, accessibility and performance.

## Visualization catalog

The entries below propose encodings for existing metric definitions. Conditional metrics require approved dataset and field availability. They do not authorize a new business capability.

| ID | Question and feature | Metric and source | Aggregation and time | Encoding | Alternative | Classification |
|---|---|---|---|---|---|---|
| VIZ-001 · Won value trend | F-13-02 | Won Deal Value · Won closure values grouped by closure month | Sum by currency, actual closure date | Line | VIZ-002 | Core |
| VIZ-002 · Weighted forecast | F-13-06 | Weighted Pipeline Value · Open Deals with known value, effective probability and expected close date | Sum value × probability / 100 by expected close period and currency | Bar | VIZ-001 | Core |
| VIZ-003 · Pipeline by stage | F-13-05 | Open Pipeline Value · Open Deals by current pipeline and stage | Sum known estimated values by currency at cutoff | Bar | VIZ-002 | Core |
| VIZ-004 · Lead conversion | F-13-03 | Lead Conversion Rate · Created Lead cohort and successful conversions | Distinct converted / eligible created Leads at cutoff | Funnel only for defined stages | VIZ-005 | Domain-specific |
| VIZ-005 · Win rate | F-13-01 | Win Rate · Latest Won and Lost outcomes per Deal | Won / (Won + Lost) for closure period | Bar with rate and counts | VIZ-004 | Domain-specific |
| VIZ-006 · Team performance | F-02-08 | Won Deal Value · Attributed Won events by recorded team | Sum closure value by team and currency in period | Horizontal bar | VIZ-001 | Core |
| VIZ-007 · Country sales | F-02-01 | Confirmed Order Value · Authorized Orders with known customer country | Sum confirmed totals by country and currency, confirmation date | Country map | VIZ-008 | Core |
| VIZ-008 · Country flows | F-02-02 | Confirmed Order Value · Authorized Orders with known attributed team origin and customer destination | Sum compatible values by country pair and currency in period | Directed arcs | VIZ-007 | Domain-specific |
| VIZ-009 · Activity completion | F-13-01 | Activity Completion · Eligible planned Activities observed at cutoff | Completed distinct / eligible planned cohort in scheduled period | Bar and labeled fraction | VIZ-010 | Domain-specific |
| VIZ-010 · Task completion | F-11-08 | Task Completion · Created Task cohort observed at cutoff | Completed distinct / created Tasks | Progress bar and fraction | VIZ-009 | Domain-specific |
| VIZ-011 · Product and service value | F-08-12 | Product Sales Value and Service Sales Value · Eligible confirmed Order lines by item type | Sum allocated net line amounts by currency and confirmation period | Grouped bar | VIZ-003 | Domain-specific |
| VIZ-012 · Customer growth | F-13-04 | Customer Growth · Contact and Company creation events | Count distinct new identities by type and creation period | Line | VIZ-001 | Domain-specific |
| VIZ-013 · Quote acceptance | F-13-01 | Quote Acceptance Rate · Issued Quote cohort observed at cutoff | Distinct accepted / distinct issued in issue cohort | Bar with counts | VIZ-004 | Domain-specific |

## Encoding decisions

| Type | Direction | Use or restriction |
|---|---|---|
| Line | Core | Time trends with labeled periods |
| Area | Optional | Single trend where baseline is meaningful |
| Bar | Core | Category comparisons with a zero baseline |
| Horizontal bar | Core | Long localized category labels |
| Stacked bar | Domain-specific | Compatible parts of a defined whole |
| Stacked area | Conditional | Only meaningful ordered composition |
| Donut | Optional | Few mutually exclusive parts with labels and table |
| Pie | Deferred | Prefer labeled bars for comparison |
| Funnel | Domain-specific | Ordered cohort stages with explicit denominators |
| Heatmap | Conditional | Approved dimensions and accessible cell values |
| Scatter | Deferred | Requires a justified paired measure |
| Radar | Rejected | No approved comparison requiring radial axes |
| Treemap | Deferred | Requires a meaningful hierarchy |
| Sankey | Deferred | Requires defined flows and additional review |
| Gauge | Conditional | Known target and measured value only |
| Goal rings | Conditional | Requires approved target source |
| Radial progress | Optional | Bounded progress with text equivalent |
| Progress bar | Core | Real operation or completion measure |
| Sparkline | Optional | Compact trend with labeled full data |
| Animated counter | Optional | Confirmed final value remains immediately available |
| Geographic map | Core | Country aggregation under OQ-101 |
| Geographic flow | Domain-specific | Known attributed endpoints and metric |
| Liquid gauge | Conditional | Expressive use requires justification and static fallback |

Use existing chart.series, chart.sequential and chart.diverging roles for their intended meanings. Use chart.axis-text, chart.grid and chart.axis-line for axes. Labels, shapes and patterns supplement color. Keep chart surfaces solid. Tooltips show period, measure, units and authorized values. Legends identify series and support keyboard selection where interactive. Respect meaningful axis order in RTL. Avoid misleading truncated scales and decorative motion.

## Rendering ownership

A shared client chart host owns initialization, theme and locale adaptation, resize observation and disposal. Server services supply minimal scoped datasets. Lazy-load expensive renderers. Evaluate Canvas for dense data and SVG for small labeled graphics. Simple progress uses native semantics or SVG. Sanitize tooltip content and avoid unsafe HTML. Use bounded datasets and measure before choosing thresholds. Export follows current permissions. Provide table alternatives outside the rendering engine.

Use motion.data.update for justified transitions. Cancel obsolete animations when filters change. Show final values immediately under reduced motion. Drill-down preserves context and focus. ECharts accessibility options supplement the equivalent table and manual checks.

## Interaction and encoding details

Axes and legends identify localized dimensions and units. Tooltips use the fields below. Filters retain the authorized period, scope and currency. All drill-down actions recheck access and have a keyboard-accessible table equivalent. A rate with no denominator is unavailable. Funnel stages require an independently defined ordered cohort. Use labeled counts when stage transitions are unavailable.

| ID | Question | Axes or dimensions | Legend | Tooltip | Drill-down |
|---|---|---|---|---|---|
| VIZ-001 | How did won value change? | Period / value | One series per currency | Closure month, value, currency | Open authorized won records |
| VIZ-002 | When is weighted value expected? | Expected close period / weighted value | Separate currencies | Period, weighted value, known coverage | Open eligible open deals |
| VIZ-003 | Where is open pipeline concentrated? | Stage / open value | Pipeline and currency | Stage, value, cutoff | Open stage-scoped deals |
| VIZ-004 | How many created leads converted? | Cohort stage / distinct leads | Only defined ordered stages | Cohort, converted, eligible, cutoff | Open eligible leads |
| VIZ-005 | What share of closed deals won? | Outcome / count | Won and Lost labels | Won, lost, rate, period | Open authorized closure outcomes |
| VIZ-006 | How does won value compare by team? | Team / won value | Currency and unknown team | Team, amount, period | Open attributed won deals |
| VIZ-007 | Where are confirmed orders attributed? | Country / confirmed value | Sequential scale by currency | Country, value, period | Open country-scoped orders |
| VIZ-008 | Which attributed countries connect? | Origin country → destination country | Direction and weight scale | Origin, destination, value, period | Open authorized country pair |
| VIZ-009 | How many planned activities completed? | Completion state / count | Completed and remaining | Completed, eligible, cutoff | Open scheduled activity cohort |
| VIZ-010 | How many created tasks completed? | Bounded completion / fraction | Completed and remaining | Completed, created, cutoff | Open authorized task cohort |
| VIZ-011 | How do product and service values compare? | Period / net line value | Item type and currency | Type, period, net value | Open eligible confirmed order lines |
| VIZ-012 | How is customer growth changing? | Creation period / distinct identities | Contact and Company | Type, period, count | Open created customer records |
| VIZ-013 | What share of issued quotes was accepted? | Acceptance state / count | Accepted and remaining | Accepted, issued, cutoff | Open authorized issued quotes |

## Forecast interpretation and evidence

F-02-05 and BR-100 describe a proposed weighted estimate. The approved product boundaries and OQ-099 policy preserve cohort and attribution requirements. The detailed calculation remains a proposed metric specification in the Sales Intelligence requirements. WGT-003 may represent it with a clearly labeled synthetic example during design. Production definition and source validation require Product Owner review of any unresolved metric details.

Open Pipeline Value sums known eligible open values. Weighted Pipeline Value multiplies each eligible open value by its effective probability divided by 100. Expected close date selects the period. Expected Close Value requires a separate definition if used. Won Deal Value uses actual closure events. Quote Value and Order Value follow their own version and status rules. Historical sales value requires an explicit source and period. Statistical forecast and accounting revenue remain outside this specification.

Use current effective probability with override and stage semantics from the Deal model. Exclude Won and Lost from the open estimate. Keep undated deals separate. Zero value and zero probability are valid known values. Missing values or dates remain unknown and coverage is disclosed safely. Separate currencies and apply current authorization before aggregation. Label snapshot time, freshness and attribution. Historical comparisons require retained comparable snapshots. Display “Weighted pipeline estimate” and explain its limits. Phase 17 validates source history and fixtures. No predictive model is authorized.

## Visualization review

All 13 VIZ identities remain stable. The 23 encoding directions above remain classified as core, optional, domain-specific, conditional, deferred or rejected. Chart alternatives identify possible related encodings and require compatible metrics. A rate and a count cannot substitute for each other. Use an equivalent table when a compatible visual encoding is unavailable. Sparklines and counters inherit their source contract. Goal rings, gauges and liquid gauges require an approved target.

## Phase 12.0 forecast design boundary

The approved product direction permits forecast review, and OQ-099 establishes cohort and attribution policy. The detailed Weighted Pipeline Value calculation and BR-100 remain proposed specifications. The Product Owner approved the weighted estimate business semantics. API, rounding, aggregation implementation and physical model details remain open.

The candidate sums known eligible Open Deal values multiplied by effective probability divided by 100 within the selected expected-close period and currency. A synthetic USD 100 at 60% and USD 200 at 25% yields USD 110. Exclude Won and Lost records. Keep undated and unknown inputs separate. Zero is a known value when recorded. Use current effective probability for the current snapshot and retained historical values for historical comparisons. Label scope, cutoff, freshness and coverage.

For WGT-003, use a labeled weighted pipeline estimate placeholder with synthetic inputs and a limitation note. Show no statistical confidence interval or accounting revenue claim. Phase 17 validates source availability, historical attribution and calculation fixtures.
