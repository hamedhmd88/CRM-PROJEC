# Dashboard and sales intelligence

Phase 02.7 proposals reuse [Sales lifecycle](sales-lifecycle.md) and [Commercial management](commercial-management.md). The [traceability matrix](traceability-matrix.md) owns feature coverage. Metrics and widgets share the definitions below. OQ-099 through OQ-102 govern reporting semantics, server-persisted user layouts, country-level geography and personal reports. Detailed requirements remain under review.

## Semantic foundation

A metric has a stable name, measure, aggregation, dimensions, eligible population, event date or snapshot cutoff, filter set, currency and access scope. A cohort groups records by a defined event. A period uses an inclusive start and exclusive end in the reporting timezone. Display calendar and reporting calendar are independent. Compare like periods, labeling incomplete periods. Absolute change is current minus baseline. Percentage change divides by the baseline only when it is nonzero and known.

Filter source records by current permissions before aggregation, grouping, drilldown, suggestions or export. Use independent financial field access where required. Restrict geographic detail and avoid exposing small or unauthorized populations. Historical ownership uses event attribution when available. Mark unknown ownership explicitly. Current-state metrics use the current authorized snapshot. Historical metrics use attributed events and exclude superseded document versions from current totals. Separate cancelled outcomes and preserve archival history only where the metric includes it. Unknown is distinct from zero. Return unavailable for missing denominators or incomplete required inputs. Group money by currency and quantities by compatible unit. Show freshness, cutoff and missing-data coverage. Do not equate Order Value with payment or add Deal, Quote and Order amounts into one revenue measure.

## Metric definitions

All definitions are proposed. Each row inherits current permission filtering, compatible dimension filters, currency grouping, unknown handling and historical attribution above. Counts use distinct source identities. Monetary examples use a single synthetic currency.

| Metric identity | Source and eligible state | Formula and aggregation | Date attribution and treatment | Example |
| --- | --- | --- | --- | --- |
| Total Leads | Leads | Count distinct | Created in period | 10 Leads = 10 |
| Qualified Leads | Lead qualification events | Count distinct qualified | Created cohort observed at cutoff | 4 of 10 = 4 |
| Converted Leads | Successful conversions | Count distinct source Leads | Created cohort observed at cutoff | 3 of 10 = 3 |
| Lead Conversion Rate | Converted Leads / Total Leads | Distinct converted divided by eligible created Leads | Same created cohort and cutoff | 3 / 10 = 30% |
| Qualification Rate | Qualified Leads / Total Leads | Distinct qualified divided by eligible created Leads | Same created cohort and cutoff | 4 / 10 = 40% |
| Open Deals | Open Deals | Count distinct | At snapshot cutoff | 5 = 5 |
| Won Deals | Won outcomes | Count latest eligible closure per Deal | Actual closure in period | 3 = 3 |
| Lost Deals | Lost outcomes | Count latest eligible closure per Deal | Actual closure in period | 2 = 2 |
| Win Rate | Won and Lost outcomes | Won divided by Won plus Lost | Closure period with latest outcome per Deal | 3 / 5 = 60% |
| Loss Rate | Won and Lost outcomes | Lost divided by Won plus Lost | Same closure cohort | 2 / 5 = 40% |
| Open Pipeline Value | Open Deals | Sum estimated values | Expected close period at cutoff | 100 + 200 = 300 |
| Weighted Pipeline Value | Open Deals | Sum value times effective probability / 100 | Expected close period at cutoff | 100 at 60% = 60 |
| Won Deal Value | Won Deals | Sum closure values | Actual close date, separate from Orders | 100 + 200 = 300 |
| Average Deal Value | Eligible Deals | Sum known values divided by valued Deals | Selected state and date labeled | 300 / 2 = 150 |
| Average Sales Cycle | Closed Deals | Mean closure minus creation duration | Closure period, omit missing timestamps | 10 and 20 days = 15 days |
| Stage Conversion Rate | Stage entry and exit events | Distinct entrants reaching next stage divided by distinct entrants | Entry cohort observed at cutoff | 3 / 5 = 60% |
| Stage Duration | Stage visits | Mean exit minus entry per completed visit | Exit period, exclude open visits | 2 and 4 days = 3 days |
| Pipeline Velocity | Closed Deal cohort | Deal count times win rate times mean Won value divided by mean cycle days | Same closure period and currency, unavailable without denominator | 5 × 0.6 × 100 / 10 = 30 per day |
| Quote Count | Current issued Quotes | Count distinct Quote identities | Issue date, exclude superseded versions | 2 versions of one Quote = 1 |
| Issued Quote Value | Current issued versions | Sum authoritative issued totals | Issue date, label tax treatment | 100 + 200 = 300 |
| Accepted Quote Value | Accepted versions | Sum accepted totals once per Quote | Acceptance date, exclude superseded decisions | 100 = 100 |
| Quote Acceptance Rate | Issued cohort | Distinct accepted divided by distinct issued Quotes | Issue cohort observed at cutoff | 3 / 5 = 60% |
| Quote-to-Order Conversion Rate | Accepted Quotes | Distinct converted divided by eligible accepted Quotes | Acceptance cohort observed at cutoff | 2 / 4 = 50% |
| Confirmed Order Value | Confirmed Orders | Sum confirmed totals | Confirmation date, exclude cancelled current state | 100 = 100 |
| Completed Order Value | Completed Orders | Sum completed totals | Completion date | 200 = 200 |
| Cancelled Order Value | Cancelled Orders | Sum original cancelled totals separately | Cancellation date | 50 = 50 |
| Product Sales Value | Order lines of Products | Sum eligible allocated net line amounts | Confirmed Order date, exclude cancellations | 90 = 90 |
| Service Sales Value | Order lines of Services | Sum eligible allocated net line amounts | Confirmed Order date, exclude cancellations | 80 = 80 |
| Customer Count | Contacts and Companies | Count distinct eligible identities by type | Snapshot cutoff, archived group separate | 3 Companies = 3 |
| Customer Growth | Customer creation events | Count distinct new customers by type | Creation period, compare equivalent periods | 12 vs 10 = 2 more |
| Team Performance | Attributed sales events | Group selected metric by recorded team | Metric date, unknown team separate | 3 Won for one team = 3 |
| Activity Completion | Activities | Completed distinct divided by eligible planned cohort | Scheduled period observed at cutoff | 3 / 4 = 75% |
| Task Completion | Tasks and completion events | Completed distinct divided by created Task cohort | Created period observed at cutoff | 4 / 5 = 80% |

