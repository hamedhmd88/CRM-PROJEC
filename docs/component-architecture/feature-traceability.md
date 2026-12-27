# Feature to component traceability

The [feature catalog](../product/feature-catalog.md) owns the 253 approved planning entries. Each row selects a primary presentation surface. It does not assign business logic to the component or imply implementation. Supporting primitives follow [the inventory](inventory.md). Server-only behavior remains with the feature service even where a status surface is named. Permission checks are enforced on the server.

| Feature | Approved feature | Primary surface |
|---|---|---|
| F-01-01 | Login / Logout | CMP-008 |
| F-01-02 | Invitation Acceptance | CMP-008 |
| F-01-03 | Forgot / Reset Password | CMP-008 |
| F-01-04 | Change Password | CMP-008 |
| F-01-05 | Session Management | CMP-058 |
| F-01-06 | Remember Me | CMP-011 |
| F-01-07 | Account Lockout | CMP-053 |
| F-01-08 | Protected Routes | CMP-055 |
| F-01-09 | Unauthorized / Forbidden States | CMP-055 |
| F-02-01 | Global Sales Map | CMP-074 |
| F-02-02 | Animated Geographic Flows | CMP-074 |
| F-02-03 | KPI Cards | CMP-026 |
| F-02-04 | Revenue Overview | CMP-071 |
| F-02-05 | Sales Forecast | CMP-071 |
| F-02-06 | Pipeline Overview | CMP-072 |
| F-02-07 | Recent Activities | CMP-096 |
| F-02-08 | Team Performance | CMP-071 |
| F-02-09 | Widget Drag & Drop | CMP-075 |
| F-02-10 | Widget Resizing | CMP-075 |
| F-02-11 | Widget Configuration | CMP-075 |
| F-02-12 | Dashboard Layout Persistence | CMP-075 |
| F-02-13 | Date Range Filters | CMP-060 |
| F-03-01 | Contacts List | CMP-058 |
| F-03-02 | Contact Details | CMP-092 |
| F-03-03 | Create / Edit / Delete | CMP-020 |
| F-03-04 | Archive / Restore | CMP-046 |
| F-03-05 | Contact Avatar | CMP-024 |
| F-03-06 | Company Association | CMP-015 |
| F-03-07 | Contact Owner | CMP-094 |
| F-03-08 | Tags & Segments | CMP-019 |
| F-03-09 | Notes & Attachments | CMP-088 |
| F-03-10 | Activity Timeline | CMP-096 |
| F-03-11 | Related Deals | CMP-093 |
| F-03-12 | Duplicate Detection | CMP-053 |
| F-03-13 | Bulk Actions | CMP-062 |
| F-03-14 | Import / Export | CMP-090 |
| F-04-01 | Companies List | CMP-058 |
| F-04-02 | Company Details | CMP-092 |
| F-04-03 | Create / Edit / Delete | CMP-020 |
| F-04-04 | Industry Classification | CMP-014 |
| F-04-05 | Company Size | CMP-027 |
| F-04-06 | Geographic Location | CMP-027 |
| F-04-07 | Related Contacts | CMP-092 |
| F-04-08 | Related Deals | CMP-093 |
| F-04-09 | Revenue Overview | CMP-071 |
| F-04-10 | Company Timeline | CMP-096 |
| F-04-11 | Company Owner | CMP-094 |
| F-04-12 | Bulk Actions | CMP-062 |
| F-05-01 | Leads List | CMP-058 |
| F-05-02 | Lead Details | CMP-093 |
| F-05-03 | Lead Source | CMP-014 |
| F-05-04 | Lead Status | CMP-023 |
| F-05-05 | Rule-based Lead Scoring | CMP-095 |
| F-05-06 | Lead Assignment | CMP-081 |
| F-05-07 | Lead Qualification | CMP-020 |
| F-05-08 | Lead Conversion | CMP-046 |
| F-05-09 | Duplicate Detection | CMP-053 |
| F-05-10 | Conversion History | CMP-030 |
| F-05-11 | Bulk Assignment | CMP-062 |
| F-05-12 | Lead Analytics | CMP-071 |
| F-06-01 | Deals List | CMP-058 |
| F-06-02 | Deal Details | CMP-093 |
| F-06-03 | Create / Edit / Delete | CMP-020 |
| F-06-04 | Deal Value | CMP-010 |
| F-06-05 | Probability | CMP-016 |
| F-06-06 | Expected Closing Date | CMP-017 |
| F-06-07 | Related Contacts & Companies | CMP-092 |
| F-06-08 | Related Products | CMP-084 |
| F-06-09 | Deal Owner | CMP-094 |
| F-06-10 | Deal Activities | CMP-096 |
| F-06-11 | Won / Lost Status | CMP-023 |
| F-06-12 | Lost Reasons | CMP-014 |
| F-06-13 | Deal History | CMP-030 |
| F-06-14 | Bulk Actions | CMP-062 |
| F-07-01 | Multiple Pipelines | CMP-077 |
| F-07-02 | Custom Stages | CMP-020 |
| F-07-03 | Kanban Board | CMP-077 |
| F-07-04 | Drag & Drop Deals | CMP-078 |
| F-07-05 | Stage Reordering | CMP-078 |
| F-07-06 | Stage Probability | CMP-016 |
| F-07-07 | Stage Validation | CMP-053 |
| F-07-08 | Pipeline Settings | CMP-020 |
| F-07-09 | Stage Colors | CMP-023 |
| F-07-10 | Deal Cards | CMP-077 |
| F-07-11 | Pipeline Filters | CMP-060 |
| F-07-12 | Stage Transition History | CMP-030 |
| F-07-13 | Keyboard-accessible Movement | CMP-078 |
| F-08-01 | Product Catalog | CMP-058 |
| F-08-02 | Service Catalog | CMP-058 |
| F-08-03 | Product Details | CMP-027 |
| F-08-04 | Product Categories | CMP-014 |
| F-08-05 | SKU | CMP-008 |
| F-08-06 | Pricing | CMP-010 |
| F-08-07 | Price Lists | CMP-027 |
| F-08-08 | Currency | CMP-014 |
| F-08-09 | Discount Rules | CMP-086 |
| F-08-10 | Tax Configuration | CMP-086 |
| F-08-11 | Active / Inactive Products | CMP-023 |
| F-08-12 | Product Sales Analytics | CMP-071 |
| F-09-01 | Quotes List | CMP-058 |
| F-09-02 | Quote Builder | CMP-084 |
| F-09-03 | Quote Details | CMP-087 |
| F-09-04 | Product Line Items | CMP-084 |
| F-09-05 | Quantity & Unit Price | CMP-084 |
| F-09-06 | Discounts & Taxes | CMP-086 |
| F-09-07 | Automatic Totals | CMP-085 |
| F-09-08 | Quote Status | CMP-097 |
| F-09-09 | Expiration Date | CMP-017 |
| F-09-10 | Quote Version History | CMP-030 |
| F-09-11 | PDF Generation | CMP-091 |
| F-09-12 | Convert Quote to Order | CMP-046 |
| F-10-01 | Orders List | CMP-058 |
| F-10-02 | Order Details | CMP-087 |
| F-10-03 | Create from Quote | CMP-084 |
| F-10-04 | Order Line Items | CMP-084 |
| F-10-05 | Order Status | CMP-097 |
| F-10-06 | Order Number | CMP-027 |
| F-10-07 | Order History | CMP-030 |
| F-10-08 | Customer Association | CMP-092 |
| F-10-09 | Revenue Association | CMP-085 |
| F-10-10 | Cancel Order | CMP-046 |
| F-10-11 | Export Order | CMP-091 |
| F-11-01 | Tasks List | CMP-080 |
| F-11-02 | My Tasks | CMP-080 |
| F-11-03 | Team Tasks | CMP-080 |
| F-11-04 | Task Board | CMP-077 |
| F-11-05 | Task Priority | CMP-082 |
| F-11-06 | Due Date | CMP-017 |
| F-11-07 | Assignment | CMP-081 |
| F-11-08 | Task Status | CMP-023 |
| F-11-09 | Recurring Tasks | CMP-083 |
| F-11-10 | Task Reminders | CMP-053 |
| F-11-11 | Calls | CMP-080 |
| F-11-12 | Meetings | CMP-080 |
| F-11-13 | Activity Timeline | CMP-096 |
| F-11-14 | Related CRM Records | CMP-027 |
| F-12-01 | Gregorian Calendar | CMP-079 |
| F-12-02 | Jalali Calendar | CMP-079 |
| F-12-03 | Month View | CMP-079 |
| F-12-04 | Week View | CMP-079 |
| F-12-05 | Day View | CMP-079 |
| F-12-06 | Agenda View | CMP-079 |
| F-12-07 | Create / Edit Events | CMP-020 |
| F-12-08 | Drag & Drop Events | CMP-078 |
| F-12-09 | Event Resizing | CMP-078 |
| F-12-10 | Event Categories | CMP-014 |
| F-12-11 | Timezone Handling | CMP-017 |
| F-12-12 | Task & Meeting Integration | CMP-079 |
| F-13-01 | Sales Reports | CMP-058 |
| F-13-02 | Revenue Analytics | CMP-071 |
| F-13-03 | Lead Conversion | CMP-072 |
| F-13-04 | Customer Analytics | CMP-071 |
| F-13-05 | Pipeline Analytics | CMP-072 |
| F-13-06 | Sales Forecast | CMP-071 |
| F-13-07 | Team Performance | CMP-071 |
| F-13-08 | Geographic Analytics | CMP-074 |
| F-13-09 | Report Filters | CMP-060 |
| F-13-10 | Period Comparison | CMP-060 |
| F-13-11 | Saved Reports | CMP-058 |
| F-13-12 | Report Export | CMP-091 |
| F-13-13 | Custom Report Builder | CMP-060 |
| F-14-01 | Users List | CMP-058 |
| F-14-02 | User Details | CMP-027 |
| F-14-03 | Create User | CMP-020 |
| F-14-04 | Invite User | CMP-020 |
| F-14-05 | Edit User | CMP-020 |
| F-14-06 | Activate / Deactivate | CMP-046 |
| F-14-07 | Assign Roles | CMP-015 |
| F-14-08 | Assign Teams | CMP-015 |
| F-14-09 | User Activity | CMP-030 |
| F-14-10 | Session Revocation | CMP-046 |
| F-14-11 | Invitation Management | CMP-058 |
| F-15-01 | System Roles | CMP-058 |
| F-15-02 | Custom Roles | CMP-058 |
| F-15-03 | Role Creation | CMP-020 |
| F-15-04 | Role Editing | CMP-020 |
| F-15-05 | Permission Matrix | CMP-058 |
| F-15-06 | Permission Groups | CMP-060 |
| F-15-07 | Data Scope | CMP-027 |
| F-15-08 | Role Assignment | CMP-015 |
| F-15-09 | Effective Permissions | CMP-027 |
| F-15-10 | Protected System Roles | CMP-053 |
| F-15-11 | Permission Change Audit | CMP-030 |
| F-16-01 | Teams List | CMP-058 |
| F-16-02 | Team Details | CMP-027 |
| F-16-03 | Create / Edit Team | CMP-020 |
| F-16-04 | Team Manager | CMP-081 |
| F-16-05 | Team Members | CMP-015 |
| F-16-06 | Team Assignment | CMP-015 |
| F-16-07 | Team Performance | CMP-071 |
| F-16-08 | Team Data Scope | CMP-027 |
| F-17-01 | Notification Center | CMP-053 |
| F-17-02 | Real-time Notifications | CMP-052 |
| F-17-03 | Unread Counter | CMP-023 |
| F-17-04 | Mark as Read | CMP-053 |
| F-17-05 | Mark All as Read | CMP-053 |
| F-17-06 | Notification Filters | CMP-060 |
| F-17-07 | Notification Preferences | CMP-020 |
| F-17-08 | Related Record Navigation | CMP-006 |
| F-17-09 | Connection Recovery | CMP-056 |
| F-18-01 | Audit Log Table | CMP-058 |
| F-18-02 | Actor Information | CMP-027 |
| F-18-03 | Action Type | CMP-027 |
| F-18-04 | Entity Information | CMP-027 |
| F-18-05 | Change Details | CMP-027 |
| F-18-06 | Before / After Values | CMP-027 |
| F-18-07 | Timestamp | CMP-027 |
| F-18-08 | Security Events | CMP-053 |
| F-18-09 | Advanced Filters | CMP-060 |
| F-18-10 | Audit Export | CMP-091 |
| F-18-11 | Read-only Audit Records | CMP-027 |
| F-19-01 | Organization Settings | CMP-020 |
| F-19-02 | General Settings | CMP-020 |
| F-19-03 | Appearance | CMP-043 |
| F-19-04 | Language | CMP-043 |
| F-19-05 | Regional Settings | CMP-020 |
| F-19-06 | Currency Settings | CMP-014 |
| F-19-07 | Timezone | CMP-020 |
| F-19-08 | Pipeline Configuration | CMP-020 |
| F-19-09 | Custom Fields | CMP-019 |
| F-19-10 | Tags Management | CMP-019 |
| F-19-11 | Notification Settings | CMP-020 |
| F-19-12 | Security Settings | CMP-020 |
| F-20-01 | Personal Information | CMP-020 |
| F-20-02 | Avatar | CMP-024 |
| F-20-03 | Change Password | CMP-020 |
| F-20-04 | Language Preference | CMP-043 |
| F-20-05 | Theme Preference | CMP-043 |
| F-20-06 | Timezone Preference | CMP-020 |
| F-20-07 | Dashboard Preferences | CMP-075 |
| F-20-08 | Active Sessions | CMP-058 |
| F-20-09 | Notification Preferences | CMP-020 |
| F-21-01 | Global Search | CMP-041 |
| F-21-02 | Command Palette | CMP-041 |
| F-21-03 | Keyboard Shortcuts | CMP-041 |
| F-21-04 | Favorites | CMP-023 |
| F-21-05 | Recently Viewed | CMP-030 |
| F-21-06 | Breadcrumbs | CMP-036 |
| F-21-07 | Quick Create | CMP-001 |
| F-21-08 | Global Filters | CMP-060 |
| F-21-09 | Contextual Actions | CMP-049 |
| F-22-01 | CSV Import | CMP-090 |
| F-22-02 | Excel Import | CMP-090 |
| F-22-03 | Column Mapping | CMP-015 |
| F-22-04 | Data Validation | CMP-021 |
| F-22-05 | Import Preview | CMP-090 |
| F-22-06 | Duplicate Handling | CMP-090 |
| F-22-07 | Import Error Report | CMP-091 |
| F-22-08 | CSV Export | CMP-091 |
| F-22-09 | Excel Export | CMP-091 |
| F-22-10 | PDF Export | CMP-091 |
| F-22-11 | Permission-aware Export | CMP-091 |
| F-22-12 | Import History | CMP-090 |
