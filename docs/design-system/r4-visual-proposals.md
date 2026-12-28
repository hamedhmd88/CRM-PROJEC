# R4 visual proposals

These reconstructed values and examples are proposals for VR-03. Canonical contracts and approved registry entries remain in their owning documents. Review changes through the design governance process.

## foundations


## Visual identity

[VR-03](../../design/references/REFERENCE-MANIFEST.md) is the sole visual authority. The proposed CRM Project mark uses two interlocking shapes in emerald, with a horizontal wordmark and a compact symbol for the favicon. Maintain clear space of at least one quarter of the symbol width. Use suitable contrast on Light and Dark surfaces. Avoid distortion, decorative effects on the mark, and unapproved variants.

## Ownership

The Design System owns visual values. Shared UI owns interaction primitives. Shared application components compose CRM context. Feature components own domain behavior. Patterns describe recurring interactions and templates organize patterns. Preserve feature-based dependencies, approved permissions, financial integrity and audit requirements.

## Coverage

Foundations cover brand, color, themes, typography, geometry, backgrounds, materials, icons, motion, visualization, localization and accessibility. Representative controls demonstrate their use. Complete component libraries, patterns and product screens follow approval of the foundations.

See the linked specifications in the [index](INDEX.md). The [visual source](../../design/CRM%20Design%20Generator/src/visual-spec.ts) drives local previews and the generator.

## R4.2 brand guidance

The CRM Project name and interlocking symbol are temporary. Use a horizontal symbol and wordmark lockup, with at least half the symbol width as clear space. Proposed minimum symbol size is 24 px. Use the emerald symbol on dark surfaces and a contrasting dark or monochrome treatment on light surfaces. Avoid stretching, rotating, recoloring individual parts or placing the mark over busy content. Persian uses the localized project label with Vazirmatn. Final commercial identity remains open.


## typography-layout-and-density


## Proposed type scale

English uses Geist, Persian uses Vazirmatn. Load weights 400, 500, 600 and 700. Persian adds 2 px line height and uses zero letter spacing. Font fallback is reported by the plugin. Verify installed fonts and actual rendering in Figma Desktop.

| Role | Size px | Line px | Weight | Tracking px |
| --- | --- | --- | --- | --- |
| display | 40 | 48 | 700 | -0.8 |
| page | 32 | 40 | 700 | -0.5 |
| section | 24 | 32 | 600 | -0.3 |
| heading | 20 | 28 | 600 | -0.2 |
| body | 16 | 24 | 400 | 0 |
| label | 14 | 20 | 600 | 0 |
| caption | 12 | 16 | 400 | 0 |
| helper | 12 | 18 | 400 | 0 |
| error | 12 | 18 | 500 | 0 |
| button | 14 | 20 | 600 | 0 |
| input | 14 | 20 | 400 | 0 |
| tableHeader | 12 | 18 | 600 | 0 |
| tableCell | 14 | 20 | 400 | 0 |
| navigation | 14 | 20 | 500 | 0 |
| kpi | 32 | 40 | 700 | -0.5 |
| metric | 24 | 32 | 600 | -0.2 |
| chart | 12 | 16 | 500 | 0 |

## Geometry

| Name | Proposed value |
| --- | --- |
| space | `4, 8, 12, 16, 24, 32, 48, 64` |
| radius | `4, 8, 12, 16, 20, 24` |
| border | `1` |
| focus | `2` |
| icon | `16, 20, 24` |
| stroke | `2` |
| touch | `44` |
| control | `40` |
| tableCompact | `40` |
| tableComfortable | `48` |
| sidebar | `232` |
| rail | `64` |
| header | `64` |
| contentMax | `1600` |
| gutter | `24` |
| grid | `4, 8, 12` |
| breakpoints | `320, 390, 600, 768, 820, 1024, 1280, 1440, 1920` |

Use the spacing scale for padding, margins and gaps. Place navigation at logical start, use 24 px gutters and 4/8/12 columns. Controls are 40 px high with a minimum 44 px touch target. Table row density is 40 or 48 px. Reflow content at the recorded thresholds and test 320 through 1920 px. Use local horizontal scrolling or a record list for dense data.

## R4.2 foundation specimens