## Forecast and geography

Weighted forecast uses eligible Open Deals with a known value, effective probability and expected closing date in the selected period. A USD 100 Deal at 60% and USD 200 at 25% yield USD 110. Undated Deals appear separately. Won and Lost outcomes are separate. Weighted values describe estimates, not guaranteed revenue. Compare a retained forecast snapshot with actual Won value for the same period and currency where snapshots exist.

The map uses country attribution, with regional expansion subject to review. It uses known standardized identifiers from authorized historical customer and team data. A flow requires a known origin, destination, selected metric, period and currency. Group dense flows by compatible endpoints. Show direction, volume, freshness and missing geography. Do not infer precise coordinates or imply physical shipments or payments. Use a static table and nonanimated flow alternative. Zoom, pan, reset, selection, legend and drilldown retain authorization. External geocoding is not required.

## Dashboard and reports

A user layout contains stable widget identities, order, size and compatible filters. Dashboard-wide filters apply only where supported and disclose exceptions. Widget configuration uses current permissions. Propose versioned per-user layouts with responsive adaptation, reset and recovery to defaults after invalid or removed widgets. A revoked grant removes access on restore. Concurrent saves preserve the confirmed layout and offer review. Keyboard alternatives support movement and resizing. Independent widget failure does not invalidate other results.

Reports reuse metric identities, approved datasets, dimensions and compatible operators. Personal definitions require current access on every execution and export. Shared custom reports are deferred. The personal builder supports grouping, sorting, date comparison, preview, duplication and controlled retirement. Disallow arbitrary queries and sensitive fields. Bound expensive requests, paginate, allow cancellation and disclose partial or stale data. Limits remain under OQ-102. No forecasting model or visualization library is selected.

Choose visual encodings for the analytical purpose. Lines and areas show time, bars compare categories, stacked bars show composition, and maps show geography. Funnel and heatmap views require clear denominators and units. Scatter, radial, treemap, Sankey, gauge, pie and donut views require a justified measure and accessible tabular alternative. Label axes, units, series, currency and missing values. Avoid misleading scales and color-only distinctions. Respect Light, Dark and System themes, Persian and English, RTL/LTR and reduced motion. WCAG 2.2 AA remains a target.


### BR-099 — Metric scope

- Status · Proposed.
- Rule · Metrics MUST use a stable shared definition and current authorized source population. Preserve cohort, date, currency, null and historical attribution semantics.
- Sources · PD-020, PD-026, STD-019, STD-021.
- Authorization · Current action-specific scope.

### BR-100 — Forecast and geography

- Status · Proposed.
- Rule · Forecast MUST use known eligible Open Deals and effective probability. Geographic flows require known attributed endpoints and must preserve unknown locations.
- Sources · PD-020, PD-026, STD-019, STD-021.
- Authorization · Current action-specific scope.

### BR-101 — Layout integrity

- Status · Proposed.
- Rule · Layouts MUST retain user ownership and revision. Revalidate widget access on restore and save. Invalid widgets cannot grant access.
- Sources · PD-020, PD-026, STD-019, STD-021.
- Authorization · Current action-specific scope.

### BR-102 — Report safety

- Status · Proposed.
- Rule · Reports MUST use allowlisted fields, datasets and compatible operations. Revalidate access on execution, drilldown and export. Reject arbitrary queries.
- Sources · PD-020, PD-026, STD-019, STD-021.
- Authorization · Current action-specific scope.

### NFR-018 — Accessible analytical presentation

- Status · Proposed.
- Requirement · Charts, maps and widgets MUST provide labeled values and keyboard-accessible alternatives with localized units and reduced motion.
- Verification · Review map and chart alternatives in both locales with keyboard and reduced motion.
- Acceptance · AC-420.

## F-02-01 — Global Sales Map

### FR-168 — Global Sales Map

- Status · Proposed.
- Feature · F-02-01.
- Sources · PD-020, PD-026, STD-019, STD-021.
- Actor · Authorized user or eligible system process.
- Preconditions · Valid session where applicable, current action-specific grant and eligible record state.
- Requirement · Aggregate authorized commercial records by known country. Regional expansion requires privacy and permission review. Provide selection, legend, zoom, pan, reset, filters and scoped drilldown. Preserve unknown geography.
- Authorization · `analytics.view` with applicable data scope and independent related-record checks.
- Rules · BR-100, BR-099.
- Questions · OQ-101.
- Outcome · Preserve confirmed state on refusal and provide safe recovery.
- Acceptance · AC-368, AC-369.

### AC-368 — Global Sales Map permitted outcome

- Status · Proposed.
- Related · FR-168, F-02-01.
- Given · a user selects a country with eligible Orders.
- When · The eligible operation is requested.
- Then · show the chosen currency and scoped value.
- Review scenario · Given A user can access records in one country, when The geographic view is requested, then Aggregate authorized records at country level and withhold restricted counts and drill-down.


### AC-369 — Global Sales Map guarded outcome

