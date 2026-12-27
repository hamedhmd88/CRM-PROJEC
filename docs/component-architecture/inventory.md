# Master Component Inventory

Specification only. Each ID denotes a review unit, sometimes a family of closely related aliases with one owner. Counts measure review units, not future source files. Rejected units remain visible for traceability. Primary feature associations are in [feature traceability](feature-traceability.md). Shared primitives also serve downstream compositions through the dependency rules in [architecture](architecture.md).

## Classification legend

Layers follow the seven-layer architecture. Ownership follows layer 2–3 Frontend Foundations, layer 4 Shared UI, layer 5 Application Shell and layer 6 feature teams. Layer 1 owns tokens. Layer 7 owns route composition. Reuse follows the layer except feature components stay within their feature. Source labels describe proposals and confer no approval. Priority 1 establishes foundations, 2 follows feature needs, 3 requires evidence, 4 means excluded or deferred. Verification is planned for every unit. Status is Proposed unless marked excluded or deferred.

Source N = native HTML, R = Radix-based conditional primitive, C = custom shared composition, F = feature-specific, H = headless integration conditional, X = excluded or deferred. Each family supplies common classification and verification requirements. Dependencies are the lower layers plus the named source capability. The rendering boundary follows the architecture and contract rules.

## Actions — 7

Name, activation and focus; preserve native button/link semantics. Accessibility complexity Low, motion Low, localization Low. Verify keyboard and names, theme and locale, reduced motion and responsive behavior.

| ID | Name | Layer | Source | Priority | Primary modules | Status |
|---|---|---:|---|---:|---|---|
| CMP-001 | Button | 3 | N · Native HTML | 1 | MOD-21 | Proposed |
| CMP-002 | Icon Button | 3 | N · Native HTML | 1 | Supporting primitive / composition | Proposed |
| CMP-003 | Button Group / Toggle Group | 4 | R · Radix-based | 2 | Supporting primitive / composition | Proposed |
| CMP-004 | Split Button | 4 | C · Custom Shared UI / composition | 3 | Supporting primitive / composition | Proposed |
| CMP-005 | Toggle | 3 | R · Radix-based | 2 | Supporting primitive / composition | Proposed |
| CMP-006 | Link | 3 | N · Native HTML | 1 | MOD-17 | Proposed |
| CMP-007 | Floating Action | 3 | X · Rejected / deferred | 4 | Supporting primitive / composition | Excluded |

## Forms — 15

Label, description, validation and value ownership; feature owns rules. Accessibility complexity High, motion Low, localization Medium. Verify keyboard and names, theme and locale, reduced motion and responsive behavior.

| ID | Name | Layer | Source | Priority | Primary modules | Status |
|---|---|---:|---|---:|---|---|
| CMP-008 | Input / Search Input / Password Input | 3 | N · Native HTML | 1 | MOD-01, MOD-08 | Proposed |
| CMP-009 | Textarea | 3 | N · Native HTML | 1 | Supporting primitive / composition | Proposed |
| CMP-010 | Number / Currency / Percentage Input | 4 | C · Custom Shared UI / composition | 1 | MOD-06, MOD-08 | Proposed |
| CMP-011 | Checkbox | 3 | N · Native HTML | 1 | MOD-01 | Proposed |
| CMP-012 | Radio Group | 3 | N · Native HTML | 1 | Supporting primitive / composition | Proposed |
| CMP-013 | Switch | 3 | R · Radix-based | 2 | Supporting primitive / composition | Proposed |
| CMP-014 | Select | 3 | R · Radix-based | 1 | MOD-04, MOD-05, MOD-06, MOD-08, MOD-12, MOD-19 | Proposed |
| CMP-015 | Multi Select / Combobox / Autocomplete | 4 | R · Radix-based | 2 | MOD-03, MOD-14, MOD-15, MOD-16, MOD-22 | Proposed |
| CMP-016 | Slider / Range Slider | 3 | R · Radix-based | 2 | MOD-06, MOD-07 | Proposed |
| CMP-017 | Date / Date Range / Time Picker | 4 | C · Custom Shared UI / composition | 2 | MOD-06, MOD-09, MOD-11, MOD-12 | Proposed |
| CMP-018 | File Input / File Upload | 4 | N · Native HTML | 1 | Supporting primitive / composition | Proposed |
| CMP-019 | Tag Input | 4 | C · Custom Shared UI / composition | 2 | MOD-03, MOD-19 | Proposed |
| CMP-020 | Field / Field Group | 4 | C · Custom Shared UI / composition | 1 | MOD-03, MOD-04, MOD-05, MOD-06, MOD-07, MOD-12, MOD-14, MOD-15, MOD-16, MOD-17, MOD-19, MOD-20 | Proposed |
| CMP-021 | Form Error | 4 | C · Custom Shared UI / composition | 1 | MOD-22 | Proposed |
| CMP-022 | Form Section | 4 | C · Custom Shared UI / composition | 2 | Supporting primitive / composition | Proposed |

