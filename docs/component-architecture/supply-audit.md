# Supply component audit and decision matrix

Research date 2026-12-27. Official [catalog](https://supply.madebyoversight.com/components) and [terms](https://supply.madebyoversight.com/terms). The catalog displayed 30 free entries in six groups of five. All expected names were found with no observed free status changes. Category labels below follow the public site. Public text was reviewed. Source, screenshots and running behavior were not inspected. Descriptions of visuals and interaction summarize vendor text. CRM uses and decisions are proposals.

## Evidence and shared evaluation rules

L1 means free to copy with an account according to the public page. No account or license was obtained. Source is inaccessible in this review. Vendor describes React and TypeScript compatibility and light/dark support. Exact versions, dependencies, code quality and runtime behavior are unknown. No source-specific license was verified. C1 means moderate confidence in the public description and low confidence in implementation or CRM fit. Each row inherits L1 and C1.

For every row, verify license and project rights before source access. Review dependency provenance, scripts, vulnerabilities, bundle cost and data handling before adoption. Keyboard behavior, focus, screen reader output, contrast, RTL, localization, responsive layout and reduced motion require runtime checks. Vendor interaction claims are not verified. Motion must follow the existing Motion System with static alternatives. Use owned semantic tokens and localized values. Secure server authorization remains mandatory. No source import is authorized.

## Scoring and gates

Proposed scale 1–5 measures relevance (20%) and Design System direction (15%) from the public description. The other dimensions remain U for unknown for all entries. Accessibility 15%, RTL/localization 10%, motion/reduced motion 10%, performance/dependencies 10%, maintainability/TypeScript 10%, security/licensing 10%. Partial score = relevance × 4 + direction × 3, out of 35. A missing dimension is never scored as zero. Legal and critical security gates block source adoption until verified. Reference means general principles only. Custom means independently specify from CRM requirements. Deferred means additional scope evidence is required. Reject excludes the proposed use. No row authorizes Adopt or Adapt.

## Evaluation records

### Analytics

| ID and official name | Public description and interaction | Proposed CRM use | Decision | License / confidence | Relevance / direction / subtotal | Required validation | Class / evidence status |
|---|---|---|---|---|---|---|---|
| SUP-02 [Revenue Pulse](https://supply.madebyoversight.com/components/analytics-revenue-pulse) | Period selector and area plot | Revenue trend F-02-04 | Reference | L1 / C1 | 5 / 4 / 32 | Reconcile totals, periods and keyboard data access | Shared UI / Evidence-supported |
| SUP-08 [Live Visitors](https://supply.madebyoversight.com/components/analytics-live-visitors) | Live count with pause | Sales activity F-02-07 | Deferred | L1 / C1 | 2 / 3 / 17 | Confirm meaningful live data and pause behavior | Shared UI / Deferred |
| SUP-14 [Conversion Funnel](https://supply.madebyoversight.com/components/analytics-conversion-funnel) | Connected funnel stages | Lead conversion F-13-03 | Reference | L1 / C1 | 5 / 4 / 32 | Verify denominators and missing stages | Shared UI / Evidence-supported |
| SUP-20 [Goal Rings](https://supply.madebyoversight.com/components/analytics-goal-rings) | Concentric goal indicators | KPI cards F-02-03 | Reference | L1 / C1 | 4 / 4 / 28 | Verify units, accessible values and contrast | Shared UI / Evidence-supported |
| SUP-26 [Cohort Retention](https://supply.madebyoversight.com/components/analytics-cohort-retention) | Cohort heatmap with crosshair | Customer analytics F-13-04 | Deferred | L1 / C1 | 2 / 3 / 17 | Confirm cohort definition and tabular equivalent | Feature Component / Deferred |

### Charts & Progress

| ID and official name | Public description and interaction | Proposed CRM use | Decision | License / confidence | Relevance / direction / subtotal | Required validation | Class / evidence status |
|---|---|---|---|---|---|---|---|
| SUP-03 [Usage Meters](https://supply.madebyoversight.com/components/charts-usage-meters) | Ruler tracks with threshold | Goal progress F-02-03 | Reference | L1 / C1 | 4 / 4 / 28 | Validate threshold meaning and text labels | Shared UI / Evidence-supported |
| SUP-09 [Petal Chart](https://supply.madebyoversight.com/components/charts-petal-chart) | Radial petal marks | Possible goal display F-02-03 | Deferred | L1 / C1 | 2 / 3 / 17 | Compare accuracy with bars and accessible table | Shared UI / Deferred |
| SUP-15 [Liquid Gauge](https://supply.madebyoversight.com/components/charts-liquid-gauge) | Liquid fill in circular gauge | Goal progress F-02-03 | Custom | L1 / C1 | 3 / 2 / 18 | Use measured values and solid reduced-motion view | Shared UI / Conditional |
| SUP-21 [Shrink Timer](https://supply.madebyoversight.com/components/charts-shrink-timer) | Shrinking timer indicator | Task deadlines F-11-06 | Deferred | L1 / C1 | 2 / 3 / 17 | Confirm timer need and real deadline semantics | Shared UI / Deferred |
| SUP-27 [Time Ring](https://supply.madebyoversight.com/components/charts-time-ring) | Circular time tracker | Task timing F-11-06 | Deferred | L1 / C1 | 2 / 3 / 17 | Confirm whether tracking time is approved | Shared UI / Deferred |

### Notifications & States

| ID and official name | Public description and interaction | Proposed CRM use | Decision | License / confidence | Relevance / direction / subtotal | Required validation | Class / evidence status |
|---|---|---|---|---|---|---|---|
| SUP-05 [Notification Stack](https://supply.madebyoversight.com/components/notifications-notification-stack) | Layered notices expand to list | Notification center F-17-01 | Reference | L1 / C1 | 5 / 4 / 32 | Test focus order and unread updates | Feature Component / Evidence-supported |
| SUP-11 [Status Toaster](https://supply.madebyoversight.com/components/notifications-status-toaster) | Status plates with dismissal | Transient operation feedback F-22-08 | Reference | L1 / C1 | 5 / 5 / 35 | Test announcements, deduplication and timeout | Feature Component / Evidence-supported |
| SUP-17 [Promo Cards](https://supply.madebyoversight.com/components/notifications-promo-cards) | Dismissible announcement cards | Action notices F-17-01 | Reference | L1 / C1 | 3 / 3 / 21 | Verify persistent actions and swipe alternatives | Feature Component / Evidence-supported |
| SUP-23 [Upload Queue](https://supply.madebyoversight.com/components/notifications-upload-queue) | Per-file progress and retry | Attachments F-03-09 | Reference | L1 / C1 | 5 / 4 / 32 | Test cancellation, retry and actual byte progress | Feature Component / Evidence-supported |
| SUP-29 [Payment Success](https://supply.madebyoversight.com/components/notifications-payment-success) | Payment outcome animation | Payment processing outside scope | Reject | L1 / C1 | 1 / 1 / 7 | Confirm scope before reconsideration | Shared UI / Evidence-supported |

### Interactive Controls

| ID and official name | Public description and interaction | Proposed CRM use | Decision | License / confidence | Relevance / direction / subtotal | Required validation | Class / evidence status |
|---|---|---|---|---|---|---|---|
| SUP-04 [Editor Sliders](https://supply.madebyoversight.com/components/controls-editor-sliders) | Sliders and live comparison | Photo editing outside scope | Reject | L1 / C1 | 1 / 1 / 7 | Confirm approved image editing scope | Shared UI / Evidence-supported |
| SUP-10 [Rotation Ruler](https://supply.madebyoversight.com/components/controls-rotation-ruler) | Rotating crop ruler | Image rotation outside scope | Reject | L1 / C1 | 1 / 1 / 7 | Confirm scope before reconsideration | Shared UI / Evidence-supported |
| SUP-16 [Aspect Ratio Picker](https://supply.madebyoversight.com/components/controls-aspect-ratio-picker) | Ratio buttons and crop frame | Image cropping outside scope | Reject | L1 / C1 | 1 / 2 / 10 | Confirm scope before reconsideration | Feature Component / Evidence-supported |
| SUP-22 [Format Save](https://supply.madebyoversight.com/components/controls-format-save) | Format and quality controls | Export F-22-08 | Reference | L1 / C1 | 4 / 3 / 25 | Validate supported formats and server limits | Shared UI / Evidence-supported |
| SUP-28 [Pill Toggles](https://supply.madebyoversight.com/components/controls-pill-toggles) | Pill switches and sliders | Appearance settings F-19-03 | Reference | L1 / C1 | 4 / 3 / 25 | Test native semantics and directional controls | Shared UI / Evidence-supported |

### Social & Activity

| ID and official name | Public description and interaction | Proposed CRM use | Decision | License / confidence | Relevance / direction / subtotal | Required validation | Class / evidence status |
|---|---|---|---|---|---|---|---|
| SUP-06 [Leaderboard 3D](https://supply.madebyoversight.com/components/social-leaderboard-3d) | Three-dimensional rank podium | Team performance F-02-08 | Reject | L1 / C1 | 2 / 1 / 11 | Prefer accessible ranked comparison | Shared UI / Evidence-supported |
| SUP-12 [Friend Requests](https://supply.madebyoversight.com/components/social-friend-requests) | Request tabs and undo | Friend network outside scope | Reject | L1 / C1 | 1 / 2 / 10 | Confirm scope before reconsideration | Feature Component / Evidence-supported |
| SUP-18 [Profile Card](https://supply.madebyoversight.com/components/social-profile-card) | Profile with identity and counters | Personal information F-20-01 | Reference | L1 / C1 | 3 / 3 / 21 | Verify privacy and remove social follow behavior | Feature Component / Evidence-supported |
| SUP-24 [Points Rail](https://supply.madebyoversight.com/components/social-points-rail) | Level and reward rail | Gamification outside scope | Reject | L1 / C1 | 1 / 1 / 7 | Confirm scope before reconsideration | Feature Component / Evidence-supported |
| SUP-30 [Activity Timeline](https://supply.madebyoversight.com/components/social-activity-timeline) | Expandable activity rail | Contact timeline F-03-10 | Reference | L1 / C1 | 5 / 4 / 32 | Verify chronology, privacy and keyboard expansion | Shared UI / Evidence-supported |

### AI & Developer

| ID and official name | Public description and interaction | Proposed CRM use | Decision | License / confidence | Relevance / direction / subtotal | Required validation | Class / evidence status |
|---|---|---|---|---|---|---|---|
| SUP-01 [Token Usage](https://supply.madebyoversight.com/components/ai-dev-token-usage) | Operational telemetry bars | No approved LLM cost dashboard | Reject | L1 / C1 | 1 / 1 / 7 | Confirm scope before reconsideration | Feature Component / Evidence-supported |
| SUP-07 [API Health](https://supply.madebyoversight.com/components/ai-dev-api-health) | Latency bars and health checks | Operational health outside scope | Reject | L1 / C1 | 1 / 1 / 7 | Confirm operational ownership | Feature Component / Evidence-supported |
| SUP-13 [Log Stream](https://supply.madebyoversight.com/components/ai-dev-log-stream) | Filterable scrolling log | Audit records F-18-01 | Reference | L1 / C1 | 4 / 3 / 25 | Verify redaction, pause and server pagination | Shared UI / Evidence-supported |
| SUP-19 [Terminal](https://supply.madebyoversight.com/components/ai-dev-terminal) | Interactive command shell | Terminal outside scope | Reject | L1 / C1 | 1 / 1 / 7 | Exclude command execution from CRM UI | Feature Component / Evidence-supported |
| SUP-25 [Deploy Pipeline](https://supply.madebyoversight.com/components/ai-dev-deploy-pipeline) | Sequential deployment stages | Import progress F-22-05 | Custom | L1 / C1 | 3 / 2 / 18 | Use actual job states and authorized retry | Feature Component / Conditional |

## Source rights and distribution

The [terms](https://supply.madebyoversight.com/terms) describe a project-scoped license and an account requirement for copying free items. The terms permit modification within licensed scope and restrict redistribution, resale, sublicensing and publication of source, including modified material. Lifetime rights have separate scope and do not grant redistribution. Team rights require clarification with the provider. The terms also restrict using supplied material for AI training. Check the current terms and component-specific notices before any adoption. Attribution obligations and deployed application, portfolio, team and private repository rights require confirmation for the intended distribution. A public Git repository would expose source. Private Git hosting and collaborator access also require verified rights. Do not copy source, recreate distinctive components from previews, or use supplied assets until rights are clear. A deployed application needs its own distribution review. No account, terms acceptance, source inspection or download took place.

## Motion evidence by entry

The following summarizes public descriptions. Actual timing, reduced motion support, keyboard behavior and rendering cost remain unknown. Proposed CRM use follows the existing Motion System and needs a static alternative. No visual or source inspection is implied.

| Audit ID | Described behavior |
|---|---|
| SUP-01 | Projected spend and daily stack |
| SUP-02 | Period switch and chart inspection |
| SUP-03 | Threshold and used/remaining switch |
| SUP-04 | Live preview and comparison |
| SUP-05 | Stack expansion |
| SUP-06 | Podium presentation |
| SUP-07 | Live checks and incident simulation |
| SUP-08 | Ticking history and pause |
| SUP-09 | Focus moves across petals |
| SUP-10 | Rotation with detents |
| SUP-11 | Hover pauses dismissal |
| SUP-12 | Undo after decision |
| SUP-13 | Pause and scroll behavior |
| SUP-14 | Stage comparison |
| SUP-15 | Layered wave fill |
| SUP-16 | Frame morph on selection |
| SUP-17 | Swipe and spring return |
| SUP-18 | Counter transitions |
| SUP-19 | Streaming and spinners |
| SUP-20 | Focusable ring legend |
| SUP-21 | Shrinking timer |
| SUP-22 | Progressive size estimate |
| SUP-23 | Save state changes |
| SUP-24 | Per-file progress |
| SUP-25 | Sliding indicator |
| SUP-26 | Live stage timers |
| SUP-27 | Timer fill and dragging |
| SUP-28 | Drag-to-adjust controls |
| SUP-29 | Processing and confetti |
| SUP-30 | Expand details and live arrivals |

## Phase 09 finalization recommendations

The original 30 records and evidence scores remain intact. The following directions supersede the earlier recommendation labels for these entries only. All other recommendations remain unchanged. Adapt Candidate means conditional research only. Source access, licensing, security, accessibility, architecture and runtime gates remain open. No source was obtained.

| Component | Revised direction | CRM adaptation and blocker |
|---|---|---|
| Revenue Pulse | Adapt Candidate | Revenue trend with owned ECharts adapter. All source adoption gates remain unverified |
| Goal Rings | Adapt Candidate | Owned accessible goal indicator. All source adoption gates remain unverified |
| Usage Meters | Adapt Candidate | Measured target and threshold labels. All source adoption gates remain unverified |
| Liquid Gauge | Licensed Adapt Candidate | Legal and visual evidence required for bounded use. All source adoption gates remain unverified |
| Notification Stack | Adapt Candidate | Persistent notification list and unread state. All source adoption gates remain unverified |
| Status Toaster | Adapt Candidate | Unified feedback presenter. All source adoption gates remain unverified |
| Upload Queue | Adapt Candidate | Real file transfer states. All source adoption gates remain unverified |
| Pill Toggles | Adapt Candidate | Labeled settings toggles. All source adoption gates remain unverified |
| Profile Card | Adapt Candidate | Private profile summary without social features. All source adoption gates remain unverified |
| Activity Timeline | Adapt Candidate | Authorized chronological activity. All source adoption gates remain unverified |
| Editor Sliders | Reference | General slider interaction principles only. All source adoption gates remain unverified |
| Points Rail | Reference | General goal progress principles only. All source adoption gates remain unverified |
| Leaderboard 3D | Deferred | Potential team comparison requires product relevance and accessible alternative. All source adoption gates remain unverified |

The [official catalog](https://supply.madebyoversight.com/components) and [terms](https://supply.madebyoversight.com/terms) were revisited on 2026-12-27. No account or restricted code was accessed. Modification rights depend on the licensed project. Public redistribution, private team sharing, portfolio use and commercial deployment require separate confirmation for the intended use. Verify dependency licenses and provenance. Do not reproduce restricted source or distinctive previews.

Before any adoption require a valid license, authorized access, repository distribution compatibility, source review, dependency review, security review, Design System compatibility, RTL and localization checks, accessibility checks, performance and runtime validation, and explicit implementation authorization. Each blocked candidate retains an independently specified CRM alternative. Evidence confidence and unknown scores are unchanged.

## Phase 11 supplement

The [page research](../page-architecture/research-and-supply.md) maps relevant public descriptions to TPL, VIZ, WGT, CMP and PAT identifiers. The 30-record audit and adoption gates remain in force. No source was imported or approved.

## Phase 12.0 supplement

The [supplementary review](../page-architecture/research-and-supply.md) records the public descriptions revisited for design readiness. All 30 audit records and adoption classifications remain in force. No source was imported. Visual and interaction inspection remains deferred.
