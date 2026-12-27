# Page inventory

All entries are Proposed and Not Started. The supplied paths are conceptual candidates. Undecided means the route and presentation are open. Dedicated pages, drawers, dialogs and inline interactions will be evaluated in UI/UX design. Locale URL strategy remains open.

Proposed navigation families are Workspace, Customers, Sales, Commercial, Productivity, Insights, Administration, Settings and Profile. Final information architecture requires design review.

| Page ID | Name | Module | Conceptual route | Family | User objective | Features | Access considerations | Planning | Implementation |
|---|---|---|---|---|---|---|---|---|---|
| PAGE-001 | Login | MOD-01 | `/login` | Workspace | Sign in | F-01-01 | Public authentication entry | Proposed | Not Started |
| PAGE-002 | Dashboard | MOD-02 | `/dashboard` | Workspace | Review sales intelligence and widgets | F-02-01, F-02-03, F-02-09, F-02-12 | Permission and scope filtered | Proposed | Not Started |
| PAGE-003 | Contacts | MOD-03 | `/contacts` | Customers | Browse contacts | F-03-01, F-03-13 | Scoped contact access | Proposed | Not Started |
| PAGE-004 | Contact details | MOD-03 | `/contacts/[id]` | Customers | Inspect a contact | F-03-02, F-03-06, F-03-10, F-03-11 | Record-level access | Proposed | Not Started |
| PAGE-005 | Companies | MOD-04 | `/companies` | Customers | Browse companies | F-04-01, F-04-12 | Scoped company access | Proposed | Not Started |
| PAGE-006 | Company details | MOD-04 | `/companies/[id]` | Customers | Inspect a company | F-04-02, F-04-07, F-04-08 | Record-level access | Proposed | Not Started |
| PAGE-007 | Leads | MOD-05 | `/leads` | Sales | Review and qualify leads | F-05-01, F-05-07, F-05-08 | Scoped lead access | Proposed | Not Started |
| PAGE-008 | Deals | MOD-06 | `/deals` | Sales | Browse sales opportunities | F-06-01, F-06-11 | Scoped deal access | Proposed | Not Started |
| PAGE-009 | Pipeline board | MOD-07 | `/pipelines/[id]` | Sales | Review and move deals through stages | F-07-02, F-07-03, F-07-04, F-07-13 | Check pipeline and deal permissions | Proposed | Not Started |
| PAGE-010 | Products | MOD-08 | `/products` | Commercial | Browse products and services | F-08-01, F-08-02, F-08-06 | Commercial access | Proposed | Not Started |
| PAGE-011 | Quotes | MOD-09 | `/quotes` | Commercial | Browse quotes | F-09-01, F-09-08 | Scoped commercial access | Proposed | Not Started |
| PAGE-012 | New quote | MOD-09 | `/quotes/new` | Commercial | Compose a quote | F-09-02, F-09-04, F-09-07 | Quote creation permission | Proposed | Not Started |
| PAGE-013 | Orders | MOD-10 | `/orders` | Commercial | Browse orders | F-10-01, F-10-05 | Scoped order access | Proposed | Not Started |
| PAGE-014 | Tasks | MOD-11 | `/tasks` | Productivity | Review tasks | F-11-01, F-11-02, F-11-03 | Assigned and team scope | Proposed | Not Started |
| PAGE-015 | Calendar | MOD-12 | `/calendar` | Productivity | Review scheduled events | F-12-03, F-12-07, F-12-11, F-12-12 | Scoped event access | Proposed | Not Started |
| PAGE-016 | Activities | MOD-11 | `/activities` | Productivity | Review activity history | F-11-11, F-11-12, F-11-13, F-11-14 | Record scope applies | Proposed | Not Started |
| PAGE-017 | Analytics | MOD-13 | `/analytics` | Insights | Explore sales analytics | F-13-02, F-13-03, F-13-05, F-13-08 | Scope aggregation by permission | Proposed | Not Started |
| PAGE-018 | Reports | MOD-13 | `/reports` | Insights | Review and configure reports | F-13-01, F-13-09, F-13-11, F-13-12, F-13-13 | Report and export permissions | Proposed | Not Started |
| PAGE-019 | Users | MOD-14 | `/admin/users` | Administration | Manage users and invitations | F-14-01, F-14-03, F-14-04, F-14-06, F-14-07, F-14-11 | Administrative permission | Proposed | Not Started |
| PAGE-020 | Roles | MOD-15 | `/admin/roles` | Administration | Manage roles and permissions | F-15-01, F-15-02, F-15-05, F-15-07, F-15-09 | Restricted administration | Proposed | Not Started |
| PAGE-021 | Teams | MOD-16 | `/admin/teams` | Administration | Manage teams and membership | F-16-01, F-16-03, F-16-05, F-16-08 | Administrative permission | Proposed | Not Started |
| PAGE-022 | Audit logs | MOD-18 | `/admin/audit-logs` | Administration | Inspect audit records | F-18-01, F-18-05, F-18-09, F-18-10, F-18-11 | Restricted audit access | Proposed | Not Started |
| PAGE-023 | Settings | MOD-19 | `/settings` | Settings | Manage organization settings | F-19-01, F-19-03, F-19-04, F-19-08, F-19-12 | Settings permissions | Proposed | Not Started |
| PAGE-024 | Profile | MOD-20 | `/profile` | Profile | Manage personal preferences | F-20-01, F-20-04, F-20-05, F-20-06, F-20-07 | Current user | Proposed | Not Started |
| PAGE-025 | Invitation acceptance | MOD-01 | Undecided | Workspace | Accept an invitation | F-01-02 | Validate invitation access | Proposed | Not Started |
| PAGE-026 | Password recovery | MOD-01 | Undecided | Workspace | Recover account access | F-01-03 | Public recovery flow | Proposed | Not Started |
| PAGE-027 | Authentication states | MOD-01 | Undecided | Workspace | Explain denied access | F-01-08, F-01-09 | Avoid sensitive disclosures | Proposed | Not Started |
| PAGE-028 | Lead details | MOD-05 | Undecided | Sales | Inspect and qualify a lead | F-05-02, F-05-06, F-05-07, F-05-08 | Record-level access | Proposed | Not Started |
| PAGE-029 | Deal details | MOD-06 | Undecided | Sales | Inspect a deal | F-06-02, F-06-07, F-06-10, F-06-13 | Record-level access | Proposed | Not Started |
| PAGE-030 | Service and pricing views | MOD-08 | Undecided | Commercial | Review services and price lists | F-08-02, F-08-07, F-08-09, F-08-10 | Commercial access | Proposed | Not Started |
| PAGE-031 | Quote details | MOD-09 | Undecided | Commercial | Review quote versions and output | F-09-03, F-09-10, F-09-11, F-09-12 | Record-level access | Proposed | Not Started |
| PAGE-032 | Order details | MOD-10 | Undecided | Commercial | Review order lifecycle | F-10-02, F-10-07, F-10-10, F-10-11 | Record-level access | Proposed | Not Started |
| PAGE-033 | Notification center | MOD-17 | Undecided | Workspace | Review notifications | F-17-01, F-17-04, F-17-05, F-17-06 | Current user and record access | Proposed | Not Started |
| PAGE-034 | Administrative settings | MOD-19 | Undecided | Settings | Review security and notification settings | F-19-11, F-19-12 | Restricted settings access | Proposed | Not Started |
| PAGE-035 | Import history | MOD-22 | Undecided | Administration | Review import results | F-22-05, F-22-07, F-22-12 | Import permissions | Proposed | Not Started |
| PAGE-036 | Global search and commands | MOD-21 | Undecided | Workspace | Find permitted records and actions | F-21-01, F-21-02, F-21-09 | Permission-filter results | Proposed | Not Started |