The proposed type aliases map dialog and notification titles to heading, heading levels to page/section/heading, body large to body, small text to caption, placeholders to input, and numeric/tabular data to metric/table cell. Chart labels use chart/helper. Persian uses zero tracking and 2 px additional line height in the source styles. Verify actual shaping and installed Geist and Vazirmatn weights in Figma. Font fallbacks are recorded in diagnostics.

Responsive foundation specimens use 4/8/12 columns, 24 px desktop gutters, 16 px mobile padding and 44 px touch targets. Navigation moves to logical start. Controls reflow from two columns to one on mobile. Static specimens and Auto Layout establish design intent. Validate actual application reflow at the recorded widths, including 2560 px ultrawide.

### R4.2 role aliases

| Role | Source type role |
| --- | --- |
| dialogTitle | heading |
| heading1 | page |
| heading2 | section |
| heading3 | heading |
| bodyLarge | body |
| bodySmall | caption |
| placeholder | input |
| notificationTitle | heading |
| notificationDescription | body |
| numeric | metric |
| tabular | tableCell |
| chartAxis | chart |
| chartTooltip | helper |

## R4.2 layout usage

Use the proposed 4, 8, 12, 16, 24, 32, 48 and 64 px spacing scale. Use 16 px card padding, 24 px desktop gutters, 16 px mobile margins and 8–12 px between icon and label. Form groups use 16 px gaps and sections use 32 px. Dialog and drawer content use 24 px padding with a separate action area. Controls use 40 px visual height with at least 44 px touch targets. Table rows use 40 px compact or 48 px comfortable density. Avatars use 24, 32 or 40 px. Sidebar and rail use 232 and 64 px. The header uses 64 px in the proposed R4.2 geometry. These values require approval against existing architecture.

At 320 and 390 px use one content column and a navigation trigger. At 600, 768 and 820 px use a compact rail where space permits. At 1024, 1280, 1440 and 1920 px use the desktop layout with a proposed 1600 px content maximum. At 2560 px center the bounded content. Reflow controls and use local table scrolling or a record list when columns cannot fit. Preserve logical reading order.


## materials-and-iconography


## Proposed materials

| Material | Opacity | Blur px | Border px | Highlight | Inner px | Shadow px | Grain |
| --- | --- | --- | --- | --- | --- | --- | --- |
| solid | 1 | 0 | 1 | 0 | 0 | 0 | 0 |
| frosted | 0.94 | 16 | 1 | 0.18 | 0 | 12 | 0 |
| liquid | 0.88 | 24 | 1 | 0.32 | 2 | 20 | 0.025 |

Solid backs critical data and forms. Frosted supports navigation and overlays. Liquid is reserved for selective highlights. Use a graphite base, broad violet upper illumination and curved teal/emerald edge lighting. Light uses lavender and mint over pale neutral surfaces. CSS should use backdrop-filter with an opaque fallback, restrained edge highlights and optional fine grain. Native samples use editable gradients, blur and shadows where supported. Inner shadows and grain remain proposed CSS details. Reduced transparency and high contrast use opaque surfaces.

## Icons

Lucide 0.468.0 uses a 24-unit viewBox and a 2-unit outline. Render 16, 20 or 24 px; align optical centers and use semantic color wells for status. Keep outline icons consistent, and reserve filled states for approved indicators. Mirror directional arrows in RTL. Source and licenses are included under the plugin assets. SVG paths are converted to editable vectors by the local build.

## R4.2 material review

Solid is the default for dense operational information. Frosted surfaces use a 0.94 tint and 16 px blur in the proposal. Liquid surfaces use 0.88 tint and 24 px blur with stronger edge highlights. Apply opaque fallbacks when transparency is reduced or contrast is insufficient. Native blur, grain and inner highlights need visual review. Browser previews approximate these effects. Lucide paths remain editable and retain their existing license. Mirror directional navigation only. Preserve universal icons.

### R4.2 surface layering

Keep a solid fallback for financial data, audit logs, permissions and sensitive forms. Use frosted tint on navigation and ordinary overlays. Reserve liquid glass for selected highlights and command surfaces. Apply thin borders, subtle top-edge highlights and restrained shadows over the ambient layer. Grain and inner highlights need CSS implementation and native review. Text and controls must retain contrast over the composited backdrop. All icon paths use Lucide geometry with a proposed 2 px stroke at 24 px and proportional scaling at 16 and 20 px.


