# Product release roadmap

The approved sequence defines implementation milestones. Dashboard design begins during design phases. Feature-level allocations in the [feature catalog](feature-catalog.md) are proposals. A module can span releases.

## REL-0.1 — Application Foundations

- Authentication foundation.
- Authorization foundation.
- Localization.
- Theme system.
- App Shell.
- Design System.
- Database foundation.
- API foundation.

**Proposed gate** — Review server-side access controls, persistence and API foundations with the app shell and design system.

## REL-0.2 — Core Customer Management

- Contacts.
- Companies.
- Users.
- Teams.
- Roles.
- Permissions.

**Proposed gate** — Validate scoped customer records and administrative role and team workflows.

## REL-0.3 — Sales Management

- Leads.
- Deals.
- Multiple pipelines.
- Kanban.
- Drag-and-drop.

**Proposed gate** — Validate lead qualification, deal progression and accessible pipeline movement.

## REL-0.4 — Commercial Management

- Products.
- Services.
- Pricing.
- Price lists.
- Quotes.
- Orders.

**Proposed gate** — Validate pricing, quote totals and quote-to-order workflows against specified rules.

## REL-0.5 — Productivity

- Tasks.
- Activities.
- Calendar.
- Notifications.

**Proposed gate** — Validate linked tasks, calendar events and permission-aware notifications.

## REL-0.6 — Intelligence & Analytics

- Global sales map.
- Geographic flows.
- Advanced charts.
- Reports.
- Customizable dashboard.

**Proposed gate** — Validate scoped metrics, geographic flows and persistent dashboard layouts.

## REL-0.7 — Advanced Utilities

- Import and export.
- Command palette.
- Global search.
- Custom fields.
- Audit log interface.
- Remaining cross-cutting utilities.

**Proposed gate** — Validate permission-aware import and export, search and audit views.

## REL-1.0 — Complete CRM Platform

- Remaining approved capabilities.
- Security hardening.
- Accessibility verification.
- Performance optimization.
- Automated testing.
- Visual polish.
- Final release validation.

**Proposed gate** — Review remaining scope and collect security, accessibility, performance and release test evidence.

## Cross-release dependencies

REL-0.1 establishes authentication, authorization, database, API and design foundations. Security and audit foundations must precede sensitive operations. REL-0.2 supplies customer and team records for sales workflows in REL-0.3. Commercial documents in REL-0.4 depend on sales and customer records. Productivity in REL-0.5 links to those records. Intelligence in REL-0.6 depends on meaningful scoped data. REL-0.7 expands shared utilities and the audit interface. REL-1.0 verifies and completes remaining approved scope.

## Allocation strategy

The module catalog records primary releases. The feature catalog proposes individual allocations, including early session, preference and audit foundations. Detailed dependencies, acceptance criteria and feature-level allocations require review. Release dates are undefined.

## Modules spanning releases

| Module | Foundation | Primary delivery | Later enhancement |
|---|---|---|---|
| MOD-18 | REL-0.1 security audit events | REL-0.7 audit interface | Further scope reviewed for REL-1.0 |
| MOD-20 | REL-0.1 password, sessions and preference foundations | REL-0.7 profile experience | Remaining acceptance review in REL-1.0 |
| MOD-02 | REL-0.1 shared access and data foundations | REL-0.6 dashboard and geographic intelligence | Remaining acceptance review in REL-1.0 |

These are proposed allocations. Security and audit controls apply before sensitive operations in every release.
