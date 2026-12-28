# Tokens and themes

The Phase 16 application registry is src/styles/tokens.css. The registry below preserves the earlier specification for traceability. See [executable foundations](implementation.md) for active identity.

## Authority and representation

This document owns the canonical color primitive and semantic registry, theme mappings and representative component aliases. Other primitive categories are owned by the linked foundation documents. Names are stable dot-separated lowercase segments, with hyphens inside a segment. Map each name to a CSS custom property by replacing dots with hyphens and adding two leading hyphens. Check for resulting collisions before adoption. Examples are `text.primary` → `--text-primary` and `space.4` → `--space-4`. Names below are documentation identifiers, not executable files.

Primitive values are raw and theme independent. Semantic aliases express purpose and resolve to primitives or another semantic alias. Component aliases resolve to semantics and are introduced only when a component needs a stable independent responsibility. Never point a primitive to a semantic value. Reject missing references, cycles and type mismatches. Resolve each theme independently. Do not silently substitute an unrelated value. A fallback must preserve the role and be documented. Raw exceptions need an owner, rationale and review date.

CSS custom properties are the future runtime representation. Tailwind 4 theme variables can expose selected semantic roles to utilities. Keep runtime theme values scoped to the theme selector and avoid creating parallel values in utilities. DTCG 2025.10 is a Community Group report and a possible interchange representation. Figma variables mirror canonical names and modes. No generator is required. Token tooling needs a separate demonstrated need and approval.

## Color primitives

Proposed values use sRGB HEX for predictable review and broad CSS use. OKLCH may support perceptual exploration, with gamut conversion and contrast checks before adoption. Sparse chromatic scales contain only required stops. These values include the approved research inputs.

| Identifier | Type | Value | Responsibility |
|---|---|---|---|
| `color.slate.50` | color | `#F8FAFC` | Raw slate value |
| `color.slate.100` | color | `#F1F5F9` | Raw slate value |
| `color.slate.200` | color | `#E2E8F0` | Raw slate value |
| `color.slate.300` | color | `#CBD5E1` | Raw slate value |
| `color.slate.400` | color | `#94A3B8` | Raw slate value |
| `color.slate.500` | color | `#64748B` | Raw slate value |
| `color.slate.600` | color | `#475569` | Raw slate value |
| `color.slate.700` | color | `#334155` | Raw slate value |
| `color.slate.800` | color | `#1E293B` | Raw slate value |
| `color.slate.900` | color | `#0F172A` | Raw slate value |
| `color.slate.950` | color | `#020617` | Raw slate value |
| `color.blue.50` | color | `#EFF6FF` | Raw blue value |
| `color.blue.100` | color | `#DBEAFE` | Raw blue value |
| `color.blue.200` | color | `#BFDBFE` | Raw blue value |
| `color.blue.300` | color | `#93C5FD` | Raw blue value |
| `color.blue.400` | color | `#60A5FA` | Raw blue value |
| `color.blue.500` | color | `#3B82F6` | Raw blue value |
| `color.blue.600` | color | `#2563EB` | Raw blue value |
| `color.blue.700` | color | `#1D4ED8` | Raw blue value |
| `color.blue.800` | color | `#1E40AF` | Raw blue value |
| `color.blue.900` | color | `#1E3A8A` | Raw blue value |
| `color.blue.950` | color | `#172554` | Raw blue value |
| `color.white` | color | `#FFFFFF` | Raw white value |
| `color.black` | color | `#000000` | Raw black value |
| `color.green.50` | color | `#F0FDF4` | Raw green value |
| `color.green.300` | color | `#86EFAC` | Raw green value |
| `color.green.500` | color | `#22C55E` | Raw green value |
| `color.green.800` | color | `#166534` | Raw green value |
| `color.green.950` | color | `#052E16` | Raw green value |
| `color.amber.50` | color | `#FFFBEB` | Raw amber value |
| `color.amber.300` | color | `#FCD34D` | Raw amber value |
| `color.amber.500` | color | `#F59E0B` | Raw amber value |
| `color.amber.800` | color | `#92400E` | Raw amber value |
| `color.amber.950` | color | `#451A03` | Raw amber value |
| `color.red.50` | color | `#FEF2F2` | Raw red value |
| `color.red.300` | color | `#FCA5A5` | Raw red value |
| `color.red.500` | color | `#EF4444` | Raw red value |
| `color.red.800` | color | `#991B1B` | Raw red value |
| `color.red.950` | color | `#450A0A` | Raw red value |
| `color.cyan.50` | color | `#ECFEFF` | Raw cyan value |
| `color.cyan.300` | color | `#67E8F9` | Raw cyan value |
| `color.cyan.500` | color | `#06B6D4` | Raw cyan value |
| `color.cyan.800` | color | `#155E75` | Raw cyan value |
| `color.cyan.950` | color | `#083344` | Raw cyan value |
| `color.violet.500` | color | `#8B5CF6` | Raw violet value |
| `color.orange.500` | color | `#F97316` | Raw orange value |
| `color.yellow.500` | color | `#EAB308` | Raw yellow value |
| `color.pink.500` | color | `#EC4899` | Raw pink value |
| `color.orange.800` | color | `#9A3412` | Raw orange value |

