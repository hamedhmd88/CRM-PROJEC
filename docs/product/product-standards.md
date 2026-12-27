# Shared product standards

These are planned cross-cutting requirements. Compliance requires future implementation and verification. Detailed specifications remain pending.

## STD-001 — Internationalization

- English and Persian.
- Complete translation coverage.
- LTR and RTL.
- Locale-aware typography.
- Locale-aware validation messages.
- Locale-aware feedback and notifications.
- Locale-aware tables, charts, and calendars.
- Bidirectional text handling.
- Direction-aware icons.
- Direction-aware layout and animation.
- Locale persistence.
- Persian numeral formatting.
- Appropriate handling of identifiers, emails, URLs, and technical values.
- Gregorian and Jalali calendar support.
- Locale-aware dates, times, numbers, and currencies.
- Timezone-aware display.

Persist canonical values independently of presentation formatting.

Detailed storage and conversion rules remain pending.

## STD-002 — Theme and Visual Design

- Light theme.
- Dark theme.
- System theme.
- Semantic design tokens.
- Premium glassmorphism.
- Selective frosted and liquid glass effects.
- Subtle grain and noise.
- Accessible contrast.
- Appropriate surface opacity.
- Consistent visual hierarchy.
- Locale-specific typography.
- Responsive layouts.

## STD-003 — Motion

- Shared motion system.
- Micro-interactions.
- Enter and exit animations.
- Page transitions.
- Overlay transitions.
- Drag-and-drop feedback.
- Animated data visualization.
- Reduced-motion support.
- Performance-conscious animations.
- Direction-aware motion.

## STD-004 — Data Tables

- Sorting.
- Filtering.
- Searching.
- Pagination.
- Row selection.
- Bulk actions.
- Column visibility.
- Column resizing.
- Column reordering.
- Custom cells.
- Row actions.
- Loading states.
- Empty states.
- Error states.
- Responsive behavior.
- Accessible keyboard interactions.
- Server-side data operations where appropriate.
- Virtualization where justified.

## STD-005 — Forms

- Client-side and server-side validation.
- Accessible labels.
- Required and optional field states.
- Field-level errors.
- Form-level errors.
- Dynamic fields.
- Conditional fields.
- Dirty-state handling.
- Submission feedback.
- Pending states.
- Duplicate submission prevention.
- Unsaved changes handling.
- Locale-aware inputs.

## STD-006 — CRUD Operations

- Create.
- Read.
- Update.
- Delete.
- Bulk operations.
- Appropriate confirmation patterns.
- Archive and restore where applicable.
- Permission-aware actions.
- Consistent operation feedback.
- Data integrity protection.

Do not assume every entity supports every CRUD operation.

Audit logs and protected system resources require separate restrictions.

## STD-007 — Overlays

- Modal.
- Drawer.
- Dialog.
- Popover.
- Tooltip.
- Dropdown.
- Confirmation dialog.
- Focus management.
- Keyboard dismissal where appropriate.
- Responsive behavior.
- RTL and LTR support.

## STD-008 — Feedback and Page States

- Toast.
- Alert.
- Inline feedback.
- Progress indicators.
- Loading.
- Skeleton.
- Empty.
- Error.
- Success.
- Pending.
- Permission denied.
- Not found.
- Disabled.
- Retry.
- Connection recovery where applicable.

## STD-009 — Navigation

- Collapsible sidebar.
- Nested navigation.
- Permission-aware navigation.
- Active route state.
- Breadcrumbs.
- Tabs.
- Global search.
- Command palette.
- Favorites.
- Responsive navigation.
- Keyboard navigation.
- RTL and LTR mirroring.

## STD-010 — Accessibility

Target WCAG 2.2 AA.

Include keyboard navigation, accessible names, semantic structure, focus visibility, focus management, contrast, screen reader compatibility, accessible data presentation, reduced motion, and alternatives to drag-and-drop.

Do not claim compliance until verified through future testing.

## STD-011 — Responsive Design

Support mobile, tablet, desktop, large desktop, and ultrawide layouts.

Exact breakpoints and responsive behavior will be defined during the design phases.

## STD-012 — Data Integrity

- Valid relationships.
- Consistent state transitions.
- Server-side validation.
- Appropriate transactions.
- Duplicate handling.
- Referential integrity.
- Safe deletion behavior.
- Auditability.

## STD-013 — Performance

- Appropriate pagination.
- Lazy loading.
- Efficient queries.
- Appropriate caching.
- Code splitting where justified.
- Efficient rendering.
- Large dataset support.
- Performance-conscious charts.
- Performance-conscious motion.

## STD-014 — Testing