## Data display — 11

Presentation only; domain supplies labels and values. Accessibility complexity Medium, motion Low, localization Medium. Verify keyboard and names, theme and locale, reduced motion and responsive behavior.

| ID | Name | Layer | Source | Priority | Primary modules | Status |
|---|---|---:|---|---:|---|---|
| CMP-023 | Badge / Status Badge | 3 | C · Custom Shared UI / composition | 1 | MOD-05, MOD-06, MOD-07, MOD-08, MOD-11, MOD-17, MOD-21 | Proposed |
| CMP-024 | Avatar / Avatar Group | 3 | C · Custom Shared UI / composition | 2 | MOD-03, MOD-20 | Proposed |
| CMP-025 | Card / Glass Card | 3 | C · Custom Shared UI / composition | 1 | Supporting primitive / composition | Proposed |
| CMP-026 | Metric Card / KPI Card / Stat | 4 | C · Custom Shared UI / composition | 1 | MOD-02 | Proposed |
| CMP-027 | Description List / Data List | 3 | N · Native HTML | 1 | MOD-04, MOD-08, MOD-10, MOD-11, MOD-14, MOD-15, MOD-16, MOD-18 | Proposed |
| CMP-028 | Progress Bar / Progress Ring | 3 | N · Native HTML | 2 | Supporting primitive / composition | Proposed |
| CMP-029 | Meter / Gauge | 4 | C · Custom Shared UI / composition | 3 | Supporting primitive / composition | Proposed |
| CMP-030 | Timeline / Activity Feed | 4 | C · Custom Shared UI / composition | 2 | MOD-05, MOD-06, MOD-07, MOD-09, MOD-10, MOD-14, MOD-15, MOD-21 | Proposed |
| CMP-031 | Accordion / Collapsible | 3 | R · Radix-based | 2 | Supporting primitive / composition | Proposed |
| CMP-032 | Separator | 3 | N · Native HTML | 1 | Supporting primitive / composition | Proposed |
| CMP-033 | Tooltip | 2 | R · Radix-based | 1 | Supporting primitive / composition | Proposed |

## Navigation — 11

Route and permission context supplied by shell; server authorizes. Accessibility complexity High, motion Medium, localization High. Verify keyboard and names, theme and locale, reduced motion and responsive behavior.

| ID | Name | Layer | Source | Priority | Primary modules | Status |
|---|---|---:|---|---:|---|---|
| CMP-034 | Sidebar / Sidebar Item / Sidebar Group | 5 | C · Custom Shared UI / composition | 1 | Supporting primitive / composition | Proposed |
| CMP-035 | Header | 5 | C · Custom Shared UI / composition | 1 | Supporting primitive / composition | Proposed |
| CMP-036 | Breadcrumb | 4 | C · Custom Shared UI / composition | 1 | MOD-21 | Proposed |
| CMP-037 | Tabs | 3 | R · Radix-based | 1 | Supporting primitive / composition | Proposed |
| CMP-038 | Navigation Menu | 3 | R · Radix-based | 2 | Supporting primitive / composition | Proposed |
| CMP-039 | Pagination | 4 | C · Custom Shared UI / composition | 1 | Supporting primitive / composition | Proposed |
| CMP-040 | Stepper | 4 | C · Custom Shared UI / composition | 2 | Supporting primitive / composition | Proposed |
| CMP-041 | Command Palette / Global Search | 6 | F · Feature-specific | 2 | MOD-21 | Proposed |
| CMP-042 | Mobile Navigation | 5 | C · Custom Shared UI / composition | 1 | Supporting primitive / composition | Proposed |
| CMP-043 | Language / Theme Switcher | 4 | C · Custom Shared UI / composition | 1 | MOD-19, MOD-20 | Proposed |
| CMP-044 | User Menu | 5 | C · Custom Shared UI / composition | 1 | Supporting primitive / composition | Proposed |