## Semantic registry and theme mapping

Each row has type color and theme behavior Light and Dark. References resolve through the primitive table or the semantic rows below. The role name supplies the responsibility. All values are proposed Phase 08 baselines. Locale does not alter color.

| Identifier | Light alias | Dark alias |
|---|---|---|
| `background.app` | `color.slate.100` | `color.slate.900` |
| `surface.default` | `color.white` | `color.slate.800` |
| `surface.secondary` | `color.slate.50` | `color.slate.900` |
| `surface.muted` | `color.slate.100` | `color.slate.900` |
| `surface.elevated` | `color.white` | `color.slate.800` |
| `surface.floating` | `color.white` | `color.slate.700` |
| `surface.inverse` | `color.slate.900` | `color.slate.50` |
| `surface.selected` | `color.blue.100` | `color.blue.900` |
| `surface.disabled` | `color.slate.200` | `color.slate.700` |
| `overlay.backdrop` | `color.slate.950` | `color.slate.950` |
| `text.primary` | `color.slate.900` | `color.slate.50` |
| `text.secondary` | `color.slate.700` | `color.slate.200` |
| `text.muted` | `color.slate.600` | `color.slate.400` |
| `text.inverse` | `color.slate.50` | `color.slate.900` |
| `text.link` | `color.blue.700` | `color.blue.300` |
| `text.placeholder` | `color.slate.600` | `color.slate.400` |
| `text.disabled` | `color.slate.500` | `color.slate.500` |
| `text.on-primary` | `color.white` | `color.white` |
| `text.on-semantic` | `color.slate.950` | `color.slate.950` |
| `border.subtle` | `color.slate.200` | `color.slate.700` |
| `border.default` | `color.slate.300` | `color.slate.600` |
| `border.strong` | `color.slate.600` | `color.slate.400` |
| `border.interactive` | `color.slate.600` | `color.slate.400` |
| `border.focus` | `color.blue.700` | `color.blue.300` |
| `border.selected` | `color.blue.700` | `color.blue.300` |
| `border.error` | `color.red.800` | `color.red.300` |
| `border.divider` | `color.slate.200` | `color.slate.700` |
| `action.primary` | `color.blue.600` | `color.blue.600` |
| `action.primary-hover` | `color.blue.700` | `color.blue.700` |
| `action.primary-active` | `color.blue.800` | `color.blue.800` |
| `action.secondary` | `color.white` | `color.slate.800` |
| `action.tertiary` | `color.slate.100` | `color.slate.700` |
| `action.ghost` | `color.white` | `color.slate.800` |
| `action.destructive` | `color.red.800` | `color.red.800` |
| `action.link` | `color.blue.700` | `color.blue.300` |
| `action.focus` | `color.blue.700` | `color.blue.300` |
| `action.disabled` | `color.slate.200` | `color.slate.700` |
| `action.loading` | `color.blue.600` | `color.blue.600` |
| `focus.ring` | `color.blue.700` | `color.blue.300` |
| `selection.background` | `color.blue.100` | `color.blue.900` |
| `selection.text` | `color.blue.900` | `color.blue.100` |
| `feedback.success-surface` | `color.green.50` | `color.green.950` |
| `feedback.success-text` | `color.green.800` | `color.green.300` |
| `feedback.success-border` | `color.green.800` | `color.green.300` |
| `feedback.success-icon` | `color.green.800` | `color.green.300` |
| `feedback.warning-surface` | `color.amber.50` | `color.amber.950` |
| `feedback.warning-text` | `color.amber.800` | `color.amber.300` |
| `feedback.warning-border` | `color.amber.800` | `color.amber.300` |
| `feedback.warning-icon` | `color.amber.800` | `color.amber.300` |
| `feedback.error-surface` | `color.red.50` | `color.red.950` |
| `feedback.error-text` | `color.red.800` | `color.red.300` |
| `feedback.error-border` | `color.red.800` | `color.red.300` |
| `feedback.error-icon` | `color.red.800` | `color.red.300` |
| `feedback.information-surface` | `color.cyan.50` | `color.cyan.950` |
| `feedback.information-text` | `color.cyan.800` | `color.cyan.300` |
| `feedback.information-border` | `color.cyan.800` | `color.cyan.300` |
| `feedback.information-icon` | `color.cyan.800` | `color.cyan.300` |
| `feedback.neutral-surface` | `surface.muted` | `surface.muted` |
| `feedback.neutral-text` | `text.secondary` | `text.secondary` |
| `feedback.neutral-border` | `border.default` | `border.default` |
| `feedback.neutral-icon` | `text.secondary` | `text.secondary` |
| `feedback.pending-surface` | `surface.muted` | `surface.muted` |
| `feedback.pending-text` | `text.secondary` | `text.secondary` |
| `feedback.pending-border` | `border.default` | `border.default` |
| `feedback.pending-icon` | `text.secondary` | `text.secondary` |
| `feedback.progress-surface` | `feedback.information-surface` | `feedback.information-surface` |
| `feedback.progress-text` | `feedback.information-text` | `feedback.information-text` |
| `feedback.progress-border` | `feedback.information-border` | `feedback.information-border` |
| `feedback.progress-icon` | `feedback.information-icon` | `feedback.information-icon` |
| `feedback.partial-surface` | `feedback.warning-surface` | `feedback.warning-surface` |
| `feedback.partial-text` | `feedback.warning-text` | `feedback.warning-text` |
| `feedback.partial-border` | `feedback.warning-border` | `feedback.warning-border` |
| `feedback.partial-icon` | `feedback.warning-icon` | `feedback.warning-icon` |
| `feedback.action-required-surface` | `feedback.warning-surface` | `feedback.warning-surface` |
| `feedback.action-required-text` | `feedback.warning-text` | `feedback.warning-text` |
| `feedback.action-required-border` | `feedback.warning-border` | `feedback.warning-border` |
| `feedback.action-required-icon` | `feedback.warning-icon` | `feedback.warning-icon` |