- Status · Proposed.
- Related · FR-168, F-02-01.
- Given · a country has no known records.
- When · The operation or view is requested.
- Then · show no data without invented coordinates.

## F-02-02 — Animated Geographic Flows

### FR-169 — Animated Geographic Flows

- Status · Proposed.
- Feature · F-02-02.
- Sources · PD-020, PD-026, STD-019, STD-021.
- Actor · Authorized user or eligible system process.
- Preconditions · Valid session where applicable, current action-specific grant and eligible record state.
- Requirement · Show meaningful directional flows only from explicitly known origin and destination with metric, volume, period and currency. Provide a static reduced-motion alternative.
- Authorization · `analytics.view` with applicable data scope and independent related-record checks.
- Rules · BR-100, BR-099.
- Questions · OQ-101.
- Outcome · Preserve confirmed state on refusal and provide safe recovery.
- Acceptance · AC-370, AC-371.

### AC-370 — Animated Geographic Flows permitted outcome

- Status · Proposed.
- Related · FR-169, F-02-02.
- Given · an eligible team origin and customer country are known.
- When · The eligible operation is requested.
- Then · show one attributed flow.

### AC-371 — Animated Geographic Flows guarded outcome

- Status · Proposed.
- Related · FR-169, F-02-02.
- Given · the origin is unknown.
- When · The operation or view is requested.
- Then · omit the flow and report missing geography.

## F-02-03 — KPI Cards

### FR-170 — KPI Cards

- Status · Proposed.
- Feature · F-02-03.
- Sources · PD-020, PD-026, STD-019, STD-021.
- Actor · Authorized user or eligible system process.
- Preconditions · Valid session where applicable, current action-specific grant and eligible record state.
- Requirement · Show approved scoped metric definitions with unit, period, freshness and comparison where supported.
- Authorization · `dashboard.view` with applicable data scope and independent related-record checks.
- Rules · BR-099, BR-100.
- Questions · None specific.
- Outcome · Preserve confirmed state on refusal and provide safe recovery.
- Acceptance · AC-372, AC-373.

### AC-372 — KPI Cards permitted outcome

- Status · Proposed.
- Related · FR-170, F-02-03.
- Given · a user selects an eligible metric.
- When · The eligible operation is requested.
- Then · show the scoped value and attribution.

### AC-373 — KPI Cards guarded outcome

- Status · Proposed.
- Related · FR-170, F-02-03.
- Given · the denominator is zero.
- When · The operation or view is requested.
- Then · show unavailable rather than a percentage.

## F-02-04 — Revenue Overview

### FR-171 — Revenue Overview

- Status · Proposed.
- Feature · F-02-04.
- Sources · PD-020, PD-026, STD-019, STD-021.
- Actor · Authorized user or eligible system process.
- Preconditions · Valid session where applicable, current action-specific grant and eligible record state.
- Requirement · Separate Deal, Quote and Order measures by state and currency. Never label Order Value as collected payment.
- Authorization · `analytics.view` with applicable data scope and independent related-record checks.
- Rules · BR-099, BR-100.
- Questions · OQ-099.
- Outcome · Preserve confirmed state on refusal and provide safe recovery.
- Acceptance · AC-374, AC-375.

### AC-374 — Revenue Overview permitted outcome

- Status · Proposed.
- Related · FR-171, F-02-04.
- Given · a period contains accepted Quotes and confirmed Orders.
- When · The eligible operation is requested.
- Then · show separate measures.

### AC-375 — Revenue Overview guarded outcome

- Status · Proposed.
- Related · FR-171, F-02-04.
- Given · currencies differ.
- When · The operation or view is requested.
- Then · group values by currency.

## F-02-05 — Sales Forecast

### FR-172 — Sales Forecast

- Status · Proposed.
- Feature · F-02-05.
- Sources · PD-020, PD-026, STD-019, STD-021.
- Actor · Authorized user or eligible system process.
- Preconditions · Valid session where applicable, current action-specific grant and eligible record state.
- Requirement · Sum eligible Open Deal values multiplied by effective probability over expected close periods. Exclude unknown values and disclose coverage.
- Authorization · `analytics.view` with applicable data scope and independent related-record checks.
- Rules · BR-099, BR-100.
- Questions · OQ-099.
- Outcome · Preserve confirmed state on refusal and provide safe recovery.
- Acceptance · AC-376, AC-377.

### AC-376 — Sales Forecast permitted outcome

- Status · Proposed.
- Related · FR-172, F-02-05.
- Given · two Open Deals have values and probabilities.
- When · The eligible operation is requested.
- Then · show the weighted sum by currency.

### AC-377 — Sales Forecast guarded outcome

- Status · Proposed.
- Related · FR-172, F-02-05.
- Given · a Deal has no expected close date.
- When · The operation or view is requested.
- Then · place it in an undated group outside the period forecast.

## F-02-06 — Pipeline Overview

### FR-173 — Pipeline Overview

- Status · Proposed.
- Feature · F-02-06.
- Sources · PD-020, PD-026, STD-019, STD-021.
- Actor · Authorized user or eligible system process.
- Preconditions · Valid session where applicable, current action-specific grant and eligible record state.
- Requirement · Show authorized Open, Won and Lost populations by Pipeline and Stage with scoped counts and currency-separated values.
- Authorization · `analytics.view` with applicable data scope and independent related-record checks.
- Rules · BR-099, BR-100.
- Questions · OQ-099.
- Outcome · Preserve confirmed state on refusal and provide safe recovery.
- Acceptance · AC-378, AC-379.

### AC-378 — Pipeline Overview permitted outcome

- Status · Proposed.
- Related · FR-173, F-02-06.
- Given · a manager filters a Pipeline.
- When · The eligible operation is requested.
- Then · show only eligible Deals by Stage.

### AC-379 — Pipeline Overview guarded outcome