## Overlays — 7

Focus containment and restoration; caller owns action. Accessibility complexity High, motion Medium, localization High. Verify keyboard and names, theme and locale, reduced motion and responsive behavior.

| ID | Name | Layer | Source | Priority | Primary modules | Status |
|---|---|---:|---|---:|---|---|
| CMP-045 | Dialog | 2 | R · Radix-based | 1 | Supporting primitive / composition | Proposed |
| CMP-046 | Alert / Confirmation Dialog | 4 | R · Radix-based | 1 | MOD-03, MOD-05, MOD-09, MOD-10, MOD-14 | Proposed |
| CMP-047 | Drawer / Sheet | 4 | R · Radix-based | 2 | Supporting primitive / composition | Proposed |
| CMP-048 | Popover | 2 | R · Radix-based | 2 | Supporting primitive / composition | Proposed |
| CMP-049 | Dropdown / Context Menu | 2 | R · Radix-based | 1 | MOD-21 | Proposed |
| CMP-050 | Overlay | 3 | C · Custom Shared UI / composition | 1 | Supporting primitive / composition | Proposed |
| CMP-051 | Fullscreen Overlay | 3 | X · Rejected / deferred | 4 | Supporting primitive / composition | Excluded |

## Feedback — 6

Semantic message and announcement; operation owner supplies outcome. Accessibility complexity High, motion Medium, localization High. Verify keyboard and names, theme and locale, reduced motion and responsive behavior.

| ID | Name | Layer | Source | Priority | Primary modules | Status |
|---|---|---:|---|---:|---|---|
| CMP-052 | Toast | 4 | H · Headless integration (conditional) | 1 | MOD-17 | Proposed |
| CMP-053 | Alert / Banner / Inline Feedback | 4 | C · Custom Shared UI / composition | 1 | MOD-01, MOD-03, MOD-05, MOD-07, MOD-11, MOD-15, MOD-17, MOD-18 | Proposed |
| CMP-054 | Spinner / Loading Indicator / Skeleton | 3 | C · Custom Shared UI / composition | 1 | Supporting primitive / composition | Proposed |
| CMP-055 | Empty / Error / Permission Denied / Not Found State | 4 | C · Custom Shared UI / composition | 1 | MOD-01 | Proposed |
| CMP-056 | Offline / Retry State | 4 | C · Custom Shared UI / composition | 2 | MOD-17 | Proposed |
| CMP-057 | Progress / Partial Success / Action Required Feedback | 4 | C · Custom Shared UI / composition | 2 | Supporting primitive / composition | Proposed |

## Collections — 10

Render typed rows; feature owns queries, grants and mutations. Accessibility complexity High, motion Medium, localization High. Verify keyboard and names, theme and locale, reduced motion and responsive behavior. Also verify paging, permissions and selection.

| ID | Name | Layer | Source | Priority | Primary modules | Status |
|---|---|---:|---|---:|---|---|
| CMP-058 | DataTable | 4 | H · Headless integration (conditional) | 1 | MOD-01, MOD-03, MOD-04, MOD-05, MOD-06, MOD-08, MOD-09, MOD-10, MOD-13, MOD-14, MOD-15, MOD-16, MOD-18, MOD-20 | Proposed |
| CMP-059 | Table Toolbar / Table Search | 4 | C · Custom Shared UI / composition | 1 | Supporting primitive / composition | Proposed |
| CMP-060 | Filter Bar / Filter Builder / Filter Chip | 4 | C · Custom Shared UI / composition | 1 | MOD-02, MOD-07, MOD-13, MOD-15, MOD-17, MOD-18, MOD-21 | Proposed |
| CMP-061 | Column Visibility / Column Header | 4 | C · Custom Shared UI / composition | 2 | Supporting primitive / composition | Proposed |
| CMP-062 | Row Selection / Bulk Action Bar | 4 | C · Custom Shared UI / composition | 2 | MOD-03, MOD-04, MOD-05, MOD-06 | Proposed |
| CMP-063 | Row Action Menu / Expandable Row | 4 | C · Custom Shared UI / composition | 2 | Supporting primitive / composition | Proposed |
| CMP-064 | Editable Cell | 4 | C · Custom Shared UI / composition | 3 | Supporting primitive / composition | Proposed |
| CMP-065 | Table Pagination | 4 | C · Custom Shared UI / composition | 1 | Supporting primitive / composition | Proposed |
| CMP-066 | Virtualized Collection | 4 | H · Headless integration (conditional) | 3 | Supporting primitive / composition | Proposed |
| CMP-067 | Responsive Data List | 4 | C · Custom Shared UI / composition | 2 | Supporting primitive / composition | Proposed |