## Theme behavior

System resolves to Light or Dark using the operating-system preference. An explicit user choice takes precedence over system changes. Preserve the choice using the existing approved settings architecture. Evaluate a server-readable preference and an early, narrowly scoped initialization for first paint. Keep server markup and the client initial state consistent. Avoid displaying conflicting colors during hydration. Authentication, portals, charts and overlays inherit the resolved theme. Update chart styles when the theme changes without losing data selection. Set color-scheme to match the resolved theme for native controls. next-themes remains conditional on architecture and hydration review. No implementation was tested.

## Component alias conventions

Component tokens exist when the shared semantic role needs a stable component-specific mapping. These examples are proposed references and leave states and APIs to Phase 09.

| Identifier | Alias |
|---|---|
| `button.primary.background` | `action.primary` |
| `input.border` | `border.interactive` |
| `card.background` | `surface.elevated` |
| `dialog.background` | `surface.floating` |
| `drawer.background` | `surface.floating` |
| `table.selected-background` | `selection.background` |
| `toast.background` | `surface.floating` |
| `badge.error-text` | `feedback.error-text` |
| `tooltip.background` | `surface.inverse` |

Component aliases must not duplicate primitive colors or introduce a new theme. Prefer direct semantic use where there is no distinct component responsibility. Component examples are the authoritative mapping examples for Phase 09.