- Status · Proposed.
- Related · FR-173, F-02-06.
- Given · a Stage is archived.
- When · The operation or view is requested.
- Then · retain authorized historical attribution without active selection.

## F-02-07 — Recent Activities

### FR-174 — Recent Activities

- Status · Proposed.
- Feature · F-02-07.
- Sources · PD-020, PD-026, STD-019, STD-021.
- Actor · Authorized user or eligible system process.
- Preconditions · Valid session where applicable, current action-specific grant and eligible record state.
- Requirement · Show independently authorized recent business activity with stable event identity and date ordering.
- Authorization · `activities.view` with applicable data scope and independent related-record checks.
- Rules · BR-099, BR-100.
- Questions · None specific.
- Outcome · Preserve confirmed state on refusal and provide safe recovery.
- Acceptance · AC-380, AC-381.

### AC-380 — Recent Activities permitted outcome

- Status · Proposed.
- Related · FR-174, F-02-07.
- Given · a Meeting appears in the feed.
- When · The eligible operation is requested.
- Then · show one attributed event.

### AC-381 — Recent Activities guarded outcome

- Status · Proposed.
- Related · FR-174, F-02-07.
- Given · an Audit event is restricted.
- When · The operation or view is requested.
- Then · exclude security audit details.

## F-02-08 — Team Performance

### FR-175 — Team Performance

- Status · Proposed.
- Feature · F-02-08.
- Sources · PD-020, PD-026, STD-019, STD-021.
- Actor · Authorized user or eligible system process.
- Preconditions · Valid session where applicable, current action-specific grant and eligible record state.
- Requirement · Compare eligible teams using consistent periods and current authorization with historical attribution explicitly labeled.
- Authorization · `analytics.view` with applicable data scope and independent related-record checks.
- Rules · BR-099, BR-100.
- Questions · OQ-099.
- Outcome · Preserve confirmed state on refusal and provide safe recovery.
- Acceptance · AC-382, AC-383.

### AC-382 — Team Performance permitted outcome

- Status · Proposed.
- Related · FR-175, F-02-08.
- Given · a user selects two permitted teams.
- When · The eligible operation is requested.
- Then · show comparable scoped measures.

### AC-383 — Team Performance guarded outcome

- Status · Proposed.
- Related · FR-175, F-02-08.
- Given · a team is outside scope.
- When · The operation or view is requested.
- Then · omit its options and totals.

## F-02-09 — Widget Drag & Drop

### FR-176 — Widget Drag & Drop

- Status · Proposed.
- Feature · F-02-09.
- Sources · PD-020, PD-026, STD-019, STD-021.
- Actor · Authorized user or eligible system process.
- Preconditions · Valid session where applicable, current action-specific grant and eligible record state.
- Requirement · Allow user-specific widget ordering under current layout authority with keyboard alternatives and confirmed persistence.
- Authorization · `dashboard.manage_layout` with applicable data scope and independent related-record checks.
- Rules · BR-101.
- Questions · OQ-100.
- Outcome · Preserve confirmed state on refusal and provide safe recovery.
- Acceptance · AC-384, AC-385.

### AC-384 — Widget Drag & Drop permitted outcome

- Status · Proposed.
- Related · FR-176, F-02-09.
- Given · a user moves an eligible widget.
- When · The eligible operation is requested.
- Then · save the new order once.

### AC-385 — Widget Drag & Drop guarded outcome

- Status · Proposed.
- Related · FR-176, F-02-09.
- Given · a save conflicts.
- When · The operation or view is requested.
- Then · retain the confirmed layout and offer refresh.

## F-02-10 — Widget Resizing

### FR-177 — Widget Resizing

- Status · Proposed.
- Feature · F-02-10.
- Sources · PD-020, PD-026, STD-019, STD-021.
- Actor · Authorized user or eligible system process.
- Preconditions · Valid session where applicable, current action-specific grant and eligible record state.
- Requirement · Validate widget size constraints and responsive adaptation without changing metric meaning.
- Authorization · `dashboard.manage_layout` with applicable data scope and independent related-record checks.
- Rules · BR-101.
- Questions · OQ-100.
- Outcome · Preserve confirmed state on refusal and provide safe recovery.
- Acceptance · AC-386, AC-387.

### AC-386 — Widget Resizing permitted outcome

- Status · Proposed.
- Related · FR-177, F-02-10.
- Given · a widget is resized within its limits.
- When · The eligible operation is requested.
- Then · retain the confirmed size.

### AC-387 — Widget Resizing guarded outcome

- Status · Proposed.
- Related · FR-177, F-02-10.
- Given · a size exceeds constraints.
- When · The operation or view is requested.
- Then · reject it and preserve the last valid layout.

## F-02-11 — Widget Configuration

### FR-178 — Widget Configuration

- Status · Proposed.
- Feature · F-02-11.
- Sources · PD-020, PD-026, STD-019, STD-021.
- Actor · Authorized user or eligible system process.
- Preconditions · Valid session where applicable, current action-specific grant and eligible record state.
- Requirement · Configure eligible widget metrics and compatible filters with permission revalidation.
- Authorization · `dashboard.manage_layout` with applicable data scope and independent related-record checks.
- Rules · BR-101.
- Questions · OQ-100.
- Outcome · Preserve confirmed state on refusal and provide safe recovery.
- Acceptance · AC-388, AC-389.

### AC-388 — Widget Configuration permitted outcome

- Status · Proposed.
- Related · FR-178, F-02-11.
- Given · a user selects a supported metric.
- When · The eligible operation is requested.
- Then · render the scoped result.

### AC-389 — Widget Configuration guarded outcome

- Status · Proposed.
- Related · FR-178, F-02-11.
- Given · a restricted metric is selected.
- When · The operation or view is requested.
- Then · refuse and preserve prior configuration.

