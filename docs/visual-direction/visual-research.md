# Visual research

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
