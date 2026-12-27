# Page template system

Templates are composition contracts, not mandatory React files. All new specifications remain Proposed. Product requirements and routes retain their existing approval status. The [Page Inventory](../product/page-inventory.md) owns page identities. The [Pattern System](../ui-patterns/INDEX.md), [Component Architecture](../component-architecture/INDEX.md) and [Design System](../design-system/INDEX.md) own interaction, components and visual roles.

## Ownership and reuse

The shell owns global regions. A template defines page regions and state placement. Feature compositions supply authorized data, actions and domain rules. Routes compose these boundaries. Extend a template through bounded slots when a recurring task needs a different region. Keep contextual panels, dialogs, tabs and background work with their owning feature. Avoid a new template for one field or a single route.

## Shared contract

Every template uses server-first composition, scoped data and current server authorization. Client islands own interaction. Apply PAT-001 and PAT-002 feedback, PAT-017 access, PAT-019 and PAT-020 recovery, and PAT-027 and PAT-028 inclusive behavior. Preserve layout during refresh. Show safe denied, empty, error, partial and stale states in the affected region. Use the existing semantic tokens, material levels and motion roles. Localize labels and canonical values through the locale boundary. Provide keyboard access and focus restoration. New page-level contracts need Product Owner review.

Each entry inherits the [responsive and Figma contract](responsive-and-figma.md). The [page reconciliation](../product/page-inventory.md) identifies applicable PAGE IDs, modules and feature contexts. Actions are conditional on current grants. Future API requirements describe data needs, not endpoint schemas.

## Template catalog

### TPL-001 — Dashboard

**Owner** Sales Intelligence. **Purpose** Workspace sales overview.

**Regions** Header, filters, KPI summary, widget grid, independent widget status. **Components** CMP-075, CMP-026, CMP-068. **Patterns** PAT-022, PAT-026, PAT-012.

**Data and access** Authorized metric snapshots and per-user layout. Use current action-specific grants and Data Scope. **Actions** Edit layout, filter, drill down.

**Responsive behavior** Stack widgets by priority and preserve independent errors. **Material** Premium Glass cards with solid data surfaces. **Acceptance** Verify scoped access, local state recovery, keyboard focus, both locales and themes. **Status** Proposed, Not Started, Not Verified.

### TPL-002 — Collection

**Owner** Shared UI and feature owner. **Purpose** Browse a scoped collection.

**Regions** Header, search and filters, table or list, pagination. **Components** CMP-058, CMP-059, CMP-060, CMP-065. **Patterns** PAT-009, PAT-010, PAT-011, PAT-012.

**Data and access** Scoped rows, totals and capabilities. Use current action-specific grants and Data Scope. **Actions** Create where permitted, select and act.

**Responsive behavior** Labeled list or bounded horizontal table. **Material** Operational. **Acceptance** Verify scoped access, local state recovery, keyboard focus, both locales and themes. **Status** Proposed, Not Started, Not Verified.

### TPL-003 — Record detail

**Owner** Feature owner. **Purpose** Inspect a scoped record.

**Regions** Identity header, summary, local tabs, related panels. **Components** CMP-025, CMP-027, CMP-030. **Patterns** PAT-006, PAT-016, PAT-008.

**Data and access** Authorized record and independently scoped related data. Use current action-specific grants and Data Scope. **Actions** Edit or permitted lifecycle action.

**Responsive behavior** Stack summary and panels, load tabs independently. **Material** Operational with selective header surface. **Acceptance** Verify scoped access, local state recovery, keyboard focus, both locales and themes. **Status** Proposed, Not Started, Not Verified.

### TPL-004 — Create and edit

**Owner** Feature owner. **Purpose** Enter or amend eligible data.

**Regions** Form header, sections, errors, action footer. **Components** CMP-020, CMP-021, CMP-022. **Patterns** PAT-003, PAT-004, PAT-019.

**Data and access** Defaults or authorized revision and validation. Use current action-specific grants and Data Scope. **Actions** Save, cancel, reset.

