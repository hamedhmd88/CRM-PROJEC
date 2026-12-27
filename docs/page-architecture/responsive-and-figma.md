# Responsive architecture and Figma handoff

## Layout contract

Use existing Design System breakpoints and spacing. Widths below are review viewports in CSS pixels. They do not introduce new breakpoints. Validate 320, 390, 600, 768, 820, 1024, 1280, 1440, 1920 and an ultrawide viewport. Constrain reading widths on wide screens. Keep charts, grids and maps responsive to their containers.

| Composition | Desktop | Tablet | Mobile |
|---|---|---|---|
| Shell | Persistent sidebar and header | Collapsible navigation | Modal navigation with focus return |
| Header and toolbar | Title and actions in bounded rows | Wrap secondary controls | Stack title and primary action, move secondary actions to labeled menu |
| Lists | Visible priority columns | Hide optional columns with access to details | Readable summary rows, explicit detail access and bounded table scroll where necessary |
| Detail | Main content and contextual aside | Move aside below main content | Single reading order with accessible tabs |
| Form | Bounded groups and action area | Wrap groups | Single column and visible validation |
| Dashboard | User grid with bounded sizes | Reflow in stable order | Stack widgets and provide keyboard-friendly reorder controls |
| Board | Columns with bounded scroll | Scroll columns within region | Select stage or navigate columns with explicit controls |
| Calendar | Full calendar and agenda | Reduced density | Agenda default with date navigation |
| Commercial document | Document and actions | Stack supporting panels | Readable document with separate action access |
| Analytics | Chart and scoped filters | Wrap controls and labels | Compact chart and equivalent table |
| Authentication and settings | Bounded content and navigation | Compact navigation | Single column with clear return path |

Use logical CSS properties for Persian RTL and English LTR. Preserve numeric and date semantics, chart ordering and directional icons. Test zoom at 200% and reflow at 320 CSS pixels, keyboard navigation, focus visibility, target sizes, text expansion and reduced motion. Avoid fixed heights that clip translated content. Retain one logical scroll owner per region. Never hide essential actions solely to fit a viewport.

## Figma preparation

Design inputs are the [template catalog](template-system.md), [visualization contracts](data-visualization.md), [widget contracts](dashboard-and-geography.md), [component inventory](../component-architecture/INDEX.md) and [pattern catalog](../ui-patterns/INDEX.md). Reuse approved semantic tokens, material levels and motion roles. Preserve Supply attribution and licensing restrictions from [research](research-and-supply.md).

Prepare a shell frame and representative dashboard, list, detail, form, board, calendar, commercial, analytics, authentication and settings frames. Use reusable component instances, variables, auto layout and documented variants. Include loading, empty, error, partial, denied, stale and relevant pending states. Add keyboard focus, validation, selection, overlays, reduced-motion annotations and table alternatives. Annotate permissions and realistic scoped sample data.

Review English and Persian in light and dark themes at desktop, tablet and mobile sizes. This produces 12 base combinations per representative composition. System theme resolves through the existing theme contract. Include long labels, unknown values, mixed currencies and restricted data. Inspect layout, legibility, focus order and chart integrity. Design review captures source references and deviations.

## Readiness and sequencing

Phase 11 is ready for Technical Lead review. Figma preparation can begin after review of consequential PTDEC proposals and confirmation of source data and permission boundaries. Product Owner approval is required before treating proposals as approved. No Figma files exist yet.

Phase 12 owns rendered comparisons, responsive variants, interaction prototypes and accessibility design review. Phase 13 owns frontend planning. Phase 14 owns supplemental agent and skill research. Phase 15 establishes project foundations. Phase 16 implements design and component foundations. Phase 17 integrates service contracts. Phase 18 implements feature compositions. Phase 19 validates motion. Phase 20 audits quality and release readiness. Runtime, security and performance evidence remains with the corresponding implementation phases.