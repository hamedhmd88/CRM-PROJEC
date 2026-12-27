# Inclusive interaction and quality

## Responsibility matrix

| Family | Component owner | Feature and verification responsibility |
|---|---|---|
| Actions and fields | Native semantics, visible focus, labels, descriptions, errors and target size | Verify required, invalid, read-only and pending states with keyboard and screen reader |
| Navigation | Landmark names, current page and logical tab order | Check route changes, skip navigation and focus after navigation |
| Dialog and menus | Accessible title, focus containment where modal, Escape and focus restoration | Check nested overlays and restoration when trigger disappears |
| Feedback | Appropriate live region, dismiss controls and persistent important messages | Verify no duplicate announcements and no sensitive text |
| Tables | Caption, headers, sort state and accessible selection | Verify server pages, keyboard actions and responsive alternative |
| Charts | Label, equivalent table, distinguishable series | Reconcile data, missing values and keyboard access |
| Workflow | Keyboard move controls and announcements | Validate permitted transitions and cancellation |
| Files | Labeled input, progress and errors | Verify authorized upload, safe preview and retry |

WCAG 2.2 AA is the target. Native HTML and Radix capabilities support implementation. Integration requires manual keyboard and assistive technology review. Check contrast, non-color status, zoom, reflow, touch targets, forced colors and reduced motion. Automated checks cover a subset of requirements. No certification is claimed.

## Locale and direction

English uses Geist and Persian uses Vazirmatn under the existing local hosting direction. next-intl and Intl own messages and formatting. Preserve canonical IDs, decimal values and timestamps. Format dates, currencies, percentages and numbers at presentation boundaries. Calendar views require explicit Gregorian and Jalali conversion and timezone handling. Isolate emails, URLs, SKUs and identifiers with directional isolation.

Use logical CSS properties and document direction. Inputs, selects, menus, tooltips, overlays and toasts inherit locale and direction through portals. Mirror directional navigation arrows where meaning follows reading order. Keep logos, geographic maps, playback symbols and non-directional icons unchanged. Chart axes follow the data meaning. Verify table column order, pagination, drag targets, timeline order and numeric animation in both directions. Dedicated compatibility evidence is required for Jalali calendars, mixed-direction strings, portal positioning and chart labels. Existing spikes remain unexecuted.

## Responsive behavior

Validate at 320, 390, 600, 768, 820, 1024, 1280, 1440, 1920 and ultrawide widths. Use intrinsic sizing, fluid widths, bounded containers and wrapping for long labels. On small screens overlays fit the viewport and preserve focus. Tables offer labeled lists or horizontal scrolling. Kanban permits bounded horizontal scrolling and keyboard moves. Calendars offer agenda views when grids become cramped. Widgets respect grid bounds. Charts observe container size and retain alternatives. Toasts avoid covering primary actions. Use one responsive contract where practical. Alternate structures require a distinct interaction need.

## Testing and documentation

Each reusable component record includes purpose, owner, usage, props, variants, states, composition, token references, keyboard and accessibility behavior, motion, theme, locale, responsiveness, examples, anti-patterns, dependencies, provenance, tests and deprecation status. Storybook is a conditional documentation candidate. No configuration is authorized now.

Plan unit tests for pure formatting and state, Testing Library interaction tests for behavior, Vitest where compatible, and Playwright for browser boundaries and end-to-end flows. Use axe for automated accessibility checks alongside manual keyboard and screen reader review. Visual regression covers themes, density, locales, widths and reduced motion. Validate server/client serialization, hydration and cache boundaries. Test untrusted input, permission presentation, file errors and redaction. Measure bundle and rendering costs before setting budgets. Record evidence and limitations for each future test.

## Performance and security

Prefer small imports and server rendering. Lazy-load expensive charts and interactive islands. Measure before memoizing. Clean up observers, timers, event listeners, portals and chart instances. Reserve layout space and assess blur cost on representative devices. Render untrusted text through safe React text nodes. Restrict external URLs and avoid unsafe HTML. Validate file content and permissions on the server. Avoid sensitive data in logs, notifications and client props. Track third-party source provenance and review advisories. Backend authorization and data scopes remain authoritative.