**Responsive behavior** Single column with reachable actions. **Material** Operational. **Acceptance** Verify scoped access, local state recovery, keyboard focus, both locales and themes. **Status** Proposed, Not Started, Not Verified.

### TPL-005 — Pipeline board

**Owner** Sales Lifecycle. **Purpose** Review and move eligible Deals.

**Regions** Pipeline selector, filters, stage columns, cards, status. **Components** CMP-077, CMP-078, CMP-095. **Patterns** PAT-021, PAT-012, PAT-020.

**Data and access** Scoped Deals, valid stages and effective values. Use current action-specific grants and Data Scope. **Actions** Move with confirmation where required.

**Responsive behavior** Bounded horizontal board and keyboard move controls. **Material** Operational. **Acceptance** Verify scoped access, local state recovery, keyboard focus, both locales and themes. **Status** Proposed, Not Started, Not Verified.

### TPL-006 — Calendar

**Owner** Productivity. **Purpose** Review scheduled work.

**Regions** Date navigation, view selector, filters, grid or agenda. **Components** CMP-079, CMP-083. **Patterns** PAT-022, PAT-028, PAT-019.

**Data and access** Scoped events, timezone and recurrence. Use current action-specific grants and Data Scope. **Actions** Change date or view, edit eligible event.

**Responsive behavior** Agenda when grid is cramped. **Material** Operational. **Acceptance** Verify scoped access, local state recovery, keyboard focus, both locales and themes. **Status** Proposed, Not Started, Not Verified.

### TPL-007 — Activity timeline

**Owner** Productivity and feature owner. **Purpose** Review chronological authorized activity.

**Regions** Header, time groups, event rows, load more. **Components** CMP-030, CMP-096. **Patterns** PAT-008, PAT-016, PAT-017.

**Data and access** Authorized events with attribution and timestamps. Use current action-specific grants and Data Scope. **Actions** Inspect related authorized record.

**Responsive behavior** Linear feed with wrapped labels. **Material** Operational. **Acceptance** Verify scoped access, local state recovery, keyboard focus, both locales and themes. **Status** Proposed, Not Started, Not Verified.

### TPL-008 — Commercial document

**Owner** Commercial Management. **Purpose** Review or compose a versioned commercial document.

**Regions** Identity and version, customer, lines, totals, history, actions. **Components** CMP-084, CMP-085, CMP-086, CMP-087. **Patterns** PAT-004, PAT-006, PAT-019, PAT-020.

**Data and access** Exact amounts, currency, snapshots and eligible actions. Use current action-specific grants and Data Scope. **Actions** Save draft, issue or convert where permitted.

**Responsive behavior** Stack totals and allow labeled line overflow. **Material** Operational. **Acceptance** Verify scoped access, local state recovery, keyboard focus, both locales and themes. **Status** Proposed, Not Started, Not Verified.

### TPL-009 — Reports and analytics

**Owner** Sales Intelligence. **Purpose** Explore authorized metrics.

**Regions** Report header, filter context, chart cards, equivalent table. **Components** CMP-068, CMP-071, CMP-058. **Patterns** PAT-026, PAT-012, PAT-017.

**Data and access** Metric definitions, scoped aggregates, freshness. Use current action-specific grants and Data Scope. **Actions** Filter, drill down, export when authorized.

**Responsive behavior** Stack cards and preserve data alternative. **Material** Operational with selected Premium Glass cards. **Acceptance** Verify scoped access, local state recovery, keyboard focus, both locales and themes. **Status** Proposed, Not Started, Not Verified.

### TPL-010 — Authentication

**Owner** Organization & Access. **Purpose** Establish or recover eligible access.

**Regions** Neutral identity area, form, safe status, locale control. **Components** CMP-020, CMP-008, CMP-053. **Patterns** PAT-018, PAT-003, PAT-001.

**Data and access** Eligibility and safe authentication outcome. Use current action-specific grants and Data Scope. **Actions** Sign in, accept invitation or recover.

