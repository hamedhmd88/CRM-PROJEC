# Typography, layout and density

## Typography

Geist is the English family, Vazirmatn the Persian family. Inter is the conditional Latin alternative. Prefer local assets after reviewing licenses and exact versions. Evaluate next/font/local, fallback metrics, font-display and synthesis. No font files were obtained. Use system sans-serif fallbacks and an explicit monospace system stack for technical identifiers where useful. Check variable weight support on the selected files. Preserve glyph shaping and avoid Latin tracking on Persian text.

The proposed scale uses rem at the default 16px root. Line heights are rem. Weights between common static cuts require variable font verification. English tracking is in em. Persian tracking is zero throughout. Persian line heights may increase after rendered review. All roles scale with user text preferences.

## Primitive typography registry

| Token | Value |
|---|---|
| `font.family.english` | Geist, system sans-serif |
| `font.family.persian` | Vazirmatn, system sans-serif |
| `font.family.mono` | System monospace |
| `font.size.xs` | 0.75rem |
| `font.size.sm` | 0.875rem |
| `font.size.base` | 1rem |
| `font.size.md` | 1.125rem |
| `font.size.lg` | 1.25rem |
| `font.size.xl` | 1.5rem |
| `font.size.2xl` | 2rem |
| `font.size.3xl` | 2.25rem |
| `font.size.4xl` | 2.5rem |
| `font.weight.400` | 400 |
| `font.weight.500` | 500 |
| `font.weight.600` | 600 |
| `font.weight.650` | 650 |
| `font.weight.700` | 700 |
| `font.line.18` | 1.125rem |
| `font.line.22` | 1.375rem |
| `font.line.24` | 1.5rem |
| `font.line.26` | 1.625rem |
| `font.line.28` | 1.75rem |
| `font.line.32` | 2rem |
| `font.line.40` | 2.5rem |
| `font.line.44` | 2.75rem |
| `font.line.48` | 3rem |
| `font.tracking.tight` | -0.02em |
| `font.tracking.close` | -0.015em |
| `font.tracking.slight` | -0.01em |
| `font.tracking.normal` | 0em |

## Typography role mappings

| Token | Size | Weight | Line height | English tracking | Use |
|---|---|---|---|---|---|
| `type.display` | `font.size.4xl` | `font.weight.700` | `font.line.48` | `font.tracking.tight` | Onboarding and insight headline |
| `type.page-title` | `font.size.2xl` | `font.weight.700` | `font.line.40` | `font.tracking.close` | Page heading |
| `type.section` | `font.size.xl` | `font.weight.650` | `font.line.32` | `font.tracking.slight` | Section heading |
| `type.subheading` | `font.size.lg` | `font.weight.600` | `font.line.28` | `font.tracking.normal` | Subsections |
| `type.card-title` | `font.size.md` | `font.weight.600` | `font.line.26` | `font.tracking.normal` | Cards |
| `type.body` | `font.size.base` | `font.weight.400` | `font.line.24` | `font.tracking.normal` | Forms and reading |
| `type.body-small` | `font.size.sm` | `font.weight.400` | `font.line.22` | `font.tracking.normal` | Secondary text |
| `type.label` | `font.size.sm` | `font.weight.600` | `font.line.22` | `font.tracking.normal` | Form labels |
| `type.caption` | `font.size.xs` | `font.weight.400` | `font.line.18` | `font.tracking.normal` | Supporting metadata |
| `type.table-cell` | `font.size.sm` | `font.weight.400` | `font.line.22` | `font.tracking.normal` | Table cells |
| `type.table-header` | `font.size.sm` | `font.weight.600` | `font.line.22` | `font.tracking.normal` | Table headings |
| `type.badge` | `font.size.xs` | `font.weight.600` | `font.line.18` | `font.tracking.normal` | Status |
| `type.button` | `font.size.sm` | `font.weight.600` | `font.line.22` | `font.tracking.normal` | Controls |
| `type.tooltip` | `font.size.sm` | `font.weight.400` | `font.line.22` | `font.tracking.normal` | Hints |
| `type.toast` | `font.size.sm` | `font.weight.400` | `font.line.22` | `font.tracking.normal` | Feedback body |
| `type.validation` | `font.size.sm` | `font.weight.500` | `font.line.22` | `font.tracking.normal` | Field errors |
| `type.kpi` | `font.size.3xl` | `font.weight.650` | `font.line.44` | `font.tracking.tight` | Metrics |
| `type.financial` | `font.size.base` | `font.weight.600` | `font.line.24` | `font.tracking.normal` | Amounts |
| `type.identifier` | `font.size.sm` | `font.weight.500` | `font.line.22` | `font.tracking.normal` | Codes |

