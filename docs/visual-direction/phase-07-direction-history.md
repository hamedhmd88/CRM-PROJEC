# Phase 07 visual research history

Historical research and approved direction evidence. VR-03 now governs visual identity. Product, security and architecture decisions retain their ownership. Earlier candidate palettes and concepts remain historical.

## art-direction


## Foundation

Preserve the approved premium CRM direction, selective glass and frosted surfaces, liquid-glass-inspired effects, subtle grain, vibrant semantic colors, meaningful motion, bilingual RTL and LTR, accessible responsive interaction, System, Light and Dark themes, unified feedback and geographic sales intelligence. Use a custom Design System with selective Radix and shadcn/ui adoption under the approved hybrid UI architecture. These are constraints. The seven directions are approved. Detailed values are specified in Phase 08.

## Candidate colors

The approved exploratory reference palette is blue #3B82F6, green #22C55E, amber #F59E0B, red #EF4444, orange #F97316, violet #8B5CF6, cyan #06B6D4, yellow #EAB308, pink #EC4899 and neutral #64748B. Use blue for primary emphasis, green for success, amber for warnings and red for errors. Reserve additional hues for categories and charts with labels. Color alone never communicates status.

| Role | Dark candidate | Light candidate |
|---|---|---|
| Canvas | #0F172A | #F8FAFC |
| Surface | #1E293B | #FFFFFF |
| Primary text | #F8FAFC | #0F172A |
| Secondary text | #94A3B8 | #475569 |
| Primary action | #2563EB with white text | #2563EB with white text |
| Border and focus | Evaluate #64748B and #60A5FA against each surface | Evaluate #CBD5E1 borders and #2563EB focus |
| Status | Tinted solid surface with readable semantic text | Tinted solid surface with readable semantic text |

All values are exploratory. Use darker status fills when white text fails the contrast check. Distinguish chart categories through direct labels, patterns or symbols.

## Typography

Recommend Geist for Latin and Vazirmatn for Persian. Official specimen and license links are in VREF-013 and VREF-014. Both repositories publish OFL license material. Verify exact release files and license notices before bundling. Inter is a Latin alternative and requires a Persian companion. Compare line height, baseline, numeral width, shaping and mixed-language labels in representative screens. Prefer local font hosting with appropriate fallbacks and avoid a build-time dependency on remote font downloads. No font files were installed.

## Materials

Solid surfaces carry tables, complex forms, financial records, audit logs and permission matrices. Selective frosted treatment may distinguish navigation, dashboard cards, dialogs, drawers, command surfaces and toasts. Controlled ambient glass may support authentication and sales intelligence. Use subtle background grain and opaque fallbacks. The 15–20 percent reference remains exploratory. Liquid-glass-inspired effects are conditional. See the Design System for proposed profiles.

## Motion and visual language

Use restrained transitions for focus, disclosure and feedback. Keep component motion brief and interruptible. Layout movement should preserve the user's place. Page changes should expose content immediately. Data animation should preserve values and offer the final state without waiting. Avoid continuous effects and expensive full-screen blur. Respect reduced motion in CSS and JavaScript. Prefer consistent Lucide-style line icons with accessible names and text for ambiguous actions. Mirror directional icons only.

## Concept boards

These are written concept boards for review. Reference IDs resolve in the [catalog](reference-catalog.md). They contain no executable styling or copied artwork.

### A — Midnight Glass

Canvas #0F172A, surface #1E293B, accent #3B82F6 and cyan #06B6D4. Geist and Vazirmatn provide the reading layer. Layered frosted navigation and subtle luminous highlights define the identity. Use restrained transitions and opaque data surfaces. Light mode substitutes pale surfaces and deeper blue actions. VREF-009 and VREF-010 inform material and motion boundaries. Strengths include distinctiveness and strong layering. Drawbacks include compositing cost and potential contrast problems. Best reserved for onboarding and selected global overlays.

### B — Precision Minimal

Canvas #F8FAFC, surface #FFFFFF, text #0F172A and action #2563EB. Geist and Vazirmatn use compact, consistent hierarchy. Solid surfaces, fine separators and minimal transitions support dense work. Dark mode uses #0F172A and #1E293B with light text. VREF-001, VREF-003 and VREF-007 inform hierarchy and data organization. Strengths include readability and predictable implementation. Drawbacks include a familiar appearance without distinctive brand details. Suitable for records, tables, forms and commercial workflows.

### C — Ambient Intelligence

Canvas #0F172A or #F8FAFC with violet #8B5CF6, cyan #06B6D4 and blue #3B82F6 as selective accents. Use Geist and Vazirmatn with prominent metric typography. Bounded gradients and fine grain support insight highlights. Motion explains changes in data without continuous animation. Light mode reduces saturation and uses solid chart backgrounds. VREF-011 and VREF-009 inform chart selection and layering. Strengths include visual differentiation for analytics. Drawbacks include distraction and competing chart colors. Suitable for dashboard summaries and geographic intelligence.

### Recommended hybrid

Use Precision Minimal for the shared foundation, Midnight Glass for selective material depth and Ambient Intelligence for selected analytical highlights. Keep one navigation structure, typography system, spacing rhythm and semantic color vocabulary. Permit stronger visual expression in onboarding and insight summaries. Keep forms, tables, alerts and financial values solid and legible. The combination requires explicit boundaries and review to prevent inconsistent surfaces. The Product Owner approved this direction in Phase 08.

## Comparative decision matrix

Weights follow the requested advisory criteria. H, M and L denote high, medium and low conceptual suitability. U means unknown. Scores are ordinal judgments about the proposed design, not measured outcomes. No numeric total is justified by the evidence.