## F-02-12 — Dashboard Layout Persistence

### FR-179 — Dashboard Layout Persistence

- Status · Proposed.
- Feature · F-02-12.
- Sources · PD-020, PD-026, STD-019, STD-021.
- Actor · Authorized user or eligible system process.
- Preconditions · Valid session where applicable, current action-specific grant and eligible record state.
- Requirement · Persist versioned user layouts with widget order, configuration and responsive adaptation. Remove ineligible widgets safely and support reset.
- Authorization · `dashboard.manage_layout` with applicable data scope and independent related-record checks.
- Rules · BR-101.
- Questions · OQ-100.
- Outcome · Preserve confirmed state on refusal and provide safe recovery.
- Acceptance · AC-390, AC-391.

### AC-390 — Dashboard Layout Persistence permitted outcome

- Status · Proposed.
- Related · FR-179, F-02-12.
- Given · a user opens a saved layout.
- When · The eligible operation is requested.
- Then · restore eligible widgets only.
- Review scenario · Given A user has a saved dashboard on the server, when A supported layout version changes, then Restore eligible preferences responsively and omit inaccessible widgets without exposing their data.


### AC-391 — Dashboard Layout Persistence guarded outcome

- Status · Proposed.
- Related · FR-179, F-02-12.
- Given · a saved widget is no longer available.
- When · The operation or view is requested.
- Then · recover to a valid layout without granting access.

## F-02-13 — Date Range Filters

### FR-180 — Date Range Filters

- Status · Proposed.
- Feature · F-02-13.
- Sources · PD-020, PD-026, STD-019, STD-021.
- Actor · Authorized user or eligible system process.
- Preconditions · Valid session where applicable, current action-specific grant and eligible record state.
- Requirement · Apply explicit reporting calendar, timezone, attribution and inclusive start with exclusive end to compatible widgets.
- Authorization · `analytics.view` with applicable data scope and independent related-record checks.
- Rules · BR-099.
- Questions · OQ-099.
- Outcome · Preserve confirmed state on refusal and provide safe recovery.
- Acceptance · AC-392, AC-393.

### AC-392 — Date Range Filters permitted outcome

- Status · Proposed.
- Related · FR-180, F-02-13.
- Given · a user selects a custom range.
- When · The eligible operation is requested.
- Then · refresh compatible widgets with the same boundaries.

### AC-393 — Date Range Filters guarded outcome

- Status · Proposed.
- Related · FR-180, F-02-13.
- Given · a range is invalid.
- When · The operation or view is requested.
- Then · retain prior range and show validation.

## F-13-01 — Sales Reports

### FR-181 — Sales Reports

- Status · Proposed.
- Feature · F-13-01.
- Sources · PD-020, PD-026, STD-019, STD-021.
- Actor · Authorized user or eligible system process.
- Preconditions · Valid session where applicable, current action-specific grant and eligible record state.
- Requirement · Run authorized reports using shared metric identities, dimensions, filters, sorting, pagination and freshness.
- Authorization · `reports.view` with applicable data scope and independent related-record checks.
- Rules · BR-099, BR-102.
- Questions · OQ-102.
- Outcome · Preserve confirmed state on refusal and provide safe recovery.
- Acceptance · AC-394, AC-395.

### AC-394 — Sales Reports permitted outcome

- Status · Proposed.
- Related · FR-181, F-13-01.
- Given · a user runs a permitted report.
- When · The eligible operation is requested.
- Then · show scoped rows and totals.

### AC-395 — Sales Reports guarded outcome

- Status · Proposed.
- Related · FR-181, F-13-01.
- Given · a field is restricted.
- When · The operation or view is requested.
- Then · refuse the field without leaking counts.

## F-13-02 — Revenue Analytics

### FR-182 — Revenue Analytics

- Status · Proposed.
- Feature · F-13-02.
- Sources · PD-020, PD-026, STD-019, STD-021.
- Actor · Authorized user or eligible system process.
- Preconditions · Valid session where applicable, current action-specific grant and eligible record state.
- Requirement · Report distinct commercial measures with date and currency treatment. Keep payment and recognized revenue outside Order Value.
- Authorization · `analytics.view` with applicable data scope and independent related-record checks.
- Rules · BR-099, BR-102.
- Questions · OQ-099.
- Outcome · Preserve confirmed state on refusal and provide safe recovery.
- Acceptance · AC-396, AC-397.

### AC-396 — Revenue Analytics permitted outcome

- Status · Proposed.
- Related · FR-182, F-13-02.
- Given · a report compares Quote and Order values.
- When · The eligible operation is requested.
- Then · label separate lifecycle measures.

### AC-397 — Revenue Analytics guarded outcome

- Status · Proposed.
- Related · FR-182, F-13-02.
- Given · a mixed currency total is requested.
- When · The operation or view is requested.
- Then · group by currency without silent conversion.

## F-13-03 — Lead Conversion

### FR-183 — Lead Conversion

- Status · Proposed.
- Feature · F-13-03.
- Sources · PD-020, PD-026, STD-019, STD-021.
- Actor · Authorized user or eligible system process.
- Preconditions · Valid session where applicable, current action-specific grant and eligible record state.
- Requirement · Compute qualified and converted distinct Leads against a defined created cohort with observation cutoff.
- Authorization · `analytics.view` with applicable data scope and independent related-record checks.
- Rules · BR-099, BR-102.
- Questions · OQ-099.
- Outcome · Preserve confirmed state on refusal and provide safe recovery.
- Acceptance · AC-398, AC-399.

### AC-398 — Lead Conversion permitted outcome

- Status · Proposed.
- Related · FR-183, F-13-03.
- Given · a cohort has 10 Leads and 3 converted.
- When · The eligible operation is requested.
- Then · show 30 percent.

