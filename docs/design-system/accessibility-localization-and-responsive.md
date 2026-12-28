# Accessibility, localization and responsive validation

## Accessibility targets

WCAG 2.2 AA is the project target. Text contrast is at least 4.5:1 for normal text and 3:1 for large text under 1.4.3. Meaningful non-text boundaries and graphical objects meet applicable 3:1 requirements under 1.4.11. Disabled and incidental content have exceptions. Test actual rendered states. Focus is visible under 2.4.7 and not entirely obscured under 2.4.11. The stronger 2.4.13 focus appearance criterion is AAA and may inform the project target.

Propose a 2px focus ring with 2px offset using focus.ring. On primary or glass surfaces add a contrasting separation layer when needed. Use focus-visible behavior without suppressing the native fallback. Keep focus visible inside sticky regions, scroll containers and overlays. Keyboard order follows reading order. Restore focus after overlay dismissal. Provide keyboard alternatives to drag operations.

Target size under 2.5.8 is at least 24 by 24 CSS px or a documented exception. The project aims for 44 by 44 on touch. Text resizes to 200 percent under 1.4.4. Reflow at 320 CSS px width under 1.4.10 permits applicable two-dimensional exceptions. Identify errors in text and associate them with fields. Provide accessible names, non-color status cues, loading announcements and accessible chart alternatives. Test screen reader and keyboard behavior. No conformance is claimed.

## States

Default establishes the surface and border. Hover and active provide supplemental feedback. Selected and checked use text or symbols alongside color. Focus remains visible with selection and invalid state. Invalid includes an error message. Read-only remains readable. Disabled controls expose their state. Loading preserves accessible status and prevents duplicate actions where required. Pending differs from completed. Dragging and drop targets have labeled alternatives. Expanded and collapsed states expose their relationship. State precedence preserves focus and errors when states coexist.

## Bilingual behavior

English uses LTR and Geist, Persian RTL and Vazirmatn. Set language and direction at the document or content boundary. Use logical padding, margins, borders and alignment. Isolate email addresses, URLs, SKUs and record IDs with appropriate bidirectional isolation. Preserve canonical data and exact technical identifiers. Format human-facing numerals, currency, percentages and dates under approved locale policy. Display timezone where relevant. Gregorian and Jalali presentation requires independent calendar fixtures. Do not finalize a date picker here.

Mirror directional navigation and motion when meaning changes. Preserve logos, geographic orientation, media controls and universal symbols. Allow long translations to wrap. Provide access to full truncated values. Keep shared semantic roles and interaction rules across both languages.

## Responsive validation matrix

These are planned validation widths, separate from breakpoints. Each width requires both themes, both languages, keyboard access and reduced motion review.

| Width | Expected shell and content | Specific checks |
|---:|---|---|
| 320 | Collapsed navigation, single-column forms | Reflow, table scroll, dialogs and toast fit |
| 390 | Mobile navigation and stacked widgets | Touch targets, keyboard and long Persian labels |
| 600 | Optional two-column short forms | Drawer width and filter disclosure |
| 768 | Optional split details | Reading order and chart legends |
| 820 | Tablet layout with bounded panels | Calendar agenda and board alternatives |
| 1024 | Sidebar where space permits | Dense tables, focus and sticky header |
| 1280 | Multi-panel workspace | Dashboard grid, permission matrix |
| 1440 | Standard desktop workspace | Dialog focus, charts and feedback |
| 1920 | Bounded wide layout | Reading width and financial tables |
| Ultrawide | Constrained content and related panels | No excessive line length or hidden controls |

These are specification checks. Browser, device, assistive technology and zoom validation remain unexecuted.

## Measurement notes

Large text under WCAG contrast guidance is at least 18pt regular or 14pt bold, with equivalent CSS sizes. Assess actual weight and rendered size. For 2.5.8, review spacing, equivalent controls, inline targets, user-agent controls and essential exceptions where applicable. Use the 44px touch target as a project usability goal. Test 200 percent text resizing and reflow at the equivalent of 320 CSS px, including zoom and long translations. Focus rings must be tested against adjacent colors and sticky content.


## R4 proposal

The [R4 visual proposals](r4-visual-proposals.md) record reconstructed values. VR-03 governs visual identity. The Product Owner accepted the native R4.2.1 foundation as partial. Preserve approved contracts and validate implementation in the browser.