| Criterion | Weight | A | B | C | Hybrid | Evidence and rationale |
|---|---:|---|---|---|---|---|
| Enterprise usability | 20 | M | H | M | H | B and hybrid keep records solid and navigation stable, informed by VREF-001–004. |
| Readability and density | 15 | M | H | M | H | Table hierarchy from VREF-007 favors stable backgrounds. |
| Premium identity | 15 | H | M | H | H | Selective materials and analytics highlights offer differentiation, informed by VREF-009–011. |
| Accessibility | 15 | M | H | M | M | Solid surfaces simplify contrast. Hybrid overlays need verification against VREF-019–022. Actual conformance is unknown. |
| Consistency and scale | 10 | M | H | M | H | Shared hierarchy follows VREF-007–008. Hybrid requires bounded exceptions. |
| Theme suitability | 5 | M | H | M | H | Solid semantic surfaces translate across themes. |
| Persian and RTL | 5 | M | H | M | H | Stable layout and logical properties support mixed text, per VREF-021. Actual typography is untested. |
| Rendering performance | 5 | U | U | U | U | No runtime benchmarks. Blur and animation need particular review. |
| Maintainability | 5 | U | U | U | U | No implementation or maintenance trial. |
| Motion and visualization | 5 | M | M | H | H | VREF-010–012 inform purposeful transitions and chart hierarchy. |

Recommend the hybrid with strict material boundaries. Precision Minimal is the fallback if overlay accessibility or cost cannot be demonstrated. No score overrides security, accessibility or usability review.

## Approved visual decisions

Product Owner approval in the Phase 08 instructions covers direction. Detailed implementation remains conditional. The original alternatives and evidence are retained in the concept comparison and catalog.

| ID and exact title | Approved direction | Evidence and remaining conditions |
|---|---|---|
| VDEC-001 — Hybrid Art Direction | Precision Minimal foundation, Midnight Glass depth, Ambient Intelligence analytics and motion. One identity across all modules. | VREF-001–011. Review exceptions for consistency. |
| VDEC-002 — Neutral Foundation and Blue Accent | Cool neutrals, midnight navy or graphite, blue interaction accent, vibrant semantic and chart colors, Light, Dark and System. | VREF-019. Values are research inputs until specified by Phase 08. |
| VDEC-003 — Typography | Geist English, Vazirmatn Persian, Inter conditional on material issues, local hosting and next/font/local evaluation, numeral and bidi handling. | VREF-013–015. Exact assets, licenses and runtime validation remain open. |
| VDEC-004 — Selective Glass and Grain | Solid tables, forms, finance, audit and permissions. Selective frost for sidebar, header, dashboard, dialogs, drawers, command palette and toast. Controlled ambient authentication and sales intelligence, subtle background grain and opaque fallbacks. | VREF-009, 023. Glass extends beyond overlays. 15–20 percent is exploratory. Liquid effects are conditional. |
| VDEC-005 — Purposeful Motion and Lucide | CSS for simple interactions, Motion for appropriate component and layout animation, GSAP only when justified, ECharts for chart animation, Lucide icons, mandatory reduced motion. | VREF-010, 016–018, 022. Motion must not delay essential functionality. |
| VDEC-006 — Information Density and ECharts First | Efficient readable operations, premium analytics, meaningful geographic sales flows and accessible alternatives. ECharts First. MapLibre, WebGL, GSAP and 3D require justification and validation. | VREF-001–003, 011–012. Global sales map is a distinctive product capability. |
| VDEC-007 — Interaction Consistency and Accessibility | Consistent themes, English and Persian, RTL and LTR, unified feedback and toast, mobile to ultrawide, WCAG 2.2 AA target, reduced motion and keyboard navigation. | VREF-019–022. Actual conformance remains unverified. |

Supplemental visual research is mandatory in Phases 08 and 12. Phase 08 extends the catalog with focused evidence on materials, typography, dense tables, forms, cards, semantic colors, motion, geographic visualization and feedback. Phase 12 requires rendered screen comparisons.

## Approval package

Review the overall direction and all seven records together. Choosing a stronger accent increases visual differentiation and requires more contrast and category checks. An all-solid material choice removes overlay expression while preserving the approved selective material intent for later evaluation. Inter changes Latin metrics and requires Persian pairing checks. A spacious layout reduces visible rows. Static motion reduces orientation cues. Map-first presentation increases reliance on geographic assets and needs a non-map alternative. The [reference catalog](reference-catalog.md) links the relevant product screenshots, standards and official guidance.

Phase 08 should begin after Product Owner approval. Record any changed direction and its consequences before deriving detailed tokens or component contracts.


## Concept board comparison

| Region | Midnight Glass | Precision Minimal | Ambient Intelligence | Hybrid |
|---|---|---|---|---|
| Shell | Frosted navigation | Solid navigation | Subtle ambient canvas | Solid navigation |
| Main content | Solid data with luminous edges | Flat surface hierarchy | Solid data with accent summaries | Solid hierarchy and selective highlights |
| Overlay | Frosted with bounded blur | Opaque elevation | Opaque with accent edge | Conditional frosted surface with opaque fallback |
| Transition | Gentle material change | Brief state feedback | Meaningful chart transitions | Brief feedback and optional data transitions |
| Light theme | Pale frosted layers | White and slate | Pale gradients outside data | White and slate with bounded accents |

## Decision alternatives for approval

The Product Owner may approve, revise or defer each consequential group. Changing the accent to violet requires new semantic and contrast review. Changing the neutral foundation to warmer gray requires new text and border checks. Inter with Vazirmatn changes font metrics and needs mixed-script review. Solid-only surfaces reduce blur cost and remove expressive overlays. More glass requires fallback and contrast evidence. Omitting grain simplifies rendering. Stronger grain risks readability. Static interactions reduce motion cues. Filled icons require new size and contrast checks. A dark-first theme changes initial presentation. Spacious density reduces rows visible at once. Map-first analytics needs geographic assets and an equivalent table. Accessibility, localization and responsive support remain required under every option.