Use font.family.english or font.family.persian by locale. Persian uses normal tracking and may need larger line height after rendered review. Numeric and identifier roles retain the same scale with tabular figures or the optional monospace family where appropriate.

Use tabular numerals for comparable KPIs, prices and table amounts when supported by the selected font. Preserve currency code and precision from product policy. Use logical alignment and isolate identifiers and mixed script runs. Textual specimens include “Revenue / درآمد”, “INV-2048”, “۱۲۳٬۴۵۶” and “123,456”. These are text examples, with no verified font rendering. Wrap long labels and provide access to full values when truncation is necessary.

## Spacing and sizing

The primitive spacing scale uses 4px increments at the default root, expressed in rem. Exceptions support optical alignment and borders.

| Token | Proposed value |
|---|---|
| `space.0` | 0rem |
| `space.1` | 0.25rem |
| `space.2` | 0.5rem |
| `space.3` | 0.75rem |
| `space.4` | 1rem |
| `space.5` | 1.25rem |
| `space.6` | 1.5rem |
| `space.8` | 2rem |
| `space.10` | 2.5rem |
| `space.12` | 3rem |
| `space.16` | 4rem |
| `space.20` | 5rem |
| `space.24` | 6rem |

| Token | Proposed value | Use |
|---|---|---|
| `size.16` | 1rem | Icon or compact visual size |
| `size.20` | 1.25rem | Icon or compact visual size |
| `size.24` | 1.5rem | Icon or compact visual size |
| `size.32` | 2rem | Control or layout dimension |
| `size.36` | 2.25rem | Control or layout dimension |
| `size.40` | 2.5rem | Control or layout dimension |
| `size.44` | 2.75rem | Control or layout dimension |
| `size.48` | 3rem | Control or layout dimension |
| `size.56` | 3.5rem | Control or layout dimension |
| `size.64` | 4rem | Control or layout dimension |

Use space.1 for tightly related details, space.2 for icon gaps, space.3 for compact cell padding, space.4 for standard controls and cards, space.6 for sections and space.8 for page groups. Field groups use space.4 and dashboard widgets space.4 to space.6. Use logical padding and margins. Percentages describe relative containers, rem scales text and spacing, and px suits fine borders.

| Density | Control visual height | Row target | Use |
|---|---|---|---|
| Compact | 2rem | 2.25rem | Desktop tables and toolbars |
| Standard | 2.5rem | 2.75rem | Forms and navigation |
| Comfortable | 3rem | 3rem | Touch and spacious forms |

These are design profiles, without a new user setting. Interactive targets meet at least 24 by 24 CSS px or a WCAG 2.2 exception. Aim for 44 by 44 CSS px on touch. Enlarge hit areas without overlap.

## Layout and breakpoints

Use intrinsic sizing, Flexbox for one-dimensional alignment and Grid for layout. Container queries may respond to a panel's available width. Use logical properties, safe-area insets where needed and fluid spacing bounded by the scale.

| Breakpoint | Width | Foundation |
|---|---:|---|
| Below sm | <600px | Single column, collapsible navigation |
| sm | 600px | Optional two-column short forms |
| md | 768px | Wider content, optional split details |
| lg | 1024px | Persistent sidebar where space permits |
| xl | 1280px | Multi-panel workspace |
| 2xl | 1600px | Bounded wide workspace |

These are proposed CRM thresholds, independent of default Tailwind breakpoints. A detail panel may split when its container has room for both columns. Sidebar width 15–18rem, collapsed rail 4rem, header minimum 3.5rem. Main content padding 1rem on small screens and 1.5–2rem on wider screens. Reading width 65–75 characters. Use a 4-column narrow, 8-column medium and 12-column wide layout with 1–1.5rem gutters. Form grids use one column by default and two when labels fit. Dashboard widgets reflow from one column to a bounded grid.

The page owns vertical scrolling unless a focused overlay or bounded table needs its own scroll region. Sticky headers must leave focused content visible. Horizontal table scrolling retains headers and context. Board and calendar views provide list or agenda alternatives. Long forms retain validation and navigation. Ultrawide screens constrain reading width and use spare space for related panels. Responsive transformations preserve document order and focus.

## Validation widths

Use 320, 390, 600, 768, 820, 1024, 1280, 1440, 1920px and an ultrawide frame. These are validation widths. See the [accessibility matrix](accessibility-localization-and-responsive.md) for expectations.


## R4 proposal

The [R4 visual proposals](r4-visual-proposals.md) record reconstructed values. VR-03 governs visual identity. The Product Owner accepted the native R4.2.1 foundation as partial. Preserve approved contracts and validate implementation in the browser.