**Responsive behavior** Bounded centered form with fluid width. **Material** Selective Expressive Glass with solid fallback. **Acceptance** Verify scoped access, local state recovery, keyboard focus, both locales and themes. **Status** Proposed, Not Started, Not Verified.

### TPL-011 — Settings

**Owner** Settings & Global Utilities. **Purpose** Manage permitted preferences and settings.

**Regions** Section navigation, labeled form, save state. **Components** CMP-020, CMP-037, CMP-043. **Patterns** PAT-003, PAT-004, PAT-017.

**Data and access** Current preferences, effective permissions and revision. Use current action-specific grants and Data Scope. **Actions** Save, reset or cancel.

**Responsive behavior** Stack sections with accessible navigation. **Material** Operational. **Acceptance** Verify scoped access, local state recovery, keyboard focus, both locales and themes. **Status** Proposed, Not Started, Not Verified.

### TPL-012 — Administration

**Owner** Organization & Access. **Purpose** Review and change authorized administrative records.

**Regions** Scoped collection or detail, policy panel, confirmation. **Components** CMP-058, CMP-020, CMP-046. **Patterns** PAT-009, PAT-017, PAT-005, PAT-020.

**Data and access** Current grants, scope, protected invariants and audit. Use current action-specific grants and Data Scope. **Actions** Review and confirm eligible changes.

**Responsive behavior** Stack panels and preserve permission labels. **Material** Operational. **Acceptance** Verify scoped access, local state recovery, keyboard focus, both locales and themes. **Status** Proposed, Not Started, Not Verified.

### TPL-013 — System state

**Owner** Application Shell. **Purpose** Explain unavailable or restricted route state.

**Regions** State heading, safe explanation, recovery action. **Components** CMP-055, CMP-056. **Patterns** PAT-007, PAT-017, PAT-020.

**Data and access** Safe state category and authorized recovery. Use current action-specific grants and Data Scope. **Actions** Retry safe reads or sign in.

**Responsive behavior** Readable single-column state. **Material** Operational. **Acceptance** Verify scoped access, local state recovery, keyboard focus, both locales and themes. **Status** Proposed, Not Started, Not Verified.


## Application shell

The authenticated shell owns navigation, header, main landmark, optional contextual region and global overlay and feedback hosts. The route owns its title, actions and data boundary. The document owns vertical scrolling. Allow bounded horizontal scrolling inside tables and boards. A fixed header must leave focused content visible. A contextual panel scrolls independently only where necessary. Use Design System layer roles for overlays.

Sidebar groups follow the approved module organization. Expanded navigation shows labels. Collapsed navigation retains accessible names and supplemental tooltips. Mobile uses a dismissible navigation surface with focus restoration. Persist eligible preferences within the user scope. Highlight the active route and its parent. Favorites remain conditional on approved utilities.

The header prioritizes breadcrumbs and global search. Quick Create, notifications, language, theme and user controls follow current capabilities. Group secondary actions on narrow screens. Keep essential controls accessible. Use selective Premium Glass with solid fallback and logical placement. Focus is immediate during transitions. Public authentication uses a bounded shell without protected navigation.

## Page headers and toolbars

The title is required. Add description, status and contextual metrics only when they help identify the task. Place the primary permitted action near the title. Secondary actions follow in order of importance. Use overflow for infrequent actions. Destructive actions use the approved confirmation pattern. Place search, filters, date range and column controls with the collection they affect. Export and refresh appear only when supported. Bulk actions replace the selection toolbar region while selection is active. Avoid duplicate controls in the page and table headers.

Wrap long titles and local labels. On narrow screens retain the title and primary action, then group secondary controls. Sticky toolbars require evidence that they preserve usable content space. Disabled actions explain safe temporary restrictions. Sensitive unavailable actions remain hidden under PAT-017.

## Template application rules