### AC-399 — Lead Conversion guarded outcome

- Status · Proposed.
- Related · FR-183, F-13-03.
- Given · the cohort is empty.
- When · The operation or view is requested.
- Then · show unavailable rate.

## F-13-04 — Customer Analytics

### FR-184 — Customer Analytics

- Status · Proposed.
- Feature · F-13-04.
- Sources · PD-020, PD-026, STD-019, STD-021.
- Actor · Authorized user or eligible system process.
- Preconditions · Valid session where applicable, current action-specific grant and eligible record state.
- Requirement · Count distinct authorized customers and growth by creation date with historical ownership and archive treatment labeled.
- Authorization · `analytics.view` with applicable data scope and independent related-record checks.
- Rules · BR-099, BR-102.
- Questions · OQ-099.
- Outcome · Preserve confirmed state on refusal and provide safe recovery.
- Acceptance · AC-400, AC-401.

### AC-400 — Customer Analytics permitted outcome

- Status · Proposed.
- Related · FR-184, F-13-04.
- Given · a period contains three new Companies.
- When · The eligible operation is requested.
- Then · count three eligible identities.

### AC-401 — Customer Analytics guarded outcome

- Status · Proposed.
- Related · FR-184, F-13-04.
- Given · a Contact changes Company.
- When · The operation or view is requested.
- Then · do not double-count the Company.

## F-13-05 — Pipeline Analytics

### FR-185 — Pipeline Analytics

- Status · Proposed.
- Feature · F-13-05.
- Sources · PD-020, PD-026, STD-019, STD-021.
- Actor · Authorized user or eligible system process.
- Preconditions · Valid session where applicable, current action-specific grant and eligible record state.
- Requirement · Measure Stage entrants, exits, duration and conversion from attributed transitions, distinguishing current state from history.
- Authorization · `analytics.view` with applicable data scope and independent related-record checks.
- Rules · BR-099, BR-102.
- Questions · OQ-099.
- Outcome · Preserve confirmed state on refusal and provide safe recovery.
- Acceptance · AC-402, AC-403.

### AC-402 — Pipeline Analytics permitted outcome

- Status · Proposed.
- Related · FR-185, F-13-05.
- Given · a Deal revisits a Stage.
- When · The eligible operation is requested.
- Then · apply the labeled distinct-Deal cohort rule.
- Review scenario · Given A Deal moves stages after the reporting period, when A historical stage report runs, then Attribute the transition to the recorded event and period rather than current stage.


### AC-403 — Pipeline Analytics guarded outcome

- Status · Proposed.
- Related · FR-185, F-13-05.
- Given · a transition is missing.
- When · The operation or view is requested.
- Then · mark duration unavailable.

## F-13-06 — Sales Forecast

### FR-186 — Sales Forecast

- Status · Proposed.
- Feature · F-13-06.
- Sources · PD-020, PD-026, STD-019, STD-021.
- Actor · Authorized user or eligible system process.
- Preconditions · Valid session where applicable, current action-specific grant and eligible record state.
- Requirement · Reuse weighted Open Deal forecast and expected close date eligibility with explicit currency and snapshot cutoff.
- Authorization · `analytics.view` with applicable data scope and independent related-record checks.
- Rules · BR-099, BR-102.
- Questions · OQ-099.
- Outcome · Preserve confirmed state on refusal and provide safe recovery.
- Acceptance · AC-404, AC-405.

### AC-404 — Sales Forecast permitted outcome

- Status · Proposed.
- Related · FR-186, F-13-06.
- Given · a USD Deal of 100 at 60 percent is eligible.
- When · The eligible operation is requested.
- Then · show USD 60 weighted value.

### AC-405 — Sales Forecast guarded outcome

- Status · Proposed.
- Related · FR-186, F-13-06.
- Given · a probability is unknown.
- When · The operation or view is requested.
- Then · exclude and disclose missing coverage.

## F-13-07 — Team Performance

### FR-187 — Team Performance

- Status · Proposed.
- Feature · F-13-07.
- Sources · PD-020, PD-026, STD-019, STD-021.
- Actor · Authorized user or eligible system process.
- Preconditions · Valid session where applicable, current action-specific grant and eligible record state.
- Requirement · Group shared metrics by recorded team at event time where available, with current access checks.
- Authorization · `analytics.view` with applicable data scope and independent related-record checks.
- Rules · BR-099, BR-102.
- Questions · OQ-099.
- Outcome · Preserve confirmed state on refusal and provide safe recovery.
- Acceptance · AC-406, AC-407.

### AC-406 — Team Performance permitted outcome

- Status · Proposed.
- Related · FR-187, F-13-07.
- Given · a historical event has a team attribution.
- When · The eligible operation is requested.
- Then · use that recorded team.

### AC-407 — Team Performance guarded outcome

- Status · Proposed.
- Related · FR-187, F-13-07.
- Given · the team is unknown.
- When · The operation or view is requested.
- Then · show an unknown group without guessing.

## F-13-08 — Geographic Analytics

### FR-188 — Geographic Analytics

- Status · Proposed.
- Feature · F-13-08.
- Sources · PD-020, PD-026, STD-019, STD-021.
- Actor · Authorized user or eligible system process.
- Preconditions · Valid session where applicable, current action-specific grant and eligible record state.
- Requirement · Aggregate known standardized country attribution, with regional expansion subject to review for eligible records and disclose missing data.
- Authorization · `analytics.view` with applicable data scope and independent related-record checks.
- Rules · BR-099, BR-102.
- Questions · OQ-101.
- Outcome · Preserve confirmed state on refusal and provide safe recovery.
- Acceptance · AC-408, AC-409.

### AC-408 — Geographic Analytics permitted outcome

