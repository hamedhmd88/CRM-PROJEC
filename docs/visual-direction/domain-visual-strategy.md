# Domain and page-family visual strategy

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