Collection configurations differ by entity. Audit is read-only and redacted. Users, roles and teams require administrative grants. Commercial collections preserve currency and version context. A detail view loads related tabs independently and preserves archived or read-only labels. Missing relationships have a safe empty state. A detail tab never grants access to its related resource.

Form placement follows PAT-013. Use a page for complex financial or multi-section work, a bounded dialog for short tasks, a drawer for contextual editing and inline save for one reversible field. Mark required fields, group related inputs, link help and errors, and preserve drafts after failure. Focus the error summary or first invalid field. Save and Cancel remain reachable. Read-only and restricted fields follow current grants.

## Conceptual compositions

These diagrams are conceptual specifications. Shared regions precede feature content. Responsive stacking follows the same reading order.

| Composition | Region sequence |
|---|---|
| Shell | Sidebar + header → main landmark → route content, with global overlay and feedback hosts |
| Dashboard | Header → date and scope → KPI cards → independent widgets → detail drill-down |
| Collection | Header → local toolbar → table or list → pagination, with selection toolbar when active |
| Detail | Identity and actions → summary → local tabs → independently loaded related panels |
| Form | Title and context → error summary → field sections → save and cancel |
| Advanced table | Toolbar → column headers and rows → selection summary → pagination |
| Pipeline | Selector and filters → stage summaries → bounded columns → contextual move controls |
| Calendar | Date and view controls → grid or agenda → event detail surface |
| Commercial document | Identity and version → customer → lines → exact totals → actions and history |
| Analytics | Scope and period → metric summary → chart and equivalent table → authorized drill-down |
| Authentication | Neutral identity → form → safe status → recovery navigation |
| Settings and administration | Section navigation → scoped form or collection → confirmation and save |

Dialogs and drawers overlay the current context under PAT-013. A failed region remains local where possible. Route-level denial uses TPL-013. These compositions carry no final route, brand or visual approval.

## Domain composition map

| Domain | Template families |
|---|---|
| Organization & Access | TPL-010, TPL-012, TPL-013, scoped TPL-002 and TPL-004 |
| Customer Management | TPL-002, TPL-003, TPL-004, TPL-007 |
| Sales Lifecycle | TPL-002, TPL-003, TPL-004, TPL-005, TPL-007 |
| Commercial Management | TPL-002, TPL-004, TPL-008 |
| Productivity & Collaboration | TPL-002, TPL-004, TPL-006, TPL-007 |
| Sales Intelligence | TPL-001, TPL-009 with VIZ and WGT contracts |
| Notifications & Auditability | TPL-002, TPL-007 where authorized, contextual notices |
| Settings & Global Utilities | TPL-011, TPL-002 and shell overlays |

The [feature mapping](../ui-patterns/domain-traceability.md) identifies presentation for individual features. Server-only operations may inherit a related surface without introducing a route.

## Conceptual wireframes

The diagrams describe reading order and ownership. They contain no approved visual assets.

```text
Authenticated shell
+------------+----------------------------------+
| Navigation | Header and global controls       |
|            +----------------------------------+
|            | Page title        Primary action |
|            | Local filters and actions        |
|            | Feature content                  |
+------------+----------------------------------+
| Overlay and feedback hosts use layer roles    |
```

```text
Dashboard
+-----------------------------------------------+
| Title                       Edit layout       |
| Period and scope                              |
| KPI           | KPI           | KPI           |
| Trend                         | Pipeline      |
| Geography                     | Activity      |
+-----------------------------------------------+
```

```text
Record detail
+-----------------------------------------------+
| Identity and status             Action menu   |
| Summary                          Context       |
| Related tabs                                  |
| Selected panel                                |
+-----------------------------------------------+
```

```text
Collection
+-----------------------------------------------+
| Title                          Create         |
| Search | Filters | Columns | Export           |
| Column headers                                |
| Rows with local actions                       |
| Selection summary              Pagination     |
+-----------------------------------------------+
```

Mobile reads regions in order. Navigation moves into its modal surface. The dashboard stacks widgets and the detail context follows the summary. Tables retain labeled access to essential fields.