## Contrast evidence

WCAG relative luminance uses sRGB channel values divided by 255, linearized as c/12.92 when c ≤ 0.04045 and ((c+0.055)/1.055)^2.4 otherwise. L = 0.2126R + 0.7152G + 0.0722B. Ratio = (lighter L + 0.05)/(darker L + 0.05). Compare unrounded ratios to the threshold. Values below are opaque proposed pairs, calculated to two decimal places. Text uses 4.5:1 for normal text under 1.4.3. Interactive boundaries and focus examples use 3:1 under applicable 1.4.11 requirements. Actual focus adjacency and component states still require inspection.

| Pair | Theme | Foreground | Background | Ratio | Threshold | Result |
|---|---|---|---|---:|---:|---|
| Body | Light | #0F172A | #FFFFFF | 17.85 | 4.5 | Pass |
| Body | Dark | #F8FAFC | #1E293B | 13.98 | 4.5 | Pass |
| Secondary | Light | #334155 | #FFFFFF | 10.35 | 4.5 | Pass |
| Secondary | Dark | #E2E8F0 | #1E293B | 11.87 | 4.5 | Pass |
| Muted | Light | #475569 | #FFFFFF | 7.58 | 4.5 | Pass |
| Muted | Dark | #94A3B8 | #1E293B | 5.71 | 4.5 | Pass |
| Button | Light | #FFFFFF | #2563EB | 5.17 | 4.5 | Pass |
| Button | Dark | #FFFFFF | #2563EB | 5.17 | 4.5 | Pass |
| Link | Light | #1D4ED8 | #FFFFFF | 6.70 | 4.5 | Pass |
| Link | Dark | #93C5FD | #1E293B | 8.11 | 4.5 | Pass |
| Placeholder | Light | #475569 | #FFFFFF | 7.58 | 4.5 | Pass |
| Placeholder | Dark | #94A3B8 | #1E293B | 5.71 | 4.5 | Pass |
| Input border | Light | #475569 | #FFFFFF | 7.58 | 3 | Pass |
| Input border | Dark | #94A3B8 | #1E293B | 5.71 | 3 | Pass |
| Focus | Light | #1D4ED8 | #FFFFFF | 6.70 | 3 | Pass |
| Focus | Dark | #93C5FD | #1E293B | 8.11 | 3 | Pass |
| Selected row | Light | #1E3A8A | #DBEAFE | 8.49 | 4.5 | Pass |
| Selected row | Dark | #DBEAFE | #1E3A8A | 8.49 | 4.5 | Pass |
| success | Light | #166534 | #F0FDF4 | 6.81 | 4.5 | Pass |
| success | Dark | #86EFAC | #052E16 | 10.62 | 4.5 | Pass |
| warning | Light | #92400E | #FFFBEB | 6.84 | 4.5 | Pass |
| warning | Dark | #FCD34D | #451A03 | 10.39 | 4.5 | Pass |
| error | Light | #991B1B | #FEF2F2 | 7.60 | 4.5 | Pass |
| error | Dark | #FCA5A5 | #450A0A | 8.51 | 4.5 | Pass |
| information | Light | #155E75 | #ECFEFF | 6.99 | 4.5 | Pass |
| information | Dark | #67E8F9 | #083344 | 9.24 | 4.5 | Pass |
| Tooltip | Light | #F8FAFC | #0F172A | 17.06 | 4.5 | Pass |
| Tooltip | Dark | #0F172A | #F8FAFC | 17.06 | 4.5 | Pass |

Exploratory vibrant colors with white normal text fail. Role-specific corrections retain the approved colors for suitable uses.

| Role | Initial text / background | Ratio | Corrected text / background | Ratio |
|---|---|---:|---|---:|
| Blue | #FFFFFF / #3B82F6 | 3.68 | #FFFFFF / #2563EB | 5.17 |
| Green | #FFFFFF / #22C55E | 2.28 | #020617 / #22C55E | 8.85 |
| Amber | #FFFFFF / #F59E0B | 2.15 | #020617 / #F59E0B | 9.39 |
| Red | #FFFFFF / #EF4444 | 3.76 | #FFFFFF / #991B1B | 8.31 |