- Unit testing.
- Integration testing.
- End-to-end testing.
- Visual testing.
- Accessibility testing.
- Security validation.
- Performance testing.
- RTL and LTR testing.
- Theme testing.

Testing tools remain candidates.

## STD-015 — Documentation and AI Engineering

- Incremental documentation.
- Single source of truth.
- Stable identifiers.
- Traceability.
- Architecture Decision Records.
- Agent instruction files.
- Context engineering.
- Memory engineering.
- Harness engineering.
- Loop engineering.
- Agent skills.
- Structured review workflows.
- Evidence-based validation reports.

Do not implement the agent infrastructure yet.

## STD-016 — Git

- Primary branch: main.
- Conventional Commits.
- Meaningful engineering checkpoints.
- Reviewable changes.
- No secrets in version control.
- No generated dependency directories in version control.

---

## STD-017 — Dashboard intelligence

The flagship dashboard uses meaningful CRM data. Support interactive geographic distribution, defined sales flows, country selection, tooltips, drill-down, zoom, pan, date and regional filters. Provide responsive light and dark views, reduced motion and accessible non-map alternatives. Flow semantics and aggregation remain pending.

Users can add, remove, reorder, drag, resize and configure widgets, persist and restore layouts, and use accessible alternatives. Responsive grids must respect size constraints, permissions and data scopes.

## STD-018 — Data visualization

Select visualizations for business meaning and usability. Planned families include KPI cards, line, area, bar, stacked bar, pie, donut, radial, radar, funnel, heatmap, scatter, Sankey, treemap, gauge, geographic maps and flows, and activity timelines.

Shared visualizations must address semantic colors, themes, legends, tooltips, axes, labels, localized numbers, dates and currencies, RTL/LTR, responsive sizing, loading, empty and error states, animation, reduced motion, accessibility, aggregation and performance. Library selection remains open.

## STD-019 — Security and authorization

Enforce authentication, granular permissions and record access on the server. Protect against privilege escalation and loss of all administrative access. Protect system roles, sessions and passwords. Validate server inputs and audit sensitive operations with redaction.

Exports, search, notifications and widgets must respect authorization. Isolate sensitive data and caches. Proposed roles are Super Admin, Admin, Sales Manager, Sales Representative, Analyst, Viewer and Custom Roles. Proposed scopes are Own, Assigned, Team and All Records. Exact permissions and role definitions await Phase 02.

Illustrative identifiers include contacts.view, contacts.create, contacts.update, contacts.delete, contacts.export, deals.view, deals.create, deals.update, deals.delete, deals.assign, deals.move_stage, users.view, users.create, users.update, users.delete, roles.manage, permissions.manage, reports.export and audit_logs.view. These are examples, not a finalized permission registry.

Sensitive business operations MUST prevent duplicate submissions, preserve historical integrity and support safe reconciliation of uncertain outcomes. Recheck current authorization and eligibility at the point of change. Technical coordination remains subject to architecture review under OQ-069. Source — Product Owner, OQ-068 and PD-025.

## STD-020 — Synthetic data

Generate deterministic, reproducible, realistic relational data with English, Persian and mixed bidirectional content. Include companies, contacts, locations, teams, roles, scopes, pipelines, stages, historical activities, sales trends, quotes, orders, events, notifications and audit records. Cover duplicates, empty states, edge cases, large tables, aggregation and performance. Use no private customer data.

Proposed profiles are Development, Demo and Stress Test. Development estimates are Users 5, Teams 3, Companies 50, Contacts 200, Leads 150, Deals 100, Products 30, Quotes 80, Orders 50, Tasks 200, Activities 500, Notifications 100 and Audit Logs 500. Illustrative Demo and Stress Test multipliers are 10x and 100x. Evaluate entity-specific scaling during database modeling.

## STD-021 — Consistent feedback and Design System

**Status:** Approved

**Source** — Product Owner, Phase 02.3 instructions, sections 24 and 63. Approval date not supplied.

All CRM feedback MUST follow shared semantic colors, typography, spacing, radius, borders, elevation, icons and motion conventions. Controlled glass and grain effects must preserve contrast. Support Light, Dark and System themes, English and Persian, RTL and LTR, responsive presentation, accessibility and reduced motion.

Centralize typed feedback, deduplication, queue and stacking behavior, manual and appropriate automatic dismissal, progress and loading-to-result transitions. Use safe retry and undo only where business rules permit. Redact sensitive errors. Critical guidance must remain available after transient feedback. Never announce success before confirmation or report an uncertain outcome as a confirmed failure. Component selection and final visual tokens remain with the Design System.