## Visualization — 9

Render authorized aggregates with units and accessible data alternative. Accessibility complexity High, motion High, localization High. Verify keyboard and names, theme and locale, reduced motion and responsive behavior. Also reconcile data, disposal and alternatives.

| ID | Name | Layer | Source | Priority | Primary modules | Status |
|---|---|---:|---|---:|---|---|
| CMP-068 | Chart Container / Chart Card | 4 | H · Headless integration (conditional) | 2 | Supporting primitive / composition | Proposed |
| CMP-069 | Chart Legend / Tooltip / Controls | 4 | C · Custom Shared UI / composition | 2 | Supporting primitive / composition | Proposed |
| CMP-070 | Sparkline | 4 | C · Custom Shared UI / composition | 3 | Supporting primitive / composition | Proposed |
| CMP-071 | Line / Area / Bar / Stacked Chart | 4 | H · Headless integration (conditional) | 2 | MOD-02, MOD-04, MOD-05, MOD-08, MOD-13, MOD-16 | Proposed |
| CMP-072 | Donut / Funnel Chart | 4 | H · Headless integration (conditional) | 2 | MOD-02, MOD-13 | Proposed |
| CMP-073 | Heatmap / Radar / Scatter / Treemap / Sankey | 4 | X · Rejected / deferred | 4 | Supporting primitive / composition | Deferred |
| CMP-074 | Geographic Visualization / Sales Flow Map | 6 | F · Feature-specific | 3 | MOD-02, MOD-13 | Proposed |
| CMP-075 | Dashboard Widget / Widget Grid / Widget Configuration | 6 | F · Feature-specific | 2 | MOD-02, MOD-20 | Proposed |
| CMP-076 | Animated Metric / Goal Progress | 4 | C · Custom Shared UI / composition | 3 | Supporting primitive / composition | Proposed |

## Workflow — 7

Render schedules and transitions; feature validates changes. Accessibility complexity High, motion High, localization High. Verify keyboard and names, theme and locale, reduced motion and responsive behavior.

| ID | Name | Layer | Source | Priority | Primary modules | Status |
|---|---|---:|---|---:|---|---|
| CMP-077 | Kanban Board / Column / Card | 6 | F · Feature-specific | 2 | MOD-07, MOD-11 | Proposed |
| CMP-078 | Drag Handle | 3 | H · Headless integration (conditional) | 2 | MOD-07, MOD-12 | Proposed |
| CMP-079 | Calendar Container / Calendar Event | 6 | F · Feature-specific | 2 | MOD-12 | Proposed |
| CMP-080 | Task Item / Task List / Checklist | 6 | F · Feature-specific | 2 | MOD-11 | Proposed |
| CMP-081 | Assignee Picker | 4 | C · Custom Shared UI / composition | 2 | MOD-05, MOD-11, MOD-16 | Proposed |
| CMP-082 | Priority / Deadline Indicator | 4 | C · Custom Shared UI / composition | 2 | MOD-11 | Proposed |
| CMP-083 | Recurrence Editor | 6 | F · Feature-specific | 3 | MOD-11 | Proposed |

## Commercial and files — 8

Render values and progress; server owns pricing, authorization and file validation. Accessibility complexity High, motion Medium, localization High. Verify keyboard and names, theme and locale, reduced motion and responsive behavior.