For glass, the following simplified sRGB channel composites round to 8-bit values before calculating luminance. They illustrate extreme backgrounds and do not cover every real browser compositing path. The exploratory 18 percent tint fails for text on adverse backgrounds. The 92 percent tint is a candidate fallback profile. Solid surfaces remain the safe fallback.

| Scenario | Text | Tint | Alpha | Underlay | Composite | Ratio |
|---|---|---|---:|---|---|---:|
| Light exploratory | #0F172A | #FFFFFF | 0.18 | #000000 | #2E2E2E | 1.31 |
| Dark exploratory | #F8FAFC | #0F172A | 0.18 | #FFFFFF | #D4D5D9 | 1.40 |
| Light fallback tint | #0F172A | #FFFFFF | 0.92 | #000000 | #EBEBEB | 14.98 |
| Dark fallback tint | #F8FAFC | #0F172A | 0.92 | #FFFFFF | #222A3B | 13.73 |
| Light extreme | #0F172A | #FFFFFF | 0.92 | #FFFFFF | #FFFFFF | 17.85 |
| Dark extreme | #F8FAFC | #0F172A | 0.92 | #000000 | #0E1527 | 17.37 |

The first two glass examples fail 4.5:1. The corrected examples exceed it for the tested underlays. Test actual images, overlays, focus, selected states and rendered text. Disabled controls have relevant WCAG exceptions, and large text may use 3:1. The project avoids relying on exceptions for essential information.

## Chart semantic aliases

Chart roles carry data encoding. They do not inherit application status meaning. The chart foundation specifies labeling and interpretation.

| Identifier | Light alias | Dark alias |
|---|---|---|
| `chart.series.1` | `color.blue.700` | `color.blue.300` |
| `chart.series.2` | `color.violet.500` | `color.violet.500` |
| `chart.series.3` | `color.cyan.800` | `color.cyan.300` |
| `chart.series.4` | `color.orange.800` | `color.orange.500` |
| `chart.series.5` | `color.pink.500` | `color.pink.500` |
| `chart.series.6` | `color.slate.600` | `color.slate.300` |
| `chart.axis-text` | `text.secondary` | `text.secondary` |
| `chart.grid` | `border.divider` | `border.divider` |
| `chart.axis-line` | `border.strong` | `border.strong` |
| `chart.tooltip` | `surface.inverse` | `surface.inverse` |
| `chart.missing` | `surface.muted` | `surface.muted` |
| `chart.highlight` | `border.focus` | `border.focus` |
| `chart.sequential.1` | `color.blue.50` | `color.slate.800` |
| `chart.sequential.2` | `color.blue.200` | `color.blue.800` |
| `chart.sequential.3` | `color.blue.400` | `color.blue.600` |
| `chart.sequential.4` | `color.blue.600` | `color.blue.400` |
| `chart.sequential.5` | `color.blue.900` | `color.blue.100` |
| `chart.diverging.negative` | `color.red.800` | `color.red.300` |
| `chart.diverging.neutral` | `color.slate.100` | `color.slate.800` |
| `chart.diverging.positive` | `color.blue.700` | `color.blue.300` |

Check each series against its actual plot background. Thin lines and adjacent segments require non-color cues and sufficient contrast. Use direct labels, markers or patterns when differentiation is weak.

## Registry checks and exceptions

Every color primitive is a color value in sRGB. Each semantic color is an alias with one value per resolved theme. Component aliases have the same type as their semantic target. Example resolution follows button.primary.background → action.primary → color.blue.600 → #2563EB in both themes. Theme overrides occur at the semantic layer. Locale does not alter colors. The primitive and semantic tables are Proposed for review. Their evidence is the linked visual research and the contrast checks above.