## motion-system


| Role | Duration ms | Easing |
| --- | --- | --- |
| hover | 120 | cubic-bezier(.2,0,0,1) |
| press | 80 | cubic-bezier(.2,0,0,1) |
| focus | 0 | linear |
| navigation | 180 | cubic-bezier(.2,0,0,1) |
| collapse | 220 | cubic-bezier(.16,1,.3,1) |
| dropdown | 150 | cubic-bezier(.16,1,.3,1) |
| popover | 150 | cubic-bezier(.16,1,.3,1) |
| tooltip | 150 | ease-out |
| modal | 240 | cubic-bezier(.16,1,.3,1) |
| drawer | 240 | cubic-bezier(.16,1,.3,1) |
| toast | 180 | cubic-bezier(.2,0,0,1) |
| loading | 0 | linear |
| skeleton | 0 | linear |
| progress | 480 | cubic-bezier(.16,1,.3,1) |
| chart | 480 | cubic-bezier(.16,1,.3,1) |
| theme | 180 | cubic-bezier(.2,0,0,1) |
| page | 180 | ease-out |
| spring | 0 | optional spring, no overshoot |
| delay | 80 | linear |
| stagger | 24 | linear |
| reduced | 0 | linear |

These timings are original proposals. Focus is immediate. Interrupt and reverse transitions on state changes. Spring is optional and should avoid overshoot. Reduced motion uses immediate state changes, removes stagger and provides static progress labels. Static boards cannot verify playback. Native prototype review remains pending.

## R4.2 handoff

Use immediate focus, 80 ms press, 120 ms hover, 150 ms popover, 180 ms toast and theme, 240 ms dialog/drawer and 480 ms chart/progress proposals. Enter and exit should reverse from the current state when interrupted. Reduced Motion uses immediate state changes. CSS transitions handle simple state changes. Motion can handle coordinated transitions when justified. ECharts owns chart animation. Static states remain available when native prototype linking is unavailable.


## interface-and-visualization-foundations


- **series** — `#A46CFF, #10C5CE, #FFC45A, #7084FF, #00D5A1, #FF638F`
- **sequential** — `#092C39, #006E78, #10C5CE, #B9F5F0`
- **diverging** — `#A82B52, #FF9DB8, #DDE6F4, #56D6D2, #006E78`
- **gradientStart** — `#A46CFF`
- **gradientEnd** — `#7084FF`
- **gridDark** — `#294659`
- **gridLight** — `#D6DDE9`
- **axisDark** — `#AFC4D6`
- **axisLight** — `#495C72`
- **selection** — `#00D5A1`

Use labeled series, explicit units, visible grid and axis labels, and accessible data tables. Selection uses an outline or marker with a label. Tooltips support keyboard focus and remain readable on opaque backing. Loading, empty and error states communicate their status in text. Charts use the solid material and honor reduced motion. Contextual filters retain approved URL state. Feedback uses semantic icons, readable text and independent dismissal. Authentication uses its own layout and approved fields.

## R4.2 examples

Feedback combines a semantic icon, text, surface and border. Toasts include a title, optional description, dismissal and optional action. Progress communicates its value in text. Use synthetic data for specimens. Line and area charts communicate trends, bars compare categories, stacked bars show parts of a total, rings show a bounded goal, heatmaps show intensity, scatter plots show relationships and funnels show stages. Geographic marks represent approved country-level intelligence only. Preserve chronological axes in RTL. Provide labels, units, accessible data tables, loading/empty/error states and reduced-motion behavior. ECharts remains the approved implementation direction.