- Status · Proposed.
- Related · FR-188, F-13-08.
- Given · a customer has a known country.
- When · The eligible operation is requested.
- Then · include it in the country group.

### AC-409 — Geographic Analytics guarded outcome

- Status · Proposed.
- Related · FR-188, F-13-08.
- Given · location is incomplete.
- When · The operation or view is requested.
- Then · retain unknown geography.

## F-13-09 — Report Filters

### FR-189 — Report Filters

- Status · Proposed.
- Feature · F-13-09.
- Sources · PD-020, PD-026, STD-019, STD-021.
- Actor · Authorized user or eligible system process.
- Preconditions · Valid session where applicable, current action-specific grant and eligible record state.
- Requirement · Validate compatible dimensions, operators, date fields and scopes before running a report.
- Authorization · `reports.view` with applicable data scope and independent related-record checks.
- Rules · BR-099, BR-102.
- Questions · OQ-102.
- Outcome · Preserve confirmed state on refusal and provide safe recovery.
- Acceptance · AC-410, AC-411.

### AC-410 — Report Filters permitted outcome

- Status · Proposed.
- Related · FR-189, F-13-09.
- Given · a user filters by an eligible owner.
- When · The eligible operation is requested.
- Then · apply the filter to authorized rows.

### AC-411 — Report Filters guarded outcome

- Status · Proposed.
- Related · FR-189, F-13-09.
- Given · a saved filter references a hidden owner.
- When · The operation or view is requested.
- Then · remove or reject it without disclosing identity.

## F-13-10 — Period Comparison

### FR-190 — Period Comparison

- Status · Proposed.
- Feature · F-13-10.
- Sources · PD-020, PD-026, STD-019, STD-021.
- Actor · Authorized user or eligible system process.
- Preconditions · Valid session where applicable, current action-specific grant and eligible record state.
- Requirement · Compare compatible complete or explicitly partial periods. Show absolute and percentage change with zero baseline unavailable.
- Authorization · `reports.view` with applicable data scope and independent related-record checks.
- Rules · BR-099, BR-102.
- Questions · OQ-099.
- Outcome · Preserve confirmed state on refusal and provide safe recovery.
- Acceptance · AC-412, AC-413.

### AC-412 — Period Comparison permitted outcome

- Status · Proposed.
- Related · FR-190, F-13-10.
- Given · a metric moves from 100 to 120.
- When · The eligible operation is requested.
- Then · show change 20 and 20 percent.

### AC-413 — Period Comparison guarded outcome

- Status · Proposed.
- Related · FR-190, F-13-10.
- Given · the baseline is zero.
- When · The operation or view is requested.
- Then · show absolute change and unavailable percentage.

## F-13-11 — Saved Reports

### FR-191 — Saved Reports

- Status · Proposed.
- Feature · F-13-11.
- Sources · PD-020, PD-026, STD-019, STD-021.
- Actor · Authorized user or eligible system process.
- Preconditions · Valid session where applicable, current action-specific grant and eligible record state.
- Requirement · Save personal report definitions with stable identity and revision. Revalidate fields and scope on each execution.
- Authorization · `reports.manage` with applicable data scope and independent related-record checks.
- Rules · BR-099, BR-102.
- Questions · OQ-100.
- Outcome · Preserve confirmed state on refusal and provide safe recovery.
- Acceptance · AC-414, AC-415.

### AC-414 — Saved Reports permitted outcome

- Status · Proposed.
- Related · FR-191, F-13-11.
- Given · an owner opens a saved report.
- When · The eligible operation is requested.
- Then · run under current grants.

### AC-415 — Saved Reports guarded outcome

- Status · Proposed.
- Related · FR-191, F-13-11.
- Given · a permission was revoked.
- When · The operation or view is requested.
- Then · refuse restricted fields and offer safe editing.

## F-13-12 — Report Export

### FR-192 — Report Export

- Status · Proposed.
- Feature · F-13-12.
- Sources · PD-020, PD-026, STD-019, STD-021.
- Actor · Authorized user or eligible system process.
- Preconditions · Valid session where applicable, current action-specific grant and eligible record state.
- Requirement · Export an eligible report result under independent export permission, current scope and field allowlists.
- Authorization · `reports.export` with applicable data scope and independent related-record checks.
- Rules · BR-099, BR-102.
- Questions · OQ-102.
- Outcome · Preserve confirmed state on refusal and provide safe recovery.
- Acceptance · AC-416, AC-417.

### AC-416 — Report Export permitted outcome

- Status · Proposed.
- Related · FR-192, F-13-12.
- Given · an authorized user exports a scoped report.
- When · The eligible operation is requested.
- Then · preserve selected period and currency.

### AC-417 — Report Export guarded outcome

- Status · Proposed.
- Related · FR-192, F-13-12.
- Given · a grant is revoked before download.
- When · The operation or view is requested.
- Then · deny the download safely.

## F-13-13 — Custom Report Builder

### FR-193 — Custom Report Builder

- Status · Proposed.
- Feature · F-13-13.
- Sources · PD-020, PD-026, STD-019, STD-021.
- Actor · Authorized user or eligible system process.
- Preconditions · Valid session where applicable, current action-specific grant and eligible record state.
- Requirement · Allow approved datasets, dimensions, measures, operators and compatible aggregations with preview, save and complexity limits. Reject arbitrary queries.
- Authorization · `reports.build` with applicable data scope and independent related-record checks.
- Rules · BR-099, BR-102.
- Questions · OQ-102.
- Outcome · Preserve confirmed state on refusal and provide safe recovery.
- Acceptance · AC-418, AC-419.

### AC-418 — Custom Report Builder permitted outcome