Use text.primary on secondary and ghost actions, text.on-primary on primary and destructive fills after checking the actual fill. Loading retains the primary action label and announces the pending state. Disabled surfaces remain discernible and expose disabled semantics. Border.subtle is decorative. Interactive controls use border.interactive or another sufficient boundary. Focus on saturated controls needs a contrasting separation layer. On-semantic applies only to verified bright fills. Feedback uses its paired surface and text roles.

Document category, type, unit, responsibility, theme behavior, locale behavior, accessibility constraints, status, evidence and deprecation for every new token. Category follows the name prefix. Color values have no unit and are locale independent. Existing entries have Proposed status and no deprecation. Refer to the owning scale for non-color metadata.

## Additional surface and chart checks

These checks use the same luminance method. Series checks target 3:1 against the default surface when a meaningful graphical boundary is required. Actual adjacent series, plot backgrounds and labels require separate review. The light orange series uses a darker shade to correct the 2.80:1 exploratory orange on white.

| Pair | Theme | Foreground | Background | Ratio | Threshold | Result |
|---|---|---|---|---:|---:|---|
| Form label | Light | #0F172A | #FFFFFF | 17.85 | 4.5 | Pass |
| Form label | Dark | #F8FAFC | #1E293B | 13.98 | 4.5 | Pass |
| Table cell | Light | #0F172A | #FFFFFF | 17.85 | 4.5 | Pass |
| Table cell | Dark | #F8FAFC | #1E293B | 13.98 | 4.5 | Pass |
| Dialog | Light | #0F172A | #FFFFFF | 17.85 | 4.5 | Pass |
| Dialog | Dark | #F8FAFC | #334155 | 9.90 | 4.5 | Pass |
| Toast | Light | #0F172A | #FFFFFF | 17.85 | 4.5 | Pass |
| Toast | Dark | #F8FAFC | #334155 | 9.90 | 4.5 | Pass |
| Destructive | Light | #FFFFFF | #991B1B | 8.31 | 4.5 | Pass |
| Destructive | Dark | #FFFFFF | #991B1B | 8.31 | 4.5 | Pass |
| Series 1 | Light | #1D4ED8 | #FFFFFF | 6.70 | 3 | Pass |
| Series 1 | Dark | #93C5FD | #1E293B | 8.11 | 3 | Pass |
| Series 2 | Light | #8B5CF6 | #FFFFFF | 4.23 | 3 | Pass |
| Series 2 | Dark | #8B5CF6 | #1E293B | 3.45 | 3 | Pass |
| Series 3 | Light | #155E75 | #FFFFFF | 7.27 | 3 | Pass |
| Series 3 | Dark | #67E8F9 | #1E293B | 10.09 | 3 | Pass |
| Series 4 | Light | #9A3412 | #FFFFFF | 7.31 | 3 | Pass |
| Series 4 | Dark | #F97316 | #1E293B | 5.22 | 3 | Pass |
| Series 5 | Light | #EC4899 | #FFFFFF | 3.53 | 3 | Pass |
| Series 5 | Dark | #EC4899 | #1E293B | 4.15 | 3 | Pass |
| Series 6 | Light | #475569 | #FFFFFF | 7.58 | 3 | Pass |
| Series 6 | Dark | #CBD5E1 | #1E293B | 9.85 | 3 | Pass |

## Tailwind naming boundary

Canonical CSS properties follow the documented dot-to-hyphen mapping. Expose only selected values through Tailwind 4 theme namespaces. For example, a Tailwind color utility alias may reference the canonical text.primary property through the color namespace. Keep the canonical property outside the Tailwind text-size namespace. The integration alias carries no independent value. Review generated utility names for collisions and preserve theme scoping. The precise integration belongs to Phase 16.

## Preference precedence

An explicit saved theme choice wins over the system preference. System follows operating-system changes while selected. Locale controls language, direction and font family independently of theme. Validate first paint and hydration against the approved settings and routing architecture. No new preference controls are authorized.


## Phase 16.1 runtime registry

The executable registry is src/styles/tokens.css. Primitive scales feed semantic text, surface, status and chart roles. Material gradients and edge and shadow tokens distinguish solid, frosted and premium surfaces. Component aliases cover shell, controls, tables, feedback and widgets. Earlier values remain historical design context.