| ID | Name | Layer | Source | Priority | Primary modules | Status |
|---|---|---:|---|---:|---|---|
| CMP-084 | Line Item Editor / Product Picker / Quantity Control | 6 | F · Feature-specific | 2 | MOD-06, MOD-09, MOD-10 | Proposed |
| CMP-085 | Money Display | 3 | C · Custom Shared UI / composition | 1 | MOD-09, MOD-10 | Proposed |
| CMP-086 | Discount Control / Tax Summary | 6 | F · Feature-specific | 2 | MOD-08, MOD-09 | Proposed |
| CMP-087 | Document Summary | 6 | F · Feature-specific | 2 | MOD-09, MOD-10 | Proposed |
| CMP-088 | Attachment List / Upload Queue | 4 | C · Custom Shared UI / composition | 2 | MOD-03 | Proposed |
| CMP-089 | File Preview | 4 | C · Custom Shared UI / composition | 3 | Supporting primitive / composition | Proposed |
| CMP-090 | Import Preview / Import Progress | 6 | F · Feature-specific | 2 | MOD-03, MOD-22 | Proposed |
| CMP-091 | Export Control | 4 | C · Custom Shared UI / composition | 2 | MOD-09, MOD-10, MOD-13, MOD-18, MOD-22 | Proposed |

## CRM compositions — 8

Feature maps domain data to view models; no shared business rules. Accessibility complexity Medium, motion Medium, localization High. Verify keyboard and names, theme and locale, reduced motion and responsive behavior.

| ID | Name | Layer | Source | Priority | Primary modules | Status |
|---|---|---:|---|---:|---|---|
| CMP-092 | Contact Summary / Company Summary | 6 | F · Feature-specific | 2 | MOD-03, MOD-04, MOD-06, MOD-10 | Proposed |
| CMP-093 | Lead Summary / Deal Summary | 6 | F · Feature-specific | 2 | MOD-03, MOD-04, MOD-05, MOD-06 | Proposed |
| CMP-094 | Owner and Assignee Display | 6 | F · Feature-specific | 2 | MOD-03, MOD-04, MOD-06 | Proposed |
| CMP-095 | Pipeline Stage Indicator / Lead Score Display | 6 | F · Feature-specific | 2 | MOD-05 | Proposed |
| CMP-096 | Customer Activity Timeline | 6 | F · Feature-specific | 2 | MOD-02, MOD-03, MOD-04, MOD-06, MOD-11 | Proposed |
| CMP-097 | Quote Status / Order Status | 6 | F · Feature-specific | 2 | MOD-09, MOD-10 | Proposed |
| CMP-098 | Team Summary / Permission Summary | 6 | F · Feature-specific | 2 | Supporting primitive / composition | Proposed |
| CMP-099 | Audit Event Display | 6 | F · Feature-specific | 2 | Supporting primitive / composition | Proposed |

## Supporting relationships

Button and Icon Button support menus and toolbars. Fields compose native controls and Form Error. Dialog owns focus for confirmation and editing. Card provides surface only, with selective Glass Card material. Table Toolbar, Column Header, Row Action Menu and Table Pagination compose around DataTable. Chart Container owns lifecycle and Chart Legend provides equivalent controls. Audit Event Display and Team Summary consume typed projections. File Preview requires safe media handling. Progress and feedback use confirmed values. Tabs, navigation, shell and layout primitives support routes across modules. CMP-007 and CMP-051 lack a justified persistent use case. CMP-073 remains deferred until a specific approved report needs a supported encoding. Split Button and editable cells require evidence of repeated use. A supporting unit may have no primary feature assignment while still serving feature compositions.

## Source and verification responsibilities

| Source | Dependency and verification |
|---|---|
| N | Browser semantics with owned styling and accessible labels |
| R | Reviewed primitive and owned wrapper with focus and keyboard tests |
| C | Owned composition of lower layers with state and locale tests |
| F | Feature view with typed DTOs and server permission tests |
| H | Conditional adapter with dependency, lifecycle and interaction checks |
| X | No implementation. Reconsider only with evidence and approval |

## Classification totals

| Dimension | Review units |
|---|---|
| Layer | 2 has 4, 3 has 26, 4 has 46, 5 has 4, 6 has 19 |
| Source | N has 11, R has 15, C has 44, F has 19, H has 7, X has 3 |
| Priority | 1 has 39, 2 has 48, 3 has 9, 4 has 3 |

The foundation and route layers own rules and composition rather than inventory units. No component is implemented or verified. Complex overlay, table, drag and chart units carry high accessibility review effort. Locale-sensitive formatting and text expansion require both language fixtures. Chart, grid and glass rendering require performance evidence.

