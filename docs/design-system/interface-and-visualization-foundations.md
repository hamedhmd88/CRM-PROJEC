# Interface and visualization foundations

## Unified feedback

Success, warning, error, information, neutral, pending, progress, partial success and action required use the corresponding feedback semantic roles in [tokens and themes](tokens-and-themes.md). Pair a concise title with useful detail and a status icon. Partial success identifies completed and remaining work. Action required exposes a clear next action. Loading uses a label and progress where known. Preserve field-level error messages and link errors to their fields.

Inline validation belongs near the field. Banners carry persistent page context. Dialogs require attention and focus management. Toasts offer transient acknowledgment. Notification Center owns persistent notifications and audit logs retain authoritative history. Preserve existing business feedback rules. Do not emit a toast for every operation.

## Toast appearance

Use surface.floating or conditional frosted treatment with opaque fallback, border.default, shadow.floating and a semantic status accent. Use type.toast for body and type.label for title, a 20px status icon, space.4 padding and space.2 internal gaps. Use logical end alignment. Actions and close controls have accessible names and visible focus. Use feedback.appear and feedback.dismiss motion with immediate reduced-motion alternatives. Critical information and required actions remain available after dismissal. Queue behavior and component APIs belong to Phases 09 and 10. Sonner remains a candidate.

## Chart language

ECharts First is the approved direction. Use chart.series.1–6 for categories with direct labels, marker shapes or line patterns. Use chart.sequential.1–5 for ordered magnitude and chart.diverging roles for values around a meaningful midpoint. Semantic status colors carry status meaning only. Theme-specific aliases live in [tokens and themes](tokens-and-themes.md). Color vision differentiation and contrast require rendered checks.

Charts use solid surfaces, chart.axis-text for labels, chart.grid for low-emphasis grid lines and chart.axis-line for meaningful axes. Legends identify series and units. Tooltips use inverse surfaces and readable labels. Highlight and missing-data treatment must distinguish selection from absence. Use type.card-title for titles, type.caption or type.body-small for axes and type.kpi for metrics. Use tabular numerals where supported. Show currency, time range, percentage units and comparison baseline.

Use motion.data.update for meaningful changes, with static final values available immediately. Selection and filtering preserve context. Reduced motion disables chart animation. Provide accessible summaries and data tables, keyboard access to relevant controls and text descriptions. ECharts ARIA options can supplement these alternatives after validation.

## Geographic sales intelligence

Use a solid map background with subdued country fill and visible borders. Selected and hovered regions use distinct outlines and labels. Flows show real authorized origin and destination data, direction and magnitude through width and a legend. Use labeled origin and destination markers. Tooltips expose units, time range and region. Distinguish missing data from zero. Static arcs and a ranked table preserve meaning under reduced motion. Permission-aware aggregation and approved geographic scope remain mandatory.

ECharts is the first evaluation path. MapLibre, WebGL and 3D require a documented need and validation. Review map asset licensing and boundary policy. Do not generate decorative connections. Detailed chart selection, data contracts and widget specifications belong to Phase 11. RISK-016 remains open.


## R4 proposal

The [R4 visual proposals](r4-visual-proposals.md) record reconstructed values. VR-03 governs visual identity. The Product Owner accepted the native R4.2.1 foundation as partial. Preserve approved contracts and validate implementation in the browser.

## Phase 16 implementation

The ECharts host in src/components/ui/chart/chart.tsx loads on demand, follows theme and reduced motion and disposes instances. The development preview exercises line, area, bar, donut and sparkline examples with synthetic values. Accessible summaries accompany the canvas. Production metrics and full analytics remain deferred.


## Phase 16.1 interaction and visualization

Sonner feedback uses semantic icons, stable operation IDs, optional actions and dismiss controls. Loading persists until replaced. Field errors and critical outcomes remain in context. ECharts resolves theme colors, localizes axis values, observes resizing and disposes instances. The development preview exercises line, stacked bar and bounded gauge variants with synthetic data. Country rankings provide a foundation without a map provider. Gauge targets and production analytics remain conditional on approved contracts.