Supply was reviewed as supplemental interaction research. The public catalog identifies Status Toaster, Notification Stack, Revenue Pulse, Goal Rings, Usage Meters, Upload Queue, Pill Toggles and Activity Timeline. The [license terms](https://supply.madebyoversight.com/terms) restrict unlicensed recreation from previews and redistribution. No source or paid assets were imported. Interactive behavior was not independently exercised. VR-03 remains the sole visual authority.

### Chart selection and accessibility

Use categorical colors for distinct series, sequential ramps for ordered magnitude and diverging ramps around a meaningful midpoint. Reserve semantic colors for positive, negative and unknown states. Selection uses an outline and label, while muted data retains a readable alternative. Avoid color-only distinctions.

Line and multi-series area charts show chronological trends. Bar and horizontal bar charts compare categories. Stacked charts show part-to-whole relationships with a common baseline. Donut and pie charts require a small number of mutually exclusive categories. Goal rings, gauges and radial progress require an explicit bounded scale. Funnels show ordered stages. Scatter charts show paired observations. Radar charts compare normalized dimensions. Treemaps encode hierarchical area. Sankey diagrams show conserved flows. Heatmaps encode intensity with a legend. Country maps and geographic flows use approved country-level metrics and identify missing values explicitly.

Include title, subtitle, unit, axis labels, gridlines, legend, tooltip and selected values where relevant. Supply an accessible data table and keyboard-accessible inspection. Display loading, empty and error states. Preserve chronological direction in Persian. Use synthetic values in design examples. ECharts owns future implementation and reduced-motion behavior. Radar, treemap, Sankey and several other advanced forms remain specification-only pending detailed examples.


## accessibility-localization-and-responsive


Target WCAG 2.2 AA. Normal text needs 4.5:1 contrast, large text 3:1, and meaningful non-text controls 3:1 where applicable. Use a visible 2 px focus ring with separation when needed. Test rendered states and composited backgrounds. Aim for 44 px touch targets. Pair status colors with labels and icons.

Keyboard order follows logical reading order. Restore focus after overlays close. Associate errors with fields and give controls accessible names. Provide chart data tables, text scaling, reflow at 320 px and reduced motion. Dense tables may scroll within a labeled region.

English uses LTR, Geist, Gregorian dates and appropriate English numerals. Persian uses RTL, Vazirmatn, Jalali dates and localized numerals. Place navigation, labels, controls, filters, pagination, breadcrumbs, menus, dialogs, drawers and toasts using logical start and end. Mirror directional icons and preserve LTR isolation for emails, URLs and identifiers. Keep chart data ordering meaningful across languages.

Reflow at 320, 390, 600, 768, 820, 1024, 1280, 1440 and 1920 px. Use mobile navigation, filter sheets and record alternatives when needed. Static previews cannot verify keyboard or assistive technology behavior.

## Local evidence

The isolated [responsive workbench](../../design/CRM%20Design%20Generator/qa/responsive.cjs) produced 36 browser screenshots across the nine recorded widths, both themes and both languages. Direction and horizontal overflow checks passed. Native fonts, keyboard flows and assistive technology remain unverified.

Browser checks also verified search-to-action Tab order and reduced-motion preference in all 36 isolated cases. Native and assistive-technology testing remain pending.

## R4.2 coverage and limits

| Theme | English LTR | Persian RTL |
| --- | --- | --- |
| Dark | Browser specimens and static checks | Browser specimens and static checks |
| Light | Browser specimens and static checks | Browser specimens and static checks |

Use logical start/end for navigation, action placement, overlays and form labels. Isolate email, URLs and identifiers as LTR. Format dates using the active Gregorian/Jalali calendar and localized numbers. Preserve chart chronology. Check focus order, 2 px indicators, 44 px touch targets, text enlargement and reduced motion. Contrast checks cover selected opaque pairs and representative composited surfaces. They do not establish WCAG conformance. Native shaping, keyboard flows and screen-reader testing remain pending.

### R4.2 localization contract

| Element | English | Persian |
| --- | --- | --- |
| Navigation and drawer | Start on the left | Start on the right |
| Header, labels and form actions | Logical start and end | Reverse logical placement |
| Breadcrumb and pagination | Forward arrow points right | Mirror directional arrows |
| Search, status and universal icons | Preserve icon form | Preserve icon form |
| Email, URL and technical ID | LTR | Isolate as LTR |
| Dates and numerals | Gregorian and Latin digits | Jalali where selected, Persian digits |
| Charts and tooltips | Labels follow locale | Localize labels, preserve time order |

Use locale-aware formatting for currency, decimals and percentages. Keep exact monetary values and currency codes. Test long labels, multiline content, zoom and mixed-direction identifiers. Native text alignment alone cannot verify bidirectional isolation or date formatting in the application.