- Status · Proposed.
- Related · FR-193, F-13-13.
- Given · a user builds a compatible grouped report.
- When · The eligible operation is requested.
- Then · preview permitted results with freshness.
- Review scenario · Given A personal report uses permitted fields, when The user attempts to add an arbitrary query or restricted field, then Reject the request; saved reports recheck current authorization on execution.


### AC-419 — Custom Report Builder guarded outcome

- Status · Proposed.
- Related · FR-193, F-13-13.
- Given · a request includes a sensitive field or arbitrary query.
- When · The operation or view is requested.
- Then · reject it without exposing data.

### AC-420 — Accessible analytical presentation verification

- Status · Proposed.
- Given · A user enables reduced motion.
- When · The applicable view or action is requested.
- Then · Show equivalent static data with accessible labels.

## State transitions

### ST-066 — Save layout

- Status · Proposed.
- Source and target · Default layout → Saved layout.
- Actor and permission · Authorized actor with `dashboard.manage_layout`.
- Guard · Validate widget eligibility and revision.
- Effects · Preserve attributed history and refresh eligible views.
- Invalid or concurrent change · Preserve confirmed state, recheck access and revision, reconcile before retry.
- Audit and feedback · Attribute sensitive changes with redaction. Announce confirmed outcomes and retain actionable failures.
- Acceptance · AC-390.

### ST-067 — Reset layout

- Status · Proposed.
- Source and target · Saved layout → Default layout.
- Actor and permission · Authorized actor with `dashboard.manage_layout`.
- Guard · Confirm reset for current user.
- Effects · Preserve attributed history and refresh eligible views.
- Invalid or concurrent change · Preserve confirmed state, recheck access and revision, reconcile before retry.
- Audit and feedback · Attribute sensitive changes with redaction. Announce confirmed outcomes and retain actionable failures.
- Acceptance · AC-390.

### ST-068 — Save report

- Status · Proposed.
- Source and target · Report Draft → Saved report.
- Actor and permission · Authorized actor with `reports.manage`.
- Guard · Validate dataset and fields.
- Effects · Preserve attributed history and refresh eligible views.
- Invalid or concurrent change · Preserve confirmed state, recheck access and revision, reconcile before retry.
- Audit and feedback · Attribute sensitive changes with redaction. Announce confirmed outcomes and retain actionable failures.
- Acceptance · AC-414.

### ST-069 — Archive report

- Status · Proposed.
- Source and target · Saved report → Archived report.
- Actor and permission · Authorized actor with `reports.manage`.
- Guard · Require owner or delegated authority.
- Effects · Preserve attributed history and refresh eligible views.
- Invalid or concurrent change · Preserve confirmed state, recheck access and revision, reconcile before retry.
- Audit and feedback · Attribute sensitive changes with redaction. Announce confirmed outcomes and retain actionable failures.
- Acceptance · AC-414.

## User stories and use cases

### US-033 — compare periods

- Status · Proposed.
- As Analyst, I want to compare periods so that eligible work is consistent.

### UC-033 — compare periods

- Status · Proposed.
- Actor · Analyst.
- Preconditions · Current permission and eligible scope.
- Main flow · Select a compatible period and metric.
- Result · Show absolute and valid percentage change.
- Alternative · Preserve confirmed state and reconcile uncertain results.

### US-034 — review forecast

- Status · Proposed.
- As Sales Manager, I want to review forecast so that eligible work is consistent.

### UC-034 — review forecast

- Status · Proposed.
- Actor · Sales Manager.
- Preconditions · Current permission and eligible scope.
- Main flow · Filter eligible Deals by team and currency.
- Result · Show weighted estimates with coverage.
- Alternative · Preserve confirmed state and reconcile uncertain results.

## Edge cases

### EC-053 — Zero baseline

- Status · Proposed.
- Expected · Show absolute change and unavailable percentage.
- Recovery · Refresh eligible state and retain valid input.

### EC-054 — Revoked widget

- Status · Proposed.
- Expected · Omit restricted data when restoring the layout.
- Recovery · Refresh eligible state and retain valid input.

### EC-055 — Unknown geography

- Status · Proposed.
- Expected · Do not invent an origin or destination.
- Recovery · Refresh eligible state and retain valid input.

### EC-056 — Report timeout

- Status · Proposed.
- Expected · Retain filters and offer safe retry.
- Recovery · Refresh eligible state and retain valid input.

## Final approved policy integration

PD-027 records the approved product boundaries. The following policies govern the related detailed proposals. Technical decisions and individual requirement approvals remain separate.

- [OQ-099](open-questions.md) — Reports must define their cohort and historical attribution explicitly.

- [OQ-100](open-questions.md) — Dashboard configurations must be persisted per user on the server.

- [OQ-101](open-questions.md) — Geographic analytics initially aggregate at country level.

- [OQ-102](open-questions.md) — The initial version supports personal custom reports using explicitly permitted datasets and fields.

## Presentation handoff

The [visualization contracts](../../page-architecture/data-visualization.md) preserve metric definitions and OQ-099–102 policy. The [widget and geography contracts](../../page-architecture/dashboard-and-geography.md) identify scoped data needs. No new metric, grant or target is approved here.

## Weighted Pipeline Estimate approval

The Product Owner approved the Weighted Pipeline Estimate direction and business semantics for F-02-05 and F-13-06. Sum eligible open Deal values multiplied by their effective probability divided by 100. Apply current authorized Data Scope, selected expected-close period, known value and probability, currency, and applicable archive and lifecycle rules. Respect authorized probability overrides. Separate currencies, unknown inputs and missing dates. Preserve known zero values and show freshness.

This estimate carries no guarantee of revenue, statistical forecast, AI prediction or confirmed Order value. Use exact arithmetic under the commercial specifications. API contracts, rounding, physical data modeling and aggregation implementation remain open for their owning phases. No calculation has been implemented. BR-100 retains its broader proposed rule status for unresolved details and geography.
