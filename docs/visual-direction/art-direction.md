# Art direction — approved visual direction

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

Solid surfaces carry all tables, forms, records and reading. Frosted overlays may separate menus and dialogs where the background is bounded. An exploratory 15–20 percent opacity preference applies only to selected glass treatments and may need a solid overlay for readability. Glassmorphism and liquid-glass-inspired refraction remain decorative options for nonessential highlights, with no distorted text or interactive data. Subtle grain or noise can appear in bounded onboarding or empty-state decoration. Ambient gradients stay outside reading surfaces. Provide opaque fallbacks and avoid layered blur across scrolling data.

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

Use Precision Minimal for the shared foundation, Midnight Glass for bounded transient overlays and Ambient Intelligence for selected analytical highlights. Keep one navigation structure, typography system, spacing rhythm and semantic color vocabulary. Permit stronger visual expression in onboarding and insight summaries. Keep forms, tables, alerts and financial values solid and legible. The combination requires explicit boundaries and review to prevent inconsistent surfaces. The recommendation is pending Product Owner approval.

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