Relevant evidence includes [Attio records](https://attio.com/help/reference/attio-101/attios-data-model/understanding-records), [Pipedrive pipeline](https://support.pipedrive.com/en/article/pipeline-view), [Carbon tables](https://carbondesignsystem.com/components/data-table/usage/), [Apple materials](https://developer.apple.com/design/human-interface-guidelines/materials), [Lucide](https://lucide.dev/) and [WCAG contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html). The catalog records actual evidence status.

## Phase 08 inputs

Define semantic roles for text, surface, border, focus, action, status and chart series. Specify typography, spacing, density, responsive behavior, theme parity and bidirectional layout. Define material boundaries, accessible motion and feedback behavior. Carry representative record, table, form, board, dashboard and permission cases into component planning. Confirm exact font licenses, browser fallbacks, contrast and rendering cost during implementation. Approval of direction does not authorize implementation or installation.


## domain-visual-strategy


## Business domains and modules

All directions are proposals. Solid surfaces are the default. Intensity describes decoration, density describes information spacing. Motion must respect user preferences. The [module catalog](../product/module-catalog.md) owns scope.

| Domain | Module | Surface and density | Motion, responsive and accessibility priorities |
|---|---|---|---|
| 1 Organization and Access | MOD-01 Authentication | Solid form, bounded ambient background, low intensity | Brief feedback; single column, labeled fields and accessible errors |
| 1 | MOD-14 Users | Solid compact table | Stable rows, responsive details and keyboard selection |
| 1 | MOD-15 Roles & Permissions | Solid dense matrix | Minimal transitions, scroll matrix with row and column labels, explicit grant states |
| 1 | MOD-16 Teams | Solid medium-density records | Expand in place; stack panels and retain headings |
| 2 Customer Management | MOD-03 Contacts | Solid dense table and record | Brief detail disclosure; mobile record view, named actions |
| 2 | MOD-04 Companies | Solid dense table and record | Stable context; stack secondary details, readable relationships |
| 3 Sales Lifecycle | MOD-05 Leads | Solid dense list | Clear qualification feedback, responsive filters and status labels |
| 3 | MOD-06 Deals | Solid records and compact lists | Preserve focus after updates; stack panels and label values |
| 3 | MOD-07 Sales Pipeline | Solid board cards, medium density | Controlled card movement; list and keyboard alternatives to drag, labeled stages |
| 4 Commercial Management | MOD-08 Products & Services | Solid dense catalog | Minimal motion; retain units, currency and accessible table headers |
| 4 | MOD-09 Quotes | Solid forms and documents | Explicit validation, responsive summaries, clear totals |
| 4 | MOD-10 Orders | Solid records and tables | Stable status updates, legible currency and history |
| 5 Productivity and Collaboration | MOD-11 Tasks & Activities | Solid lists, medium density | Brief completion feedback, preserve focus and text status |
| 5 | MOD-12 Calendar | Solid calendar and agenda | Short date transitions, agenda alternative and explicit dates |
| 6 Sales Intelligence | MOD-02 Dashboard & Intelligence | Solid charts, bounded ambient highlights, medium density | Purposeful data updates; stacked widgets, table alternatives and units |
| 6 | MOD-13 Reports & Analytics | Solid charts and tables | No continuous animation, responsive filters, labeled series |
| 7 Notifications and Auditability | MOD-17 Notifications | Solid list, selective transient overlay | Brief arrival, readable timestamps, accessible announcements |
| 7 | MOD-18 Audit Logs | Solid dense table | No row motion; scroll with headers, preserve chronology and focus |
| 8 Settings and Global Utilities | MOD-19 Settings | Solid grouped forms | Brief disclosure, single-column narrow layout and field errors |
| 8 | MOD-20 Profile | Solid medium-density form | Immediate feedback, readable labels and focus |
| 8 | MOD-21 Global Utilities | Solid or bounded frosted command overlay | Interruptible opening, keyboard focus and escape, opaque fallback |
| 8 | MOD-22 Import & Export | Solid workflow and progress | Announce progress, stack steps, expose errors and results |

## Page families

All families support Light and Dark semantic roles, System preference, Persian RTL and English LTR. Accent blue denotes primary actions. Status colors have labels. Grain is excluded from data and reading surfaces.

| Family | Surface and intensity | Density and motion | Narrow layout and access |
|---|---|---|---|
| Authentication | Solid form, ambient background, medium | Spacious, brief validation | Single column, labels and focus |
| Dashboard | Solid widgets, bounded accent, medium | Medium, data updates | Stack widgets, units and data alternatives |
| List and table | Solid, low | Compact, stable rows | Filter disclosure, controlled overflow |
| Record detail | Solid, low | Medium, brief disclosure | Stack sections, logical headings |
| Form and wizard | Solid, low | Medium, field feedback | Single column, error summary and field links |
| Pipeline board | Solid cards, medium | Compact, controlled movement | List alternative, keyboard movement |
| Calendar | Solid, low | Medium, date change | Agenda alternative and clear dates |
| Report and chart | Solid plot with selective highlights, medium | Medium, optional data transitions | Accessible table, labels and units |
| Commercial document | Solid, low | Medium, minimal motion | Readable totals and document structure |
| Permission matrix | Solid, low | Dense, stable | Labeled scrolling region, explicit states |
| Audit and notification | Solid, low | Compact, restrained arrival | Semantic time and status labels |
| Settings and profile | Solid, low | Medium, brief disclosure | Stack groups with stable headings |
| Import and export | Solid, low | Medium, progress feedback | Step headings and error summaries |
| Dialog, drawer and command | Solid or bounded frosted overlay, medium | Medium, interruptible | Focus containment, escape, opaque fallback |
| Empty and onboarding | Bounded ambient decoration, medium | Spacious, restrained motion | Decorative content hidden from assistive technology |

## Feedback and Toast

Use shared success, information, warning and error roles with an icon, title and useful message. Place feedback consistently in logical screen positions and preserve reading order. Prefer inline errors for fields and persistent messages for actions requiring a response. Avoid automatic dismissal for critical information. Announce appropriate messages without stealing focus. Action buttons need explicit labels and keyboard access. Queue or group repetitive notifications and test localization and reduced motion.

## Component consistency

Buttons share hierarchy and focus treatment. Inputs, selects, checkboxes and switches share label, help and error placement. Tables, pagination, filters and toolbars share state indicators. Cards, badges and tabs use consistent borders and semantic roles. Dialogs, drawers, menus, tooltips and command surfaces share focus behavior and layering. Charts, maps, timelines, progress indicators and empty states follow the same typography, status language and theme roles. Component APIs and precise tokens remain Phase 08 work.

## Responsive and inclusive behavior

Use logical alignment and spacing. At mobile widths prioritize primary actions and progressive disclosure. At desktop widths use stable navigation and optional detail panels. On ultrawide screens constrain reading widths and use additional space for related information. Preserve keyboard order and visible focus. Use accessible names, semantic headings, explicit errors and non-color status cues. Isolate email addresses, IDs and mixed-direction numbers. Verify zoom, text resizing, long Persian strings and localized dates. System theme follows the operating system until the user chooses a preference. Test every state in both themes and directions.

## Data visualization

Prioritize KPI meaning, units, timeframe and comparison context. Use lines for trends, bars for comparisons and direct labels where practical. Geographic sales intelligence should provide a ranked table alternative, geographic scope and metric definitions. Avoid decorative map motion and preserve data access without color. Map assets, boundaries and licensing require review. No map interaction or chart accessibility has been tested.

## Surface usage

Solid surfaces carry data, forms, financial records, audit logs and permission matrices. Frosted navigation, dialogs and floating controls are conditional on contrast and an opaque fallback. Liquid-glass-inspired highlights and grain remain decorative and bounded. Static texture or a lightweight local image may be evaluated against SVG noise and CSS techniques in a later phase. Measure stacking, scrolling, mobile cost and theme behavior. Avoid animated noise, nested blur, glow around every control and texture behind text.

## Anti-patterns

| Avoid | Consequence | Alternative |
|---|---|---|
| Glass behind dense tables | Variable contrast and rendering cost | Solid rows |
| Color-only statuses | Meaning lost for some users | Text and icon |
| Oversized cards for every record | Reduced scan density | Compact table |
| Hidden primary actions | Slower task completion | Labeled toolbar |
| Drag-only movement | Keyboard exclusion | Move controls |
| Motion blocking navigation | Delayed work | Immediate content |
| Map as sole data source | Limited comparison and access | Ranked table |
| Hardcoded left and right | Broken RTL | Logical properties |
| Unbounded desktop line lengths | Difficult reading | Constrained content |
| Transient critical errors | Lost recovery information | Persistent inline feedback |
| Animated noise or gradients | Distraction and cost | Static bounded decoration |
| Unlabeled icons | Ambiguous actions | Labels and accessible names |
| Fixed widths for translated text | Truncation | Flexible layout |
| Inconsistent themes | Missing states | Shared semantic roles |
| Decorative chart colors | Confused comparisons | Labels and consistent series |
| Reordering focus visually only | Disorienting keyboard flow | Match document order |
| Hidden permission context | Unsafe interpretation | Explicit scope and state |
| Persistent full-screen blur | Performance risk | Bounded opaque overlay |
| Unexplained numerical changes | Misread metrics | Units, dates and comparison labels |


## reference-catalog


Access date for entries below is 2026-12-27. Links are public sources. Screenshots are vendor-published examples, not independent observations of live product behavior. Documentation page inspection and screenshot inspection are distinguished. No asset is licensed for reuse by virtue of inspection.

| ID | Source and URL | Type, theme and evidence | Strength, limitation and CRM application |
|---|---|---|---|
| VREF-001 | [Attio records](https://attio.com/help/reference/attio-101/attios-data-model/understanding-records) · [image](https://a.storyblok.com/f/234930/1829x1067/6aed6cc3ee/full-record-page-overview.png) | Official screenshot inspected, light record | Properties on the left and activity on the right create clear hierarchy. Dense metadata may truncate. Use a record header and activity area; validate keyboard navigation and long values. |
| VREF-002 | [HubSpot records](https://knowledge.hubspot.com/records/work-with-records) · [image](https://knowledge.hubspot.com/hs-fs/hubfs/Knowledge_Base_2023-24-25/KB-Records/Record%20Pages/contact-pro-ent-left-sidebar.png) | Official screenshot inspected, light sidebar | Labeled action icons and key information aid scanning. Narrow labels truncate. Use text labels and test accessible names and responsive layout. |
| VREF-003 | [Pipedrive pipeline](https://support.pipedrive.com/en/article/pipeline-view) · [image](https://kb-cms.pipedriveassets.com/pv2.1.png) | Official screenshot inspected, light board | Stage headings, totals and cards establish progression. Horizontal space is costly. Provide list and keyboard movement alternatives. |
| VREF-004 | [Linear board layout](https://linear.app/docs/board-layout) | Official documentation page visually inspected, dark illustration | Compact columns and navigation support orientation. Illustration does not demonstrate keyboard behavior. Adapt hierarchy rather than styling. |
| VREF-005 | [Linear start guide](https://linear.app/docs/start-guide) | Official documentation page visually inspected, dark | Stable navigation and concise hierarchy are useful. Documentation is not the application. Test density with real content. |
| VREF-006 | [Stripe dashboard](https://docs.stripe.com/dashboard) | Official documentation inspected, text evidence | Account and dashboard concepts inform context selection. Text cannot establish visual appearance. Make active organization explicit. |
| VREF-007 | [Carbon data table](https://carbondesignsystem.com/components/data-table/usage/) | Official documentation page visually inspected, light, cookie banner | Systematic table guidance supports consistent controls. Banner limited above-fold visual evidence. Validate selection and sort semantics. |
| VREF-008 | [Carbon](https://carbondesignsystem.com/) | Official documentation page visually inspected, light illustrations | Consistent spacing and visual language support reuse. Homepage imagery is editorial. Use systematic hierarchy in components. |
| VREF-009 | [Apple materials](https://developer.apple.com/design/human-interface-guidelines/materials) | Official guidance page visually inspected, dark | Material guidance informs layering. Native platform treatment is not a web guarantee. Use opaque fallback and test contrast. |
| VREF-010 | [Apple motion](https://developer.apple.com/design/human-interface-guidelines/motion) | Official guidance page visually inspected, hero illustration | Motion can explain transitions. Hero is static evidence. Respect reduced motion and avoid blocking input. |
| VREF-011 | [ECharts examples](https://echarts.apache.org/examples/en/index.html) | Official gallery page visually inspected | Chart variety supports selecting an appropriate encoding. Gallery does not prove accessibility. Provide data tables and labels. |
| VREF-012 | [ECharts options](https://echarts.apache.org/en/option.html) | Official documentation inspected, text evidence | Options inform chart feasibility. Configuration complexity and rendering require testing. Avoid relying on color alone. |
| VREF-013 | [Geist](https://vercel.com/font) · [license](https://github.com/vercel/geist-font/blob/main/OFL.txt) | Official specimen visually inspected, license text source | Latin specimen supports a restrained interface. Persian coverage is unverified. Pair with a Persian family and verify metrics and license at the selected revision. |
| VREF-014 | [Vazirmatn specimen](https://fonts.google.com/specimen/Vazirmatn) · [license](https://github.com/rastikerdar/vazirmatn/blob/master/OFL.txt) | Specimen visually inspected, license text source | Persian letterforms provide a candidate for bilingual reading. Specimen is not a dense CRM test. Check shaping and font loading. |
| VREF-015 | [Inter license](https://github.com/rsms/inter/blob/master/LICENSE.txt) | Official repository text evidence | Alternative Latin interface family. No visual comparison performed here. Verify selected files and language coverage. |
| VREF-016 | [Lucide](https://lucide.dev/) · [license](https://github.com/lucide-icons/lucide/blob/main/LICENSE) | Official icon site visually inspected | Consistent line treatment supports navigation. Similar shapes need labels. Check stroke and direction at small sizes. |
| VREF-017 | [Motion for React](https://motion.dev/docs/react) | Official documentation text evidence | Declarative motion may support transitions. Runtime cost untested. Prefer CSS for simple states and respect reduced motion. |
| VREF-018 | [GSAP](https://gsap.com/docs/v3/) | Official documentation text evidence | Advanced timelines offer expressive control. Additional complexity needs justification. Avoid for routine data interaction. |
| VREF-019 | [WCAG contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) | W3C guidance page visually inspected | Numeric contrast criteria support review. Static ratios omit interaction and compositing. Test actual rendered states. |
| VREF-020 | [WCAG reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html) | W3C text evidence | Reflow guidance informs narrow screens. Two-dimensional exceptions need care. Test zoom and horizontal scrolling. |
| VREF-021 | [CSS logical properties](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_logical_properties_and_values) | MDN text evidence | Direction-aware properties support RTL and LTR. Mixed text needs additional handling. Test both directions. |
| VREF-022 | [Reduced motion](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion) | MDN text evidence | User preference informs motion reduction. JavaScript animations also need handling. Verify all interaction classes. |
| VREF-023 | [Backdrop filter](https://developer.mozilla.org/en-US/docs/Web/CSS/backdrop-filter) | MDN text evidence | Filtering supports limited translucent overlays. Browser and compositing costs vary. Supply an opaque fallback. |
| VREF-024 | [Next.js font](https://nextjs.org/docs/app/api-reference/components/font) | Official framework text evidence | Local font integration is a candidate. Build and network behavior depend on installed version. Validate local assets and fallback metrics. |
| VREF-025 | [next-intl](https://next-intl.dev/docs) | Official library text evidence | Locale-aware formatting is a candidate. Calendar and policy details need separate validation. Preserve direction and translation coverage. |
| VREF-026 | [Material 3](https://m3.material.io/) | Official design guidance text evidence | Semantic roles offer a comparison framework. Default appearance is not the intended identity. Adapt roles selectively. |
| VREF-027 | [Fluent 2](https://fluent2.microsoft.design/) | Official design guidance text evidence | Enterprise hierarchy informs consistency. Platform conventions differ. Validate web implementation independently. |
| VREF-028 | [Attio table views](https://attio.com/help/reference/managing-your-data/views/create-and-manage-table-views) | Official documentation text evidence | View configuration informs saved filters and sorts. Text does not establish table visuals. Test permission scope and keyboard controls. |
| VREF-029 | [Attio product URL](https://attio.com/product) | Inaccessible in inspected session | No visual or functional conclusions. Use the record screenshot and documentation instead. |
| VREF-030 | [ECharts geographic editor](https://echarts.apache.org/examples/en/editor.html?c=geo-lines) | Partially verified page, no rendered chart | Editor was visible without a rendered map. Geographic visualization remains a conceptual proposal. Verify map assets, licensing and non-map alternatives. |

## Interpretation

The product screenshots are static official examples. Documentation screenshots show documentation pages or illustrations, with no inference about production interactions. Text-only entries support conceptual guidance and license investigation. License files must be checked for the exact release and assets before use. No paid resources or private interfaces were accessed.

## Phase 08 supplemental research

Accessed 2026-12-27. This focused pass extends the existing catalog. Visually inspected entries are rendered documentation pages, with remote fonts disabled, rather than live CRM screens. The Carbon table capture was blank and the Apple motion capture did not provide usable visual evidence. Their guidance is covered by prior entries. No private design files were accessed.

| ID | Source and URL | Evidence | Finding and limitation |
|---|---|---|---|
| VREF-031 | [Tailwind theme](https://tailwindcss.com/docs/theme) | Visually inspected, docs v4.3 | Dark documentation shows variable names and utility examples. Expose a narrow semantic mapping. Rendering behavior remains untested. |
| VREF-032 | [W3C focus appearance](https://www.w3.org/WAI/WCAG22/Understanding/focus-appearance.html) | Visually inspected, light guidance | The page illustrates focus area and contrast criteria. Its criterion is AAA. Use it as a stronger design target with AA focus requirements. |
| VREF-033 | [Apple materials](https://developer.apple.com/design/human-interface-guidelines/materials) | Visually inspected, dark guidance | A prominent material illustration accompanies layering guidance. Native examples do not establish web blur performance. |
| VREF-034 | [ECharts gallery](https://echarts.apache.org/examples/en/index.html) | Visually inspected, light gallery | Multiple chart previews show labels and series treatments. Gallery density and color alone do not ensure accessibility. |
| VREF-035 | [Carbon notifications](https://www.carbondesignsystem.com/building-blocks/core/patterns/notifications) | Visually inspected, light guidance | The page separates notification guidance from overview content. Use consistent feedback hierarchy. This is documentation imagery. |
| VREF-036 | [DTCG format 2025.10](https://www.designtokens.org/tr/2025.10/format/) | Official text | Community Group report describes interchange format. Evaluate types and references before export. |
| VREF-037 | [Figma variables](https://help.figma.com/hc/en-us/articles/14506821864087-Overview-of-variables-collections-and-modes) | Official text | Collections and modes can mirror themes. Plan limits vary. No Figma file inspected. |
| VREF-038 | [Figma modes](https://help.figma.com/hc/en-us/articles/15343816063383-Modes-for-variables/) | Official text | Modes hold context-specific values. System preference needs resolution in the application. |
| VREF-039 | [CSS custom properties](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascading_variables/Using_custom_properties) | MDN text | Cascading values support theme scopes. Check portal inheritance. |
| VREF-040 | [Radix styling](https://www.radix-ui.com/primitives/docs/guides/styling) | Official text | Primitives allow styling ownership. Verify focus and state attributes in integration. |
| VREF-041 | [shadcn theming](https://ui.shadcn.com/docs/theming) | Official text | Semantic CSS variables inform selective adoption. Adapt names to CRM ownership. |
| VREF-042 | [Tailwind dark mode](https://tailwindcss.com/docs/dark-mode) | Official text v4.3 | Selector-based theme approaches are available. Evaluate server initialization. |
| VREF-043 | [Container queries](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_containment/Container_queries) | MDN text | Components can respond to available space. Verify supported browsers. |
| VREF-044 | [WCAG quick reference](https://www.w3.org/WAI/WCAG22/quickref/) | Official text | WCAG 2.2 criteria guide measurable targets. Test actual interfaces later. |
| VREF-045 | [Target size minimum](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) | Official text | AA minimum includes exceptions. Adopt larger touch targets where feasible. |
| VREF-046 | [Reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html) | Official text | Two-dimensional content may qualify for exceptions. Test narrow layouts. |
| VREF-047 | [Motion transitions](https://motion.dev/docs/react-transitions) | Official text | Spring and tween parameters differ. Validate the selected engine. |
| VREF-048 | [CSS animation](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/animation) | MDN text | Keyframes support bounded effects. Reduced motion requires separate handling. |
| VREF-049 | [ECharts accessibility](https://echarts.apache.org/handbook/en/best-practices/aria/) | Official text | ARIA support can supplement accessible tables. Test screen reader output. |
| VREF-050 | [Next font](https://nextjs.org/docs/app/api-reference/components/font) | Official text | Local font integration is a candidate. Validate installed version and loading. |
| VREF-051 | [Lucide guide](https://lucide.dev/guide/) | Official text | Consistent SVG icon conventions support selective imports. Verify package and license at adoption. |
| VREF-052 | [Reduced motion](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion) | MDN text | System preference can inform CSS and JS alternatives. Verify chart and gesture paths. |

This pass adds 22 catalog entries, including five visually inspected documentation pages and seventeen text-only entries. Repeated URLs are new phase inspections of existing sources, not unique products. No new product-interface screenshot was validated. Phase 12 must compare rendered representative screens in both themes and languages, including dense tables, forms, dashboard, maps, feedback and material variants.

## Additional Phase 08 text sources

| ID | Source and URL | Evidence | Finding and limitation |
|---|---|---|---|
| VREF-053 | [Vazirmatn repository](https://github.com/rastikerdar/vazirmatn) | Official text | The README identifies OFL-1.1 and describes Latin glyph sourcing. Evaluate script pairing and exact release licensing. |
| VREF-054 | [Geist repository](https://github.com/vercel/geist-font) | Official text | Repository provides font distribution and license information. Verify selected files and metrics. |
| VREF-055 | [Carbon forms](https://www.carbondesignsystem.com/building-blocks/core/components/form/guidelines) | Official text | Form guidance informs labels, grouping and errors. The attempted Carbon table screenshot was blank. |
| VREF-056 | [Carbon color](https://www.carbondesignsystem.com/building-blocks/foundations/color/overview) | Official text | Semantic color guidance informs stable roles. Actual theme combinations require rendered validation. |

The four additional entries were accessed 2026-12-27. Phase 08 totals 26 entries, five visually inspected documentation pages and 21 text-only entries. No new rendered product screens were validated. Glass and grain in the CRM, Persian mixed-script density, theme parity and real feedback and map behavior remain evidence gaps for Phase 12. The official material illustration, chart gallery and notification guidance inform concepts, with browser rendering and interaction still untested.

## Permanent priority reference — Supply by Oversight

| ID | Source | Evidence |
|---|---|---|
| VREF-057 | [Supply component catalog](https://supply.madebyoversight.com/components) | Public catalog and component descriptions inspected |
| VREF-058 | [Supply terms](https://supply.madebyoversight.com/terms) | Public terms inspected |

Accessed 2026-12-27. Supply is a Product Owner approved priority reference for visual and interaction research. The public listing identifies 30 free items among 300, with account access required to copy. Individual public descriptions are available. No source was obtained or reviewed. The catalog describes themes and React compatibility; runtime behavior remains unverified.

The Supply terms govern use. The terms describe one project per item without Lifetime, modification within that project, restrictions on redistribution and preview recreation, and separate account conditions. Free does not mean open source. Verify the current terms and specific rights before any source adoption. Public repositories and shared source redistribution require separate rights review. No account, restricted source or Pro access was used.

Use the reference in Phases 09, 10, 11, 12, 14, 16, 18, 19 and 20. Prioritize relevant analytics, progress, feedback, controls and timelines. Phase 09 component architecture owns the per-item audit. CRM architecture, security, accessibility, localization and performance remain authoritative.

## Component research handoff

The [Supply audit](../component-architecture/supply-audit.md) records the current free catalog, proposed uses and source restrictions. The permanent reference remains VREF-057 and VREF-058.

## Page composition research handoff

The [supplementary research](../page-architecture/research-and-supply.md) maps public Supply descriptions and technical documentation to page contracts. Supply remains a permanent priority reference. Licensed visual and interaction comparisons remain Phase 12 work. Existing source and redistribution restrictions apply.

## Phase 12.0 evidence handoff

The [supplementary Supply review](../page-architecture/research-and-supply.md) records public textual evidence and limitations. Supply remains a permanent priority reference. Rendered and interactive review remains Phase 12.1 work under the existing licensing restrictions.


## visual-research


## Method and scope

Research date 2026-12-27. Public product screenshots, documentation pages and standards were examined separately. A screenshot is a static vendor example and does not establish interaction behavior. Documentation text supports guidance, with visual observations limited to pages actually viewed. No protected assets are copied into this repository. See the [catalog](reference-catalog.md) for links and inspection status.

## Research domains

| Domain | Finding and application | Limits and follow-up |
|---|---|---|
| A — Visual identity | Establish restrained, recognizable enterprise hierarchy with consistent surfaces and a selective blue accent. | The hybrid direction was subsequently approved at direction level. |
| B — Competitive references | Attio separates attributes and activity, HubSpot labels actions, Pipedrive groups deals by stage. Carbon and Linear show systematic documentation hierarchy. | Static examples cannot establish interaction behavior or speed. |
| C — Color | Use neutral surfaces and semantic status colors with text labels. Separate categorical chart colors from status colors. | Candidate colors require context-specific contrast checks. |
| D — Typography | Geist and Vazirmatn specimens suggest a bilingual pairing. Test mixed scripts, digits and dense labels together. | Specimens do not establish matched metrics or loading. |
| E — Surfaces and materials | Apple guidance informs selective layering. Prefer solid reading surfaces and limited translucent overlays. Grain belongs in decorative areas. | Browser support and contrast over changing backgrounds require validation. |
| F — Layout and density | Carbon table guidance and Linear board illustrations suggest stable navigation, clear headers and compact repeated rows. | Test selection, overflow and real content density. |
| G — Iconography | Lucide examples use consistent line icons. Pair ambiguous actions with text and provide accessible names. | Check optical consistency at target sizes and license on the selected release. |
| H — Motion | Apple motion guidance supports transitions that explain changes. CSS reduced-motion preferences inform alternative behavior. | No timing or browser performance was measured. |
| I — Data visualization | ECharts gallery shows chart variety. Pair KPIs with time ranges, units and data alternatives. Maps should support comparison with a table. | The geographic editor displayed no rendered chart in the inspected session. Map assets and rendering remain unverified. |
| J — Themes | Use shared semantic roles for light and dark surfaces. System preference is the initial default. | Verify actual foreground, border and focus contrast in both themes. |
| K — Localization | CSS logical properties support direction-aware layout. Persian requires RTL flow and isolation of mixed-direction values. | Validate actual strings, dates and numerical formats with product policy. |
| L — Responsive design | Reflow secondary content and use controlled horizontal overflow for genuinely two-dimensional data. | Validate zoom, keyboard access and small-screen workflows. |
| M — Accessibility | WCAG contrast guidance sets text thresholds. Preserve visible focus, semantic labels and non-color status cues. | Static ratios do not establish conformance. |
| N — Art direction concepts | Compare Midnight Glass, Precision Minimal and Ambient Intelligence with a restrained hybrid. | Ratings are design judgments pending review and usability testing. |

## Material and motion boundaries

Solid surfaces are the default for tables, forms and records. Frosted surfaces can distinguish transient overlays if an opaque fallback preserves contrast. Glassmorphism and liquid-glass-inspired effects are exploratory decoration for nonessential areas, with no distorted text or moving data backgrounds. Grain and noise should remain outside reading areas. Ambient gradients may be used sparingly in onboarding or empty states.

Use brief, functional transitions for feedback, expansion and focus changes. Layout movement should preserve orientation. Page transitions should avoid delaying navigation. Data transitions must preserve meaning and expose final values without waiting. Respect reduced motion and avoid continuous decoration. Timing, rendering cost and compatibility require later tests.

## Theme and internationalization

Light and dark themes share semantic roles and component hierarchy. System preference is the initial default, subject to an explicit user choice. Persian uses RTL and English LTR. Use logical spacing and alignment, isolate email addresses, identifiers and numbers where necessary, and mirror only directional icons. Validate keyboard order, focus, reflow, text enlargement and accessible names in both languages.

## Exploratory contrast

Values are candidate sRGB pairs, calculated using WCAG relative luminance and (lighter + 0.05)/(darker + 0.05). Ratios are rounded. These pairs do not cover all states, transparency or actual rendered components.

| Foreground | Background | Ratio | Intended use |
|---|---|---:|---|
| #F8FAFC | #0F172A | 17.06:1 | Dark primary text |
| #0F172A | #FFFFFF | 17.85:1 | Light primary text |
| #94A3B8 | #0F172A | 6.96:1 | Dark secondary text |
| #475569 | #FFFFFF | 7.58:1 | Light secondary text |
| #FFFFFF | #2563EB | 5.17:1 | Blue action text |
| #FFFFFF | #16A34A | 3.30:1 | Insufficient for normal text |
| #FFFFFF | #DC2626 | 4.83:1 | Destructive action text |

WCAG AA generally requires 4.5:1 for normal text and 3:1 for large text. Test non-text contrast, focus indicators, hover, disabled states and composited surfaces separately. White on the candidate green needs a darker background or a different foreground.

## Layout and information hierarchy

Use a stable application shell with collapsible navigation, context header, page title, action toolbar and main content. Breadcrumbs support deeper record paths. Secondary panels and drawers preserve the list context when space permits. Tables favor compact rows, aligned numbers, explicit sort indicators and visible selection scope. Use cards for summaries and boards. Forms group fields with labels, help and error text. Maintain logical reading order when panels collapse.

## Typography evaluation

Geist is a Latin candidate with variable font delivery. Inter is an alternative with extensive Latin interface use. Vazirmatn provides Persian glyphs and is a candidate for bilingual reading. Check the exact release for weights, variable axes, numeral features and WOFF2 assets. Evaluate tabular numerals for KPIs, prices and table cells. Verify currency signs, dates, tooltips, errors, long Persian text and mixed identifiers. Compare headings, body text and form labels at actual densities. Local hosting reduces runtime network dependence and requires license notices, subset review and fallback metrics. Next.js local font integration remains subject to installed-version validation. No fonts were downloaded or installed.

## Surface usage

| Surface | Solid | Selective frost | Ambient decoration |
|---|---|---|---|
| Tables, audit and permissions | Required | Avoid | Avoid |
| Forms and commercial documents | Required | Avoid behind content | Avoid |
| Record details and boards | Default | Optional transient controls | Avoid behind data |
| Dialogs, drawers and command surfaces | Opaque fallback | Conditional on contrast and focus | Avoid |
| Dashboard and geographic intelligence | Charts and data | Optional floating controls | Bounded background only |
| Authentication and onboarding | Form and text | Optional overlay | Bounded gradients and subtle static grain |

Static textures and lightweight local images can reduce repeated rendering work. SVG noise and CSS-compatible techniques need browser and mobile cost review. Inner highlights, borders and shadows may separate surfaces with less cost than blur. Test stacking contexts, light and dark contrast and reduced-transparency preferences where available. Avoid animated noise.

## Motion and data

Micro-interactions should clarify hover, focus and action acknowledgment. Component transitions may explain disclosure. Layout motion should preserve position and focus. Page motion should not delay content. Data motion should show meaningful change and allow immediate access to the final value. Respect reduced motion in CSS and JavaScript. Prefer simple transitions and evaluate rendering cost before adding a motion dependency.

Dashboard hierarchy starts with metric, unit, period and comparison. Use line charts for trends and bars for comparisons. Geographic sales intelligence needs defined geographic scope, a metric and accessible ranked data. Map projection, boundary licensing, missing regions and time filters require later review. Never infer measured performance from public examples.

## Feasibility and deferred checks

Semantic surfaces, responsive grids, logical CSS, named controls and non-color status labels are conceptually supported by the referenced guidance. Frosted overlays, backdrop filters, animated layouts, chart libraries and map assets are conditional. Check browser fallbacks, stacking, contrast, keyboard focus, rendering budgets and bundle impact in later phases. The existing font, cache, calendar and security risks remain open. No runtime, browser compatibility, performance or accessibility conformance tests were executed in this phase.


## Additional contrast checks

White on exploratory blue #3B82F6 is 3.68:1, green #22C55E is 2.28:1, amber #F59E0B is 2.15:1 and red #EF4444 is 3.76:1. None meets 4.5:1 for normal text. Use a darker fill or a verified dark foreground. These calculations use opaque sRGB colors and do not establish compliance for rendered states. Check composited overlays, focus, icons and charts separately.

## Technical feasibility review

| Proposal | Assessment | Evidence and validation |
|---|---|---|
| Solid semantic surfaces and logical layouts | Conceptually supported | CSS logical properties and design guidance. Test actual direction, focus and reflow. |
| Local font pairing | Conditional | Framework and font documentation. Verify selected assets, licenses, shaping, fallback and loading. |
| Frosted overlays | Conditional | Backdrop filtering depends on browser and stacking. Check opaque fallback and composited contrast. |
| Grain and liquid highlights | Conditional | Decorative hypothesis. Review static texture cost and readability on mobile. |
| Chart and map views | Conditional | ECharts gallery and options inform possible representations. Verify data accuracy, map licensing, accessibility and performance. |
| Motion | Conditional | CSS preference guidance supports reduction. Check interruption, focus and JavaScript behavior. |

No library, integration, browser matrix, accessibility conformance or performance benchmark was executed. No exact component tokens, CSS or executable prototype were produced.