## Phase 11 composition reconciliation

This section extends the existing inventory. All 36 identities remain Proposed and Not Started. Route strings remain conceptual. Page candidates may be realized as the indicated route, a nested route or a bounded surface after design review. The [template catalog](../page-architecture/template-system.md) owns regions and component and pattern references. The feature column above and the [feature presentation mapping](../ui-patterns/domain-traceability.md) retain scope.

Navigation uses the existing family unless a row identifies a global overlay. All rows inherit local loading, empty, error, permission, recovery and responsive states. Access follows the current feature-specific action and Data Scope. Each Figma deliverable includes the template variant and applicable interaction states. No new route is approved.

| Page | Template | Presentation | Primary action | Data | Figma emphasis | Domain module | Feature context | Components | Patterns | Visuals | Prototype |
|---|---|---|---|---|---|---|---|---|---|---|---|
| PAGE-001 | TPL-010 | Page candidate | Sign in | Session eligibility | Login variant | MOD-01 / Organization and Access | F-01-01 | CMP-008 | PAT-018, PAT-019 | — | Auth and recovery |
| PAGE-002 | TPL-001 | Page candidate | Configure layout and drill down | Metrics, widget layout and capabilities | Dashboard variant | MOD-02 / Sales Intelligence | F-02-01, F-02-03, F-02-09, F-02-12 | CMP-074, CMP-026, CMP-075 | PAT-026, PAT-022 | VIZ-007, WGT-001, WGT-005 | Layout and widget states |
| PAGE-003 | TPL-002 | Page candidate | Search and create Contacts | Scoped Contact rows | Contacts variant | MOD-03 / Customer Management | F-03-01, F-03-13 | CMP-058, CMP-062 | PAT-009, PAT-010 | — | Filter and selection |
| PAGE-004 | TPL-003 | Detail route candidate | Edit, archive and inspect activity | Contact and independent related records | Contact details variant | MOD-03 / Customer Management | F-03-02, F-03-06, F-03-10, F-03-11 | CMP-092, CMP-015, CMP-096, CMP-093 | PAT-006, PAT-004, PAT-016 | — | Tabs and actions |
| PAGE-005 | TPL-002 | Page candidate | Search and create Companies | Scoped Company rows | Companies variant | MOD-04 / Customer Management | F-04-01, F-04-12 | CMP-058, CMP-062 | PAT-009, PAT-010 | — | Filter and selection |
| PAGE-006 | TPL-003 | Detail route candidate | Inspect links and history | Company and independently authorized links | Company details variant | MOD-04 / Customer Management | F-04-02, F-04-07, F-04-08 | CMP-092, CMP-093 | PAT-006, PAT-016 | — | Tabs and actions |
| PAGE-007 | TPL-002 | Page candidate | Qualify or convert eligible Leads | Scoped Leads and eligibility | Leads variant | MOD-05 / Sales Lifecycle | F-05-01, F-05-07, F-05-08 | CMP-058, CMP-020, CMP-046 | PAT-009, PAT-006, PAT-004, PAT-019, PAT-020 | — | Filter and selection |
| PAGE-008 | TPL-002 | Page candidate | Review and close eligible Deals | Scoped Deals and outcomes | Deals variant | MOD-06 / Sales Lifecycle | F-06-01, F-06-11 | CMP-058, CMP-023 | PAT-009, PAT-006, PAT-005, PAT-019 | — | Filter and selection |
| PAGE-009 | TPL-005 | Page candidate | Move eligible Deals | Stages, Deals and effective values | Pipeline board variant | MOD-07 / Sales Lifecycle | F-07-02, F-07-03, F-07-04, F-07-13 | CMP-020, CMP-077, CMP-078 | PAT-004, PAT-021, PAT-017, PAT-019, PAT-020, PAT-027 | — | Stage transition |
| PAGE-010 | TPL-002 | Page candidate | Review catalog and prices | Catalog items and price context | Products variant | MOD-08 / Commercial Management | F-08-01, F-08-02, F-08-06 | CMP-058, CMP-010 | PAT-009, PAT-004 | — | Filter and selection |
| PAGE-011 | TPL-002 | Page candidate | Review and create Quotes | Quote summaries and statuses | Quotes variant | MOD-09 / Commercial Management | F-09-01, F-09-08 | CMP-058, CMP-097 | PAT-009, PAT-006, PAT-005, PAT-019, PAT-020 | — | Filter and selection |
| PAGE-012 | TPL-008 | Page candidate | Save or issue eligible Quote | Authorized catalog, exact totals and draft | New quote variant | MOD-09 / Commercial Management | F-09-02, F-09-04, F-09-07 | CMP-084, CMP-085 | PAT-004, PAT-019 | — | Version and confirmation |
| PAGE-013 | TPL-002 | Page candidate | Review Orders | Order summaries | Orders variant | MOD-10 / Commercial Management | F-10-01, F-10-05 | CMP-058, CMP-097 | PAT-009, PAT-006 | — | Filter and selection |
| PAGE-014 | TPL-002 | Page candidate | Review and assign Tasks | Task rows and assignments | Tasks variant | MOD-11 / Productivity and Collaboration | F-11-01, F-11-02, F-11-03 | CMP-080 | PAT-009 | — | Filter and selection |
| PAGE-015 | TPL-006 | Page candidate | Navigate dates and edit events | Events, timezone and recurrence | Calendar variant | MOD-12 / Productivity and Collaboration | F-12-03, F-12-07, F-12-11, F-12-12 | CMP-079, CMP-020, CMP-017 | PAT-022, PAT-003, PAT-028 | — | Date and view |
| PAGE-016 | TPL-007 | Page candidate | Review authorized activity | Scoped activity events | Activities variant | MOD-11 / Productivity and Collaboration | F-11-11, F-11-12, F-11-13, F-11-14 | CMP-080, CMP-096, CMP-027 | PAT-006, PAT-016 | — | Timeline detail |
| PAGE-017 | TPL-009 | Page candidate | Explore scoped analytics | Authorized aggregates and metric definitions | Analytics variant | MOD-13 / Sales Intelligence | F-13-02, F-13-03, F-13-05, F-13-08 | CMP-071, CMP-072, CMP-074 | PAT-026 | VIZ-001, VIZ-003, VIZ-004 | Filter and drill-down |
| PAGE-018 | TPL-009 | Page candidate | Configure personal reports | Allowed datasets and personal definitions | Reports variant | MOD-13 / Sales Intelligence | F-13-01, F-13-09, F-13-11, F-13-12, F-13-13 | CMP-058, CMP-060, CMP-091 | PAT-009, PAT-012, PAT-024, PAT-004 | VIZ-005, VIZ-009, VIZ-013 | Filter and drill-down |
| PAGE-019 | TPL-012 | Page candidate | Invite and manage eligible users | Users and current grants | Users variant | MOD-14 / Organization and Access | F-14-01, F-14-03, F-14-04, F-14-06, F-14-07, F-14-11 | CMP-058, CMP-020, CMP-046, CMP-015 | PAT-009, PAT-003, PAT-006, PAT-019, PAT-005, PAT-020 | — | Delegation and confirmation |
| PAGE-020 | TPL-012 | Page candidate | Review roles and grants | Roles, permission registry and delegation | Roles variant | MOD-15 / Organization and Access | F-15-01, F-15-02, F-15-05, F-15-07, F-15-09 | CMP-058, CMP-027 | PAT-009, PAT-004, PAT-017 | — | Delegation and confirmation |
| PAGE-021 | TPL-012 | Page candidate | Manage eligible teams | Teams and eligible memberships | Teams variant | MOD-16 / Organization and Access | F-16-01, F-16-03, F-16-05, F-16-08 | CMP-058, CMP-020, CMP-015, CMP-027 | PAT-009, PAT-003, PAT-004, PAT-017 | — | Delegation and confirmation |
| PAGE-022 | TPL-012 | Page candidate | Inspect read-only audit | Redacted audit events | Audit logs variant | MOD-18 / Notifications and Auditability | F-18-01, F-18-05, F-18-09, F-18-10, F-18-11 | CMP-058, CMP-027, CMP-060, CMP-091 | PAT-009, PAT-006, PAT-012, PAT-024, PAT-017 | — | Delegation and confirmation |
| PAGE-023 | TPL-011 | Page candidate | Save organization settings | Current settings and grants | Settings variant | MOD-19 / Settings and Global Utilities | F-19-01, F-19-03, F-19-04, F-19-08, F-19-12 | CMP-020, CMP-043 | PAT-003, PAT-028, PAT-004 | — | Save and reset |
| PAGE-024 | TPL-011 | Page candidate | Save personal preferences | Own profile and preferences | Profile variant | MOD-20 / Settings and Global Utilities | F-20-01, F-20-04, F-20-05, F-20-06, F-20-07 | CMP-020, CMP-043, CMP-075 | PAT-003, PAT-028, PAT-022 | — | Save and reset |
| PAGE-025 | TPL-010 | Flow or state | Accept eligible invitation | Invitation eligibility | Invitation acceptance variant | MOD-01 / Organization and Access | F-01-02 | CMP-008 | PAT-018, PAT-003, PAT-019 | — | Auth and recovery |
| PAGE-026 | TPL-010 | Flow or state | Request or complete recovery | Recovery state without enumeration | Password recovery variant | MOD-01 / Organization and Access | F-01-03 | CMP-008 | PAT-018, PAT-003, PAT-019 | — | Auth and recovery |
| PAGE-027 | TPL-013 | Flow or state | Show safe access state | Safe access category | Authentication states variant | MOD-01 / Organization and Access | F-01-08, F-01-09 | CMP-055 | PAT-017 | — | Safe recovery |
| PAGE-028 | TPL-003 | Detail route candidate | Review qualification | Lead and eligible conversion targets | Lead details variant | MOD-05 / Sales Lifecycle | F-05-02, F-05-06, F-05-07, F-05-08 | CMP-093, CMP-081, CMP-020, CMP-046 | PAT-006, PAT-004, PAT-019, PAT-020 | — | Tabs and actions |
| PAGE-029 | TPL-003 | Detail route candidate | Review deal history | Deal and independent related records | Deal details variant | MOD-06 / Sales Lifecycle | F-06-02, F-06-07, F-06-10, F-06-13 | CMP-093, CMP-092, CMP-096, CMP-030 | PAT-006, PAT-016 | — | Tabs and actions |
| PAGE-030 | TPL-002 | Collection variant | Review services and price lists | Catalog and price list scope | Service and pricing views variant | MOD-08 / Commercial Management | F-08-02, F-08-07, F-08-09, F-08-10 | CMP-058, CMP-027, CMP-086 | PAT-009, PAT-004 | — | Filter and selection |
| PAGE-031 | TPL-008 | Detail route candidate | Review versions and convert | Quote version and eligible targets | Quote details variant | MOD-09 / Commercial Management | F-09-03, F-09-10, F-09-11, F-09-12 | CMP-087, CMP-030, CMP-091, CMP-046 | PAT-006, PAT-004, PAT-019, PAT-020, PAT-024 | — | Version and confirmation |
| PAGE-032 | TPL-008 | Detail route candidate | Review snapshot and cancel | Order snapshot and status | Order details variant | MOD-10 / Commercial Management | F-10-02, F-10-07, F-10-10, F-10-11 | CMP-087, CMP-030, CMP-046, CMP-091 | PAT-006, PAT-016, PAT-005, PAT-019, PAT-020, PAT-024 | — | Version and confirmation |
| PAGE-033 | TPL-002 | Collection or panel | Review and mark notices | Recipient notices and read state | Notification center variant | MOD-17 / Notifications and Auditability | F-17-01, F-17-04, F-17-05, F-17-06 | CMP-053, CMP-060 | PAT-015, PAT-006, PAT-012 | — | Filter and selection |
| PAGE-034 | TPL-011 | Settings section | Manage authorized settings | Current settings and permissions | Administrative settings variant | MOD-19 / Settings and Global Utilities | F-19-11, F-19-12 | CMP-020 | PAT-003 | — | Save and reset |
| PAGE-035 | TPL-002 | Collection variant | Inspect import results | Authorized import job status | Import history variant | MOD-22 / Settings and Global Utilities | F-22-05, F-22-07, F-22-12 | CMP-090, CMP-091 | PAT-024, PAT-019, PAT-020, PAT-006 | — | Filter and selection |
| PAGE-036 | Shell / PAT-011 | Global overlay | Search permitted records and commands | Scoped search results | Global search and commands variant | MOD-21 / Settings and Global Utilities | F-21-01, F-21-02, F-21-09 | CMP-041, CMP-049 | PAT-011, PAT-014 | — | Search and focus |

## Design mapping conventions

The reconciliation table uses the existing feature context and links to [feature traceability](../ui-patterns/domain-traceability.md) for action-specific permissions and requirements. Components and patterns are the union of the listed feature contexts and can be supporting surfaces. Apply only relevant instances. The [responsive contract](../page-architecture/responsive-and-figma.md) owns shared theme, locale, viewport and state coverage. The prototype column identifies a design focus, with sensitive outcomes simulated as pending and confirmed states. Template-specific dependencies remain in the [template catalog](../page-architecture/template-system.md). Dialogs, drawers, tabs, background operations and server-only features can share a page surface. No new routes are approved.