## Phase 09 source classification reconciliation

The 99 inventory units retain their identifiers and ownership. The original source column records a preferred technical approach. Ownership, interaction engine, source provenance and visual implementation are independent dimensions. The following source candidates remain conditional. No source was imported. CRM tokens, material and interaction rules govern all styling.

| Candidate | Inventory | Owner | Interaction engine | Visual ownership | Preferred strategy | Rationale and adaptation |
|---|---|---|---|---|---|---|
| Button | CMP-001 | Foundations | Native | Native CRM | Native implementation | Simple semantics |
| Input | CMP-008 | Foundations | Native | Native CRM | Native implementation | Preserve native input attributes |
| Textarea | CMP-009 | Foundations | Native | Native CRM | Native implementation | Native text entry |
| Checkbox | CMP-011 | Foundations | Native | Native CRM | Native implementation | Native checked and mixed state |
| Radio Group | CMP-012 | Foundations | Native | Native CRM | Native implementation | Group with fieldset and legend |
| Switch | CMP-013 | Foundations | Radix candidate | CRM wrapper | Selective shadcn source candidate | Adapt labels and state semantics |
| Select | CMP-014 | Foundations | Native or Radix | CRM wrapper | Selective shadcn source candidate | Use native select for simple cases |
| Combobox | CMP-015 | Shared UI | Reviewed combobox primitive | CRM composition | Conditional | Validate actual combobox engine and keyboard support |
| Dialog | CMP-045 | Foundations | Radix candidate | CRM wrapper | Selective shadcn source candidate | Adapt focus and portal behavior |
| Alert Dialog | CMP-046 | Shared UI | Radix candidate | CRM wrapper | Selective shadcn source candidate | Preserve safe default focus |
| Sheet | CMP-047 | Shared UI | Radix dialog candidate | CRM composition | Selective shadcn source candidate | Use logical edges and modal focus |
| Drawer | CMP-047 | Shared UI | Dialog composition | CRM composition | Conditional | Require touch and focus evidence |
| Dropdown Menu | CMP-049 | Foundations | Radix candidate | CRM wrapper | Selective shadcn source candidate | Review keyboard and collision handling |
| Context Menu | CMP-049 | Foundations | Radix candidate | CRM wrapper | Selective shadcn source candidate | Provide visible action alternative |
| Popover | CMP-048 | Foundations | Radix candidate | CRM wrapper | Selective shadcn source candidate | Verify focus and dismissal |
| Tooltip | CMP-033 | Foundations | Radix candidate | CRM wrapper | Selective shadcn source candidate | Essential information remains visible |
| Tabs | CMP-037 | Foundations | Radix candidate | CRM wrapper | Selective shadcn source candidate | Verify direction and activation |
| Accordion | CMP-031 | Foundations | Radix candidate | CRM wrapper | Selective shadcn source candidate | Use only for disclosure |
| Command Palette | CMP-041 | Feature | Reviewed search interaction | CRM feature composition | Conditional | Search ownership and permission remain local |
| Pagination | CMP-039 | Shared UI | Native links and buttons | CRM composition | Custom CRM | Bind to query state |
| Skeleton | CMP-054 | Foundations | CSS | CRM wrapper | Custom CRM | Static reduced motion fallback |
| Badge | CMP-023 | Foundations | Native text | CRM wrapper | Native implementation | Semantic labels and tokens |
| Avatar | CMP-024 | Foundations | Native image | CRM wrapper | Custom CRM | Privacy and text fallback |
| Progress | CMP-028 | Foundations | Native progress | CRM wrapper | Native implementation | Real progress only |
| Form composition | CMP-020 | Shared UI | Native and form adapter | CRM composition | Selective shadcn source candidate | Keep form state and validation in feature |

The [shadcn component documentation](https://ui.shadcn.com/docs/components) and [Radix button example](https://ui.shadcn.com/docs/components/radix/button) were consulted on 2026-12-27. The catalog offers different primitive bases. Review the selected files, license, dependencies and provenance before any authorized import. Adapt all styles to CRM semantic tokens. The CRM owner maintains imported code and tests. Verify focus, keyboard, RTL, themes, bundle and security. No CLI was run. Native controls remain preferred where sufficient. No new inventory units or tokens are required.
