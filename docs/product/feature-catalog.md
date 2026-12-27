# Feature catalog

This is the authoritative feature register. The explicit input contains 253 unique feature IDs across 22 modules. The stated aggregate of 265 differs by 12. No entries were added to reconcile the count.

All features have planning status **Approved Planning Scope**, business-rule status **To Be Specified** and implementation status **Not Started**. These values are recorded on each row for traceability. Release allocations are **Proposed** at feature level. Related modules indicate planning relationships, not finalized technical dependencies.

## MOD-01 — Authentication

| Feature ID | Feature name | Parent module | Functional description | Proposed release | Related modules | Planning status | Business-rule status | Implementation status |
|---|---|---|---|---|---|---|---|---|
| F-01-01 | Login / Logout | MOD-01 | Authenticate and end a user session. | REL-0.1 | MOD-14, MOD-15, MOD-20 | Approved Planning Scope | To Be Specified | Not Started |
| F-01-02 | Invitation Acceptance | MOD-01 | Accept an administrator-issued invitation. | REL-0.1 | MOD-14, MOD-15, MOD-20 | Approved Planning Scope | To Be Specified | Not Started |
| F-01-03 | Forgot / Reset Password | MOD-01 | Recover access through a password reset. | REL-0.1 | MOD-14, MOD-15, MOD-20 | Approved Planning Scope | To Be Specified | Not Started |
| F-01-04 | Change Password | MOD-01 | Update an authenticated user's password. | REL-0.1 | MOD-14, MOD-15, MOD-20 | Approved Planning Scope | To Be Specified | Not Started |
| F-01-05 | Session Management | MOD-01 | Manage authenticated session lifecycle. | REL-0.1 | MOD-14, MOD-15, MOD-20 | Approved Planning Scope | To Be Specified | Not Started |
| F-01-06 | Remember Me | MOD-01 | Offer a persistent sign-in option. | REL-0.1 | MOD-14, MOD-15, MOD-20 | Approved Planning Scope | To Be Specified | Not Started |
| F-01-07 | Account Lockout | MOD-01 | Restrict access after failed sign-in attempts. | REL-0.1 | MOD-14, MOD-15, MOD-20 | Approved Planning Scope | To Be Specified | Not Started |
| F-01-08 | Protected Routes | MOD-01 | Require authentication for protected routes. | REL-0.1 | MOD-14, MOD-15, MOD-20 | Approved Planning Scope | To Be Specified | Not Started |
| F-01-09 | Unauthorized / Forbidden States | MOD-01 | Present authentication and permission denial states. | REL-0.1 | MOD-14, MOD-15, MOD-20 | Approved Planning Scope | To Be Specified | Not Started |

## MOD-02 — Dashboard & Intelligence

| Feature ID | Feature name | Parent module | Functional description | Proposed release | Related modules | Planning status | Business-rule status | Implementation status |
|---|---|---|---|---|---|---|---|---|
| F-02-01 | Global Sales Map | MOD-02 | Explore sales and customer geography on a map. | REL-0.6 | MOD-06, MOD-07, MOD-11, MOD-13, MOD-16, MOD-15 | Approved Planning Scope | To Be Specified | Not Started |
| F-02-02 | Animated Geographic Flows | MOD-02 | Animate defined geographic sales relationships. | REL-0.6 | MOD-06, MOD-07, MOD-11, MOD-13, MOD-16, MOD-15 | Approved Planning Scope | To Be Specified | Not Started |
| F-02-03 | KPI Cards | MOD-02 | Display key performance metrics. | REL-0.6 | MOD-06, MOD-07, MOD-11, MOD-13, MOD-16, MOD-15 | Approved Planning Scope | To Be Specified | Not Started |
| F-02-04 | Revenue Overview | MOD-02 | Summarize revenue over time. | REL-0.6 | MOD-06, MOD-07, MOD-11, MOD-13, MOD-16, MOD-15 | Approved Planning Scope | To Be Specified | Not Started |
| F-02-05 | Sales Forecast | MOD-02 | Present projected sales. | REL-0.6 | MOD-06, MOD-07, MOD-11, MOD-13, MOD-16, MOD-15 | Approved Planning Scope | To Be Specified | Not Started |
| F-02-06 | Pipeline Overview | MOD-02 | Summarize deals across pipeline stages. | REL-0.6 | MOD-06, MOD-07, MOD-11, MOD-13, MOD-16, MOD-15 | Approved Planning Scope | To Be Specified | Not Started |
| F-02-07 | Recent Activities | MOD-02 | Show recent CRM activity. | REL-0.6 | MOD-06, MOD-07, MOD-11, MOD-13, MOD-16, MOD-15 | Approved Planning Scope | To Be Specified | Not Started |
| F-02-08 | Team Performance | MOD-02 | Compare team performance. | REL-0.6 | MOD-06, MOD-07, MOD-11, MOD-13, MOD-16, MOD-15 | Approved Planning Scope | To Be Specified | Not Started |
| F-02-09 | Widget Drag & Drop | MOD-02 | Reorder dashboard widgets by dragging. | REL-0.6 | MOD-06, MOD-07, MOD-11, MOD-13, MOD-16, MOD-15 | Approved Planning Scope | To Be Specified | Not Started |
| F-02-10 | Widget Resizing | MOD-02 | Resize widgets within allowed grid constraints. | REL-0.6 | MOD-06, MOD-07, MOD-11, MOD-13, MOD-16, MOD-15 | Approved Planning Scope | To Be Specified | Not Started |
| F-02-11 | Widget Configuration | MOD-02 | Configure individual widgets. | REL-0.6 | MOD-06, MOD-07, MOD-11, MOD-13, MOD-16, MOD-15 | Approved Planning Scope | To Be Specified | Not Started |
| F-02-12 | Dashboard Layout Persistence | MOD-02 | Save user-specific dashboard layouts. | REL-0.6 | MOD-06, MOD-07, MOD-11, MOD-13, MOD-16, MOD-15 | Approved Planning Scope | To Be Specified | Not Started |
| F-02-13 | Date Range Filters | MOD-02 | Filter dashboard data by date range. | REL-0.6 | MOD-06, MOD-07, MOD-11, MOD-13, MOD-16, MOD-15 | Approved Planning Scope | To Be Specified | Not Started |

## MOD-03 — Contacts

| Feature ID | Feature name | Parent module | Functional description | Proposed release | Related modules | Planning status | Business-rule status | Implementation status |
|---|---|---|---|---|---|---|---|---|
| F-03-01 | Contacts List | MOD-03 | Browse contacts within permitted scope. | REL-0.2 | MOD-04, MOD-06, MOD-11 | Approved Planning Scope | To Be Specified | Not Started |
| F-03-02 | Contact Details | MOD-03 | Inspect a contact's information and relationships. | REL-0.2 | MOD-04, MOD-06, MOD-11 | Approved Planning Scope | To Be Specified | Not Started |
| F-03-03 | Create / Edit / Delete | MOD-03 | Create, update or delete contact records where permitted. | REL-0.2 | MOD-04, MOD-06, MOD-11 | Approved Planning Scope | To Be Specified | Not Started |
| F-03-04 | Archive / Restore | MOD-03 | Archive and restore contacts. | REL-0.2 | MOD-04, MOD-06, MOD-11 | Approved Planning Scope | To Be Specified | Not Started |
| F-03-05 | Contact Avatar | MOD-03 | Display a contact's avatar. | REL-0.2 | MOD-04, MOD-06, MOD-11 | Approved Planning Scope | To Be Specified | Not Started |
| F-03-06 | Company Association | MOD-03 | Associate contacts with companies. | REL-0.2 | MOD-04, MOD-06, MOD-11 | Approved Planning Scope | To Be Specified | Not Started |
| F-03-07 | Contact Owner | MOD-03 | Identify the owner of a contact. | REL-0.2 | MOD-04, MOD-06, MOD-11 | Approved Planning Scope | To Be Specified | Not Started |
| F-03-08 | Tags & Segments | MOD-03 | Organize contacts with tags and segments. | REL-0.2 | MOD-04, MOD-06, MOD-11 | Approved Planning Scope | To Be Specified | Not Started |
| F-03-09 | Notes & Attachments | MOD-03 | Attach notes and files to contacts. | REL-0.2 | MOD-04, MOD-06, MOD-11 | Approved Planning Scope | To Be Specified | Not Started |
| F-03-10 | Activity Timeline | MOD-03 | Review contact activity chronologically. | REL-0.2 | MOD-04, MOD-06, MOD-11 | Approved Planning Scope | To Be Specified | Not Started |
| F-03-11 | Related Deals | MOD-03 | Inspect deals related to a contact. | REL-0.2 | MOD-04, MOD-06, MOD-11 | Approved Planning Scope | To Be Specified | Not Started |
| F-03-12 | Duplicate Detection | MOD-03 | Identify potential duplicate contacts. | REL-0.2 | MOD-04, MOD-06, MOD-11 | Approved Planning Scope | To Be Specified | Not Started |
| F-03-13 | Bulk Actions | MOD-03 | Apply supported actions to selected contacts. | REL-0.2 | MOD-04, MOD-06, MOD-11 | Approved Planning Scope | To Be Specified | Not Started |
| F-03-14 | Import / Export | MOD-03 | Import and export contact records. | REL-0.2 | MOD-04, MOD-06, MOD-11 | Approved Planning Scope | To Be Specified | Not Started |

## MOD-04 — Companies

| Feature ID | Feature name | Parent module | Functional description | Proposed release | Related modules | Planning status | Business-rule status | Implementation status |
|---|---|---|---|---|---|---|---|---|
| F-04-01 | Companies List | MOD-04 | Browse company records. | REL-0.2 | MOD-03, MOD-06, MOD-10 | Approved Planning Scope | To Be Specified | Not Started |
| F-04-02 | Company Details | MOD-04 | Inspect company details and relationships. | REL-0.2 | MOD-03, MOD-06, MOD-10 | Approved Planning Scope | To Be Specified | Not Started |
| F-04-03 | Create / Edit / Delete | MOD-04 | Maintain company records through permitted operations. | REL-0.2 | MOD-03, MOD-06, MOD-10 | Approved Planning Scope | To Be Specified | Not Started |
| F-04-04 | Industry Classification | MOD-04 | Classify companies by industry. | REL-0.2 | MOD-03, MOD-06, MOD-10 | Approved Planning Scope | To Be Specified | Not Started |
| F-04-05 | Company Size | MOD-04 | Record company size. | REL-0.2 | MOD-03, MOD-06, MOD-10 | Approved Planning Scope | To Be Specified | Not Started |
| F-04-06 | Geographic Location | MOD-04 | Record company geographic location. | REL-0.2 | MOD-03, MOD-06, MOD-10 | Approved Planning Scope | To Be Specified | Not Started |
| F-04-07 | Related Contacts | MOD-04 | Inspect contacts associated with a company. | REL-0.2 | MOD-03, MOD-06, MOD-10 | Approved Planning Scope | To Be Specified | Not Started |
| F-04-08 | Related Deals | MOD-04 | Inspect deals associated with a company. | REL-0.2 | MOD-03, MOD-06, MOD-10 | Approved Planning Scope | To Be Specified | Not Started |
| F-04-09 | Revenue Overview | MOD-04 | Summarize revenue associated with a company. | REL-0.2 | MOD-03, MOD-06, MOD-10 | Approved Planning Scope | To Be Specified | Not Started |
| F-04-10 | Company Timeline | MOD-04 | Review company activity history. | REL-0.2 | MOD-03, MOD-06, MOD-10 | Approved Planning Scope | To Be Specified | Not Started |
| F-04-11 | Company Owner | MOD-04 | Identify the responsible company owner. | REL-0.2 | MOD-03, MOD-06, MOD-10 | Approved Planning Scope | To Be Specified | Not Started |
| F-04-12 | Bulk Actions | MOD-04 | Apply actions to selected companies. | REL-0.2 | MOD-03, MOD-06, MOD-10 | Approved Planning Scope | To Be Specified | Not Started |

## MOD-05 — Leads

| Feature ID | Feature name | Parent module | Functional description | Proposed release | Related modules | Planning status | Business-rule status | Implementation status |
|---|---|---|---|---|---|---|---|---|
| F-05-01 | Leads List | MOD-05 | Browse leads within permitted scope. | REL-0.3 | MOD-03, MOD-04, MOD-06, MOD-14 | Approved Planning Scope | To Be Specified | Not Started |
| F-05-02 | Lead Details | MOD-05 | Inspect lead details. | REL-0.3 | MOD-03, MOD-04, MOD-06, MOD-14 | Approved Planning Scope | To Be Specified | Not Started |
| F-05-03 | Lead Source | MOD-05 | Record how a lead originated. | REL-0.3 | MOD-03, MOD-04, MOD-06, MOD-14 | Approved Planning Scope | To Be Specified | Not Started |
| F-05-04 | Lead Status | MOD-05 | Track lead status. | REL-0.3 | MOD-03, MOD-04, MOD-06, MOD-14 | Approved Planning Scope | To Be Specified | Not Started |
| F-05-05 | Rule-based Lead Scoring | MOD-05 | Score leads using business rules to be specified. | REL-0.3 | MOD-03, MOD-04, MOD-06, MOD-14 | Approved Planning Scope | To Be Specified | Not Started |
| F-05-06 | Lead Assignment | MOD-05 | Assign responsibility for leads. | REL-0.3 | MOD-03, MOD-04, MOD-06, MOD-14 | Approved Planning Scope | To Be Specified | Not Started |
| F-05-07 | Lead Qualification | MOD-05 | Record lead qualification. | REL-0.3 | MOD-03, MOD-04, MOD-06, MOD-14 | Approved Planning Scope | To Be Specified | Not Started |
| F-05-08 | Lead Conversion | MOD-05 | Convert a qualified lead through the approved workflow. | REL-0.3 | MOD-03, MOD-04, MOD-06, MOD-14 | Approved Planning Scope | To Be Specified | Not Started |
| F-05-09 | Duplicate Detection | MOD-05 | Identify potential duplicate leads. | REL-0.3 | MOD-03, MOD-04, MOD-06, MOD-14 | Approved Planning Scope | To Be Specified | Not Started |
| F-05-10 | Conversion History | MOD-05 | Review lead conversion history. | REL-0.3 | MOD-03, MOD-04, MOD-06, MOD-14 | Approved Planning Scope | To Be Specified | Not Started |
| F-05-11 | Bulk Assignment | MOD-05 | Assign multiple leads together. | REL-0.3 | MOD-03, MOD-04, MOD-06, MOD-14 | Approved Planning Scope | To Be Specified | Not Started |
| F-05-12 | Lead Analytics | MOD-05 | Analyze lead acquisition and conversion. | REL-0.3 | MOD-03, MOD-04, MOD-06, MOD-14 | Approved Planning Scope | To Be Specified | Not Started |

## MOD-06 — Deals

| Feature ID | Feature name | Parent module | Functional description | Proposed release | Related modules | Planning status | Business-rule status | Implementation status |
|---|---|---|---|---|---|---|---|---|
| F-06-01 | Deals List | MOD-06 | Browse deals within permitted scope. | REL-0.3 | MOD-03, MOD-04, MOD-07, MOD-08, MOD-09 | Approved Planning Scope | To Be Specified | Not Started |
| F-06-02 | Deal Details | MOD-06 | Inspect deal details and relationships. | REL-0.3 | MOD-03, MOD-04, MOD-07, MOD-08, MOD-09 | Approved Planning Scope | To Be Specified | Not Started |
| F-06-03 | Create / Edit / Delete | MOD-06 | Maintain deal records where permitted. | REL-0.3 | MOD-03, MOD-04, MOD-07, MOD-08, MOD-09 | Approved Planning Scope | To Be Specified | Not Started |
| F-06-04 | Deal Value | MOD-06 | Record the commercial value of a deal. | REL-0.3 | MOD-03, MOD-04, MOD-07, MOD-08, MOD-09 | Approved Planning Scope | To Be Specified | Not Started |
| F-06-05 | Probability | MOD-06 | Record deal probability. | REL-0.3 | MOD-03, MOD-04, MOD-07, MOD-08, MOD-09 | Approved Planning Scope | To Be Specified | Not Started |
| F-06-06 | Expected Closing Date | MOD-06 | Track expected closing dates. | REL-0.3 | MOD-03, MOD-04, MOD-07, MOD-08, MOD-09 | Approved Planning Scope | To Be Specified | Not Started |
| F-06-07 | Related Contacts & Companies | MOD-06 | Associate deals with contacts and companies. | REL-0.3 | MOD-03, MOD-04, MOD-07, MOD-08, MOD-09 | Approved Planning Scope | To Be Specified | Not Started |
| F-06-08 | Related Products | MOD-06 | Associate products with deals. | REL-0.3 | MOD-03, MOD-04, MOD-07, MOD-08, MOD-09 | Approved Planning Scope | To Be Specified | Not Started |
| F-06-09 | Deal Owner | MOD-06 | Identify the responsible deal owner. | REL-0.3 | MOD-03, MOD-04, MOD-07, MOD-08, MOD-09 | Approved Planning Scope | To Be Specified | Not Started |
| F-06-10 | Deal Activities | MOD-06 | Review activities linked to a deal. | REL-0.3 | MOD-03, MOD-04, MOD-07, MOD-08, MOD-09 | Approved Planning Scope | To Be Specified | Not Started |
| F-06-11 | Won / Lost Status | MOD-06 | Track won and lost deals. | REL-0.3 | MOD-03, MOD-04, MOD-07, MOD-08, MOD-09 | Approved Planning Scope | To Be Specified | Not Started |
| F-06-12 | Lost Reasons | MOD-06 | Record reasons for lost deals. | REL-0.3 | MOD-03, MOD-04, MOD-07, MOD-08, MOD-09 | Approved Planning Scope | To Be Specified | Not Started |
| F-06-13 | Deal History | MOD-06 | Review deal history. | REL-0.3 | MOD-03, MOD-04, MOD-07, MOD-08, MOD-09 | Approved Planning Scope | To Be Specified | Not Started |
| F-06-14 | Bulk Actions | MOD-06 | Apply actions to selected deals. | REL-0.3 | MOD-03, MOD-04, MOD-07, MOD-08, MOD-09 | Approved Planning Scope | To Be Specified | Not Started |

## MOD-07 — Sales Pipeline

| Feature ID | Feature name | Parent module | Functional description | Proposed release | Related modules | Planning status | Business-rule status | Implementation status |
|---|---|---|---|---|---|---|---|---|
| F-07-01 | Multiple Pipelines | MOD-07 | Manage multiple sales pipelines. | REL-0.3 | MOD-06, MOD-15 | Approved Planning Scope | To Be Specified | Not Started |
| F-07-02 | Custom Stages | MOD-07 | Define stages within pipelines. | REL-0.3 | MOD-06, MOD-15 | Approved Planning Scope | To Be Specified | Not Started |
| F-07-03 | Kanban Board | MOD-07 | View deals on a stage-based board. | REL-0.3 | MOD-06, MOD-15 | Approved Planning Scope | To Be Specified | Not Started |
| F-07-04 | Drag & Drop Deals | MOD-07 | Move deals between stages by dragging. | REL-0.3 | MOD-06, MOD-15 | Approved Planning Scope | To Be Specified | Not Started |
| F-07-05 | Stage Reordering | MOD-07 | Change stage order. | REL-0.3 | MOD-06, MOD-15 | Approved Planning Scope | To Be Specified | Not Started |
| F-07-06 | Stage Probability | MOD-07 | Configure stage probabilities. | REL-0.3 | MOD-06, MOD-15 | Approved Planning Scope | To Be Specified | Not Started |
| F-07-07 | Stage Validation | MOD-07 | Validate stage transitions against future rules. | REL-0.3 | MOD-06, MOD-15 | Approved Planning Scope | To Be Specified | Not Started |
| F-07-08 | Pipeline Settings | MOD-07 | Manage pipeline settings. | REL-0.3 | MOD-06, MOD-15 | Approved Planning Scope | To Be Specified | Not Started |
| F-07-09 | Stage Colors | MOD-07 | Configure stage colors. | REL-0.3 | MOD-06, MOD-15 | Approved Planning Scope | To Be Specified | Not Started |
| F-07-10 | Deal Cards | MOD-07 | Display deal summaries on board cards. | REL-0.3 | MOD-06, MOD-15 | Approved Planning Scope | To Be Specified | Not Started |
| F-07-11 | Pipeline Filters | MOD-07 | Filter the pipeline board. | REL-0.3 | MOD-06, MOD-15 | Approved Planning Scope | To Be Specified | Not Started |
| F-07-12 | Stage Transition History | MOD-07 | Review stage transition history. | REL-0.3 | MOD-06, MOD-15 | Approved Planning Scope | To Be Specified | Not Started |
| F-07-13 | Keyboard-accessible Movement | MOD-07 | Move deals using keyboard controls. | REL-0.3 | MOD-06, MOD-15 | Approved Planning Scope | To Be Specified | Not Started |

## MOD-08 — Products & Services

| Feature ID | Feature name | Parent module | Functional description | Proposed release | Related modules | Planning status | Business-rule status | Implementation status |
|---|---|---|---|---|---|---|---|---|
| F-08-01 | Product Catalog | MOD-08 | Browse the product catalog. | REL-0.4 | MOD-06, MOD-09, MOD-10 | Approved Planning Scope | To Be Specified | Not Started |
| F-08-02 | Service Catalog | MOD-08 | Browse the service catalog. | REL-0.4 | MOD-06, MOD-09, MOD-10 | Approved Planning Scope | To Be Specified | Not Started |
| F-08-03 | Product Details | MOD-08 | Inspect product details. | REL-0.4 | MOD-06, MOD-09, MOD-10 | Approved Planning Scope | To Be Specified | Not Started |
| F-08-04 | Product Categories | MOD-08 | Organize products into categories. | REL-0.4 | MOD-06, MOD-09, MOD-10 | Approved Planning Scope | To Be Specified | Not Started |
| F-08-05 | SKU | MOD-08 | Track product stock keeping identifiers. | REL-0.4 | MOD-06, MOD-09, MOD-10 | Approved Planning Scope | To Be Specified | Not Started |
| F-08-06 | Pricing | MOD-08 | Maintain product and service prices. | REL-0.4 | MOD-06, MOD-09, MOD-10 | Approved Planning Scope | To Be Specified | Not Started |
| F-08-07 | Price Lists | MOD-08 | Manage price lists. | REL-0.4 | MOD-06, MOD-09, MOD-10 | Approved Planning Scope | To Be Specified | Not Started |
| F-08-08 | Currency | MOD-08 | Represent prices in relevant currencies. | REL-0.4 | MOD-06, MOD-09, MOD-10 | Approved Planning Scope | To Be Specified | Not Started |
| F-08-09 | Discount Rules | MOD-08 | Define discount rules for commercial use. | REL-0.4 | MOD-06, MOD-09, MOD-10 | Approved Planning Scope | To Be Specified | Not Started |
| F-08-10 | Tax Configuration | MOD-08 | Configure applicable taxes. | REL-0.4 | MOD-06, MOD-09, MOD-10 | Approved Planning Scope | To Be Specified | Not Started |
| F-08-11 | Active / Inactive Products | MOD-08 | Manage product availability status. | REL-0.4 | MOD-06, MOD-09, MOD-10 | Approved Planning Scope | To Be Specified | Not Started |
| F-08-12 | Product Sales Analytics | MOD-08 | Analyze product sales. | REL-0.4 | MOD-06, MOD-09, MOD-10 | Approved Planning Scope | To Be Specified | Not Started |

## MOD-09 — Quotes

| Feature ID | Feature name | Parent module | Functional description | Proposed release | Related modules | Planning status | Business-rule status | Implementation status |
|---|---|---|---|---|---|---|---|---|
| F-09-01 | Quotes List | MOD-09 | Browse quotes. | REL-0.4 | MOD-06, MOD-08, MOD-10 | Approved Planning Scope | To Be Specified | Not Started |
| F-09-02 | Quote Builder | MOD-09 | Compose a quote from commercial information. | REL-0.4 | MOD-06, MOD-08, MOD-10 | Approved Planning Scope | To Be Specified | Not Started |
| F-09-03 | Quote Details | MOD-09 | Inspect quote details. | REL-0.4 | MOD-06, MOD-08, MOD-10 | Approved Planning Scope | To Be Specified | Not Started |
| F-09-04 | Product Line Items | MOD-09 | Manage quote product line items. | REL-0.4 | MOD-06, MOD-08, MOD-10 | Approved Planning Scope | To Be Specified | Not Started |
| F-09-05 | Quantity & Unit Price | MOD-09 | Record quantity and unit price. | REL-0.4 | MOD-06, MOD-08, MOD-10 | Approved Planning Scope | To Be Specified | Not Started |
| F-09-06 | Discounts & Taxes | MOD-09 | Apply discounts and taxes. | REL-0.4 | MOD-06, MOD-08, MOD-10 | Approved Planning Scope | To Be Specified | Not Started |
| F-09-07 | Automatic Totals | MOD-09 | Calculate quote totals. | REL-0.4 | MOD-06, MOD-08, MOD-10 | Approved Planning Scope | To Be Specified | Not Started |
| F-09-08 | Quote Status | MOD-09 | Track quote status. | REL-0.4 | MOD-06, MOD-08, MOD-10 | Approved Planning Scope | To Be Specified | Not Started |
| F-09-09 | Expiration Date | MOD-09 | Record quote expiration. | REL-0.4 | MOD-06, MOD-08, MOD-10 | Approved Planning Scope | To Be Specified | Not Started |
| F-09-10 | Quote Version History | MOD-09 | Review quote versions. | REL-0.4 | MOD-06, MOD-08, MOD-10 | Approved Planning Scope | To Be Specified | Not Started |
| F-09-11 | PDF Generation | MOD-09 | Generate a quote PDF. | REL-0.4 | MOD-06, MOD-08, MOD-10 | Approved Planning Scope | To Be Specified | Not Started |
| F-09-12 | Convert Quote to Order | MOD-09 | Convert a quote into an order. | REL-0.4 | MOD-06, MOD-08, MOD-10 | Approved Planning Scope | To Be Specified | Not Started |

## MOD-10 — Orders

| Feature ID | Feature name | Parent module | Functional description | Proposed release | Related modules | Planning status | Business-rule status | Implementation status |
|---|---|---|---|---|---|---|---|---|
| F-10-01 | Orders List | MOD-10 | Browse orders. | REL-0.4 | MOD-04, MOD-08, MOD-09 | Approved Planning Scope | To Be Specified | Not Started |
| F-10-02 | Order Details | MOD-10 | Inspect order details. | REL-0.4 | MOD-04, MOD-08, MOD-09 | Approved Planning Scope | To Be Specified | Not Started |
| F-10-03 | Create from Quote | MOD-10 | Create an order from a quote. | REL-0.4 | MOD-04, MOD-08, MOD-09 | Approved Planning Scope | To Be Specified | Not Started |
| F-10-04 | Order Line Items | MOD-10 | Inspect and maintain order line items. | REL-0.4 | MOD-04, MOD-08, MOD-09 | Approved Planning Scope | To Be Specified | Not Started |
| F-10-05 | Order Status | MOD-10 | Track order status. | REL-0.4 | MOD-04, MOD-08, MOD-09 | Approved Planning Scope | To Be Specified | Not Started |
| F-10-06 | Order Number | MOD-10 | Identify orders by order number. | REL-0.4 | MOD-04, MOD-08, MOD-09 | Approved Planning Scope | To Be Specified | Not Started |
| F-10-07 | Order History | MOD-10 | Review order history. | REL-0.4 | MOD-04, MOD-08, MOD-09 | Approved Planning Scope | To Be Specified | Not Started |
| F-10-08 | Customer Association | MOD-10 | Associate orders with customers. | REL-0.4 | MOD-04, MOD-08, MOD-09 | Approved Planning Scope | To Be Specified | Not Started |
| F-10-09 | Revenue Association | MOD-10 | Relate orders to revenue information. | REL-0.4 | MOD-04, MOD-08, MOD-09 | Approved Planning Scope | To Be Specified | Not Started |
| F-10-10 | Cancel Order | MOD-10 | Cancel orders where permitted. | REL-0.4 | MOD-04, MOD-08, MOD-09 | Approved Planning Scope | To Be Specified | Not Started |
| F-10-11 | Export Order | MOD-10 | Export order information. | REL-0.4 | MOD-04, MOD-08, MOD-09 | Approved Planning Scope | To Be Specified | Not Started |

## MOD-11 — Tasks & Activities

| Feature ID | Feature name | Parent module | Functional description | Proposed release | Related modules | Planning status | Business-rule status | Implementation status |
|---|---|---|---|---|---|---|---|---|
| F-11-01 | Tasks List | MOD-11 | Browse tasks. | REL-0.5 | MOD-03, MOD-06, MOD-12, MOD-17 | Approved Planning Scope | To Be Specified | Not Started |
| F-11-02 | My Tasks | MOD-11 | Review tasks assigned to the current user. | REL-0.5 | MOD-03, MOD-06, MOD-12, MOD-17 | Approved Planning Scope | To Be Specified | Not Started |
| F-11-03 | Team Tasks | MOD-11 | Review team tasks within scope. | REL-0.5 | MOD-03, MOD-06, MOD-12, MOD-17 | Approved Planning Scope | To Be Specified | Not Started |
| F-11-04 | Task Board | MOD-11 | View tasks on a board. | REL-0.5 | MOD-03, MOD-06, MOD-12, MOD-17 | Approved Planning Scope | To Be Specified | Not Started |
| F-11-05 | Task Priority | MOD-11 | Record task priority. | REL-0.5 | MOD-03, MOD-06, MOD-12, MOD-17 | Approved Planning Scope | To Be Specified | Not Started |
| F-11-06 | Due Date | MOD-11 | Track task due dates. | REL-0.5 | MOD-03, MOD-06, MOD-12, MOD-17 | Approved Planning Scope | To Be Specified | Not Started |
| F-11-07 | Assignment | MOD-11 | Assign tasks to users. | REL-0.5 | MOD-03, MOD-06, MOD-12, MOD-17 | Approved Planning Scope | To Be Specified | Not Started |
| F-11-08 | Task Status | MOD-11 | Track task status. | REL-0.5 | MOD-03, MOD-06, MOD-12, MOD-17 | Approved Planning Scope | To Be Specified | Not Started |
| F-11-09 | Recurring Tasks | MOD-11 | Support recurring task definitions. | REL-0.5 | MOD-03, MOD-06, MOD-12, MOD-17 | Approved Planning Scope | To Be Specified | Not Started |
| F-11-10 | Task Reminders | MOD-11 | Provide task reminders. | REL-0.5 | MOD-03, MOD-06, MOD-12, MOD-17 | Approved Planning Scope | To Be Specified | Not Started |
| F-11-11 | Calls | MOD-11 | Record calls as activities. | REL-0.5 | MOD-03, MOD-06, MOD-12, MOD-17 | Approved Planning Scope | To Be Specified | Not Started |
| F-11-12 | Meetings | MOD-11 | Record meetings. | REL-0.5 | MOD-03, MOD-06, MOD-12, MOD-17 | Approved Planning Scope | To Be Specified | Not Started |
| F-11-13 | Activity Timeline | MOD-11 | Review chronological activity history. | REL-0.5 | MOD-03, MOD-06, MOD-12, MOD-17 | Approved Planning Scope | To Be Specified | Not Started |
| F-11-14 | Related CRM Records | MOD-11 | Associate activities with CRM records. | REL-0.5 | MOD-03, MOD-06, MOD-12, MOD-17 | Approved Planning Scope | To Be Specified | Not Started |

## MOD-12 — Calendar

| Feature ID | Feature name | Parent module | Functional description | Proposed release | Related modules | Planning status | Business-rule status | Implementation status |
|---|---|---|---|---|---|---|---|---|
| F-12-01 | Gregorian Calendar | MOD-12 | Display dates in the Gregorian calendar. | REL-0.5 | MOD-11, MOD-14 | Approved Planning Scope | To Be Specified | Not Started |
| F-12-02 | Jalali Calendar | MOD-12 | Display dates in the Jalali calendar. | REL-0.5 | MOD-11, MOD-14 | Approved Planning Scope | To Be Specified | Not Started |
| F-12-03 | Month View | MOD-12 | Show events in a month view. | REL-0.5 | MOD-11, MOD-14 | Approved Planning Scope | To Be Specified | Not Started |
| F-12-04 | Week View | MOD-12 | Show events in a week view. | REL-0.5 | MOD-11, MOD-14 | Approved Planning Scope | To Be Specified | Not Started |
| F-12-05 | Day View | MOD-12 | Show events in a day view. | REL-0.5 | MOD-11, MOD-14 | Approved Planning Scope | To Be Specified | Not Started |
| F-12-06 | Agenda View | MOD-12 | Show events in an agenda. | REL-0.5 | MOD-11, MOD-14 | Approved Planning Scope | To Be Specified | Not Started |
| F-12-07 | Create / Edit Events | MOD-12 | Create and edit calendar events. | REL-0.5 | MOD-11, MOD-14 | Approved Planning Scope | To Be Specified | Not Started |
| F-12-08 | Drag & Drop Events | MOD-12 | Move events by dragging. | REL-0.5 | MOD-11, MOD-14 | Approved Planning Scope | To Be Specified | Not Started |
| F-12-09 | Event Resizing | MOD-12 | Resize event durations interactively. | REL-0.5 | MOD-11, MOD-14 | Approved Planning Scope | To Be Specified | Not Started |
| F-12-10 | Event Categories | MOD-12 | Classify events by category. | REL-0.5 | MOD-11, MOD-14 | Approved Planning Scope | To Be Specified | Not Started |
| F-12-11 | Timezone Handling | MOD-12 | Display events with timezone awareness. | REL-0.5 | MOD-11, MOD-14 | Approved Planning Scope | To Be Specified | Not Started |
| F-12-12 | Task & Meeting Integration | MOD-12 | Integrate tasks and meetings with the calendar. | REL-0.5 | MOD-11, MOD-14 | Approved Planning Scope | To Be Specified | Not Started |

## MOD-13 — Reports & Analytics

| Feature ID | Feature name | Parent module | Functional description | Proposed release | Related modules | Planning status | Business-rule status | Implementation status |
|---|---|---|---|---|---|---|---|---|
| F-13-01 | Sales Reports | MOD-13 | Present sales reports. | REL-0.6 | MOD-02, MOD-05, MOD-06, MOD-07 | Approved Planning Scope | To Be Specified | Not Started |
| F-13-02 | Revenue Analytics | MOD-13 | Analyze revenue trends. | REL-0.6 | MOD-02, MOD-05, MOD-06, MOD-07 | Approved Planning Scope | To Be Specified | Not Started |
| F-13-03 | Lead Conversion | MOD-13 | Analyze lead conversion. | REL-0.6 | MOD-02, MOD-05, MOD-06, MOD-07 | Approved Planning Scope | To Be Specified | Not Started |
| F-13-04 | Customer Analytics | MOD-13 | Analyze customer information. | REL-0.6 | MOD-02, MOD-05, MOD-06, MOD-07 | Approved Planning Scope | To Be Specified | Not Started |
| F-13-05 | Pipeline Analytics | MOD-13 | Analyze pipeline performance. | REL-0.6 | MOD-02, MOD-05, MOD-06, MOD-07 | Approved Planning Scope | To Be Specified | Not Started |
| F-13-06 | Sales Forecast | MOD-13 | Present sales forecasts. | REL-0.6 | MOD-02, MOD-05, MOD-06, MOD-07 | Approved Planning Scope | To Be Specified | Not Started |
| F-13-07 | Team Performance | MOD-13 | Analyze team performance. | REL-0.6 | MOD-02, MOD-05, MOD-06, MOD-07 | Approved Planning Scope | To Be Specified | Not Started |
| F-13-08 | Geographic Analytics | MOD-13 | Analyze sales by geography. | REL-0.6 | MOD-02, MOD-05, MOD-06, MOD-07 | Approved Planning Scope | To Be Specified | Not Started |
| F-13-09 | Report Filters | MOD-13 | Filter report data. | REL-0.6 | MOD-02, MOD-05, MOD-06, MOD-07 | Approved Planning Scope | To Be Specified | Not Started |
| F-13-10 | Period Comparison | MOD-13 | Compare reporting periods. | REL-0.6 | MOD-02, MOD-05, MOD-06, MOD-07 | Approved Planning Scope | To Be Specified | Not Started |
| F-13-11 | Saved Reports | MOD-13 | Save report configurations. | REL-0.6 | MOD-02, MOD-05, MOD-06, MOD-07 | Approved Planning Scope | To Be Specified | Not Started |
| F-13-12 | Report Export | MOD-13 | Export permitted report data. | REL-0.6 | MOD-02, MOD-05, MOD-06, MOD-07 | Approved Planning Scope | To Be Specified | Not Started |
| F-13-13 | Custom Report Builder | MOD-13 | Configure custom reports. | REL-0.6 | MOD-02, MOD-05, MOD-06, MOD-07 | Approved Planning Scope | To Be Specified | Not Started |

## MOD-14 — Users

| Feature ID | Feature name | Parent module | Functional description | Proposed release | Related modules | Planning status | Business-rule status | Implementation status |
|---|---|---|---|---|---|---|---|---|
| F-14-01 | Users List | MOD-14 | Browse users. | REL-0.2 | MOD-01, MOD-15, MOD-16 | Approved Planning Scope | To Be Specified | Not Started |
| F-14-02 | User Details | MOD-14 | Inspect user details. | REL-0.2 | MOD-01, MOD-15, MOD-16 | Approved Planning Scope | To Be Specified | Not Started |
| F-14-03 | Create User | MOD-14 | Create users through administration. | REL-0.2 | MOD-01, MOD-15, MOD-16 | Approved Planning Scope | To Be Specified | Not Started |
| F-14-04 | Invite User | MOD-14 | Invite users through the approved process. | REL-0.2 | MOD-01, MOD-15, MOD-16 | Approved Planning Scope | To Be Specified | Not Started |
| F-14-05 | Edit User | MOD-14 | Edit user information. | REL-0.2 | MOD-01, MOD-15, MOD-16 | Approved Planning Scope | To Be Specified | Not Started |
| F-14-06 | Activate / Deactivate | MOD-14 | Activate or deactivate accounts. | REL-0.2 | MOD-01, MOD-15, MOD-16 | Approved Planning Scope | To Be Specified | Not Started |
| F-14-07 | Assign Roles | MOD-14 | Assign roles to users. | REL-0.2 | MOD-01, MOD-15, MOD-16 | Approved Planning Scope | To Be Specified | Not Started |
| F-14-08 | Assign Teams | MOD-14 | Assign users to teams. | REL-0.2 | MOD-01, MOD-15, MOD-16 | Approved Planning Scope | To Be Specified | Not Started |
| F-14-09 | User Activity | MOD-14 | Review user activity. | REL-0.2 | MOD-01, MOD-15, MOD-16 | Approved Planning Scope | To Be Specified | Not Started |
| F-14-10 | Session Revocation | MOD-14 | Revoke user sessions. | REL-0.2 | MOD-01, MOD-15, MOD-16 | Approved Planning Scope | To Be Specified | Not Started |
| F-14-11 | Invitation Management | MOD-14 | Manage outstanding invitations. | REL-0.2 | MOD-01, MOD-15, MOD-16 | Approved Planning Scope | To Be Specified | Not Started |

## MOD-15 — Roles & Permissions

| Feature ID | Feature name | Parent module | Functional description | Proposed release | Related modules | Planning status | Business-rule status | Implementation status |
|---|---|---|---|---|---|---|---|---|
| F-15-01 | System Roles | MOD-15 | Represent protected system roles. | REL-0.2 | MOD-14, MOD-16, MOD-18 | Approved Planning Scope | To Be Specified | Not Started |
| F-15-02 | Custom Roles | MOD-15 | Support organization-defined roles. | REL-0.2 | MOD-14, MOD-16, MOD-18 | Approved Planning Scope | To Be Specified | Not Started |
| F-15-03 | Role Creation | MOD-15 | Create custom roles. | REL-0.2 | MOD-14, MOD-16, MOD-18 | Approved Planning Scope | To Be Specified | Not Started |
| F-15-04 | Role Editing | MOD-15 | Edit role definitions. | REL-0.2 | MOD-14, MOD-16, MOD-18 | Approved Planning Scope | To Be Specified | Not Started |
| F-15-05 | Permission Matrix | MOD-15 | Display permissions in a matrix. | REL-0.2 | MOD-14, MOD-16, MOD-18 | Approved Planning Scope | To Be Specified | Not Started |
| F-15-06 | Permission Groups | MOD-15 | Organize permissions into groups. | REL-0.2 | MOD-14, MOD-16, MOD-18 | Approved Planning Scope | To Be Specified | Not Started |
| F-15-07 | Data Scope | MOD-15 | Represent record-level data scopes. | REL-0.2 | MOD-14, MOD-16, MOD-18 | Approved Planning Scope | To Be Specified | Not Started |
| F-15-08 | Role Assignment | MOD-15 | Assign roles to users. | REL-0.2 | MOD-14, MOD-16, MOD-18 | Approved Planning Scope | To Be Specified | Not Started |
| F-15-09 | Effective Permissions | MOD-15 | Inspect effective permissions. | REL-0.2 | MOD-14, MOD-16, MOD-18 | Approved Planning Scope | To Be Specified | Not Started |
| F-15-10 | Protected System Roles | MOD-15 | Protect system roles from unsafe changes. | REL-0.2 | MOD-14, MOD-16, MOD-18 | Approved Planning Scope | To Be Specified | Not Started |
| F-15-11 | Permission Change Audit | MOD-15 | Audit permission changes. | REL-0.2 | MOD-14, MOD-16, MOD-18 | Approved Planning Scope | To Be Specified | Not Started |

## MOD-16 — Teams

| Feature ID | Feature name | Parent module | Functional description | Proposed release | Related modules | Planning status | Business-rule status | Implementation status |
|---|---|---|---|---|---|---|---|---|
| F-16-01 | Teams List | MOD-16 | Browse teams. | REL-0.2 | MOD-14, MOD-15 | Approved Planning Scope | To Be Specified | Not Started |
| F-16-02 | Team Details | MOD-16 | Inspect team details. | REL-0.2 | MOD-14, MOD-15 | Approved Planning Scope | To Be Specified | Not Started |
| F-16-03 | Create / Edit Team | MOD-16 | Create and edit teams. | REL-0.2 | MOD-14, MOD-15 | Approved Planning Scope | To Be Specified | Not Started |
| F-16-04 | Team Manager | MOD-16 | Identify a team's manager. | REL-0.2 | MOD-14, MOD-15 | Approved Planning Scope | To Be Specified | Not Started |
| F-16-05 | Team Members | MOD-16 | Manage team membership. | REL-0.2 | MOD-14, MOD-15 | Approved Planning Scope | To Be Specified | Not Started |
| F-16-06 | Team Assignment | MOD-16 | Assign work or records to teams. | REL-0.2 | MOD-14, MOD-15 | Approved Planning Scope | To Be Specified | Not Started |
| F-16-07 | Team Performance | MOD-16 | Review team performance. | REL-0.2 | MOD-14, MOD-15 | Approved Planning Scope | To Be Specified | Not Started |
| F-16-08 | Team Data Scope | MOD-16 | Apply team-based data scope. | REL-0.2 | MOD-14, MOD-15 | Approved Planning Scope | To Be Specified | Not Started |

## MOD-17 — Notifications

| Feature ID | Feature name | Parent module | Functional description | Proposed release | Related modules | Planning status | Business-rule status | Implementation status |
|---|---|---|---|---|---|---|---|---|
| F-17-01 | Notification Center | MOD-17 | Display in-app notifications. | REL-0.5 | MOD-11, MOD-14, MOD-15 | Approved Planning Scope | To Be Specified | Not Started |
| F-17-02 | Real-time Notifications | MOD-17 | Deliver real-time notifications through a pending transport. | REL-0.5 | MOD-11, MOD-14, MOD-15 | Approved Planning Scope | To Be Specified | Not Started |
| F-17-03 | Unread Counter | MOD-17 | Show the unread notification count. | REL-0.5 | MOD-11, MOD-14, MOD-15 | Approved Planning Scope | To Be Specified | Not Started |
| F-17-04 | Mark as Read | MOD-17 | Mark a notification as read. | REL-0.5 | MOD-11, MOD-14, MOD-15 | Approved Planning Scope | To Be Specified | Not Started |
| F-17-05 | Mark All as Read | MOD-17 | Mark all notifications as read. | REL-0.5 | MOD-11, MOD-14, MOD-15 | Approved Planning Scope | To Be Specified | Not Started |
| F-17-06 | Notification Filters | MOD-17 | Filter notifications. | REL-0.5 | MOD-11, MOD-14, MOD-15 | Approved Planning Scope | To Be Specified | Not Started |
| F-17-07 | Notification Preferences | MOD-17 | Manage notification preferences. | REL-0.5 | MOD-11, MOD-14, MOD-15 | Approved Planning Scope | To Be Specified | Not Started |
| F-17-08 | Related Record Navigation | MOD-17 | Navigate to related authorized records. | REL-0.5 | MOD-11, MOD-14, MOD-15 | Approved Planning Scope | To Be Specified | Not Started |
| F-17-09 | Connection Recovery | MOD-17 | Recover notification connectivity after interruption. | REL-0.5 | MOD-11, MOD-14, MOD-15 | Approved Planning Scope | To Be Specified | Not Started |

## MOD-18 — Audit Logs

| Feature ID | Feature name | Parent module | Functional description | Proposed release | Related modules | Planning status | Business-rule status | Implementation status |
|---|---|---|---|---|---|---|---|---|
| F-18-01 | Audit Log Table | MOD-18 | Browse audit records. | REL-0.7 | MOD-01, MOD-14, MOD-15 | Approved Planning Scope | To Be Specified | Not Started |
| F-18-02 | Actor Information | MOD-18 | Identify the actor of an audited action. | REL-0.7 | MOD-01, MOD-14, MOD-15 | Approved Planning Scope | To Be Specified | Not Started |
| F-18-03 | Action Type | MOD-18 | Classify audited actions. | REL-0.7 | MOD-01, MOD-14, MOD-15 | Approved Planning Scope | To Be Specified | Not Started |
| F-18-04 | Entity Information | MOD-18 | Identify affected entities. | REL-0.7 | MOD-01, MOD-14, MOD-15 | Approved Planning Scope | To Be Specified | Not Started |
| F-18-05 | Change Details | MOD-18 | Inspect recorded change details. | REL-0.7 | MOD-01, MOD-14, MOD-15 | Approved Planning Scope | To Be Specified | Not Started |
| F-18-06 | Before / After Values | MOD-18 | Show permitted before and after values. | REL-0.7 | MOD-01, MOD-14, MOD-15 | Approved Planning Scope | To Be Specified | Not Started |
| F-18-07 | Timestamp | MOD-18 | Display audit timestamps. | REL-0.7 | MOD-01, MOD-14, MOD-15 | Approved Planning Scope | To Be Specified | Not Started |
| F-18-08 | Security Events | MOD-18 | Record security events. | REL-0.1 | MOD-01, MOD-14, MOD-15 | Approved Planning Scope | To Be Specified | Not Started |
| F-18-09 | Advanced Filters | MOD-18 | Filter audit records. | REL-0.7 | MOD-01, MOD-14, MOD-15 | Approved Planning Scope | To Be Specified | Not Started |
| F-18-10 | Audit Export | MOD-18 | Export permitted audit information. | REL-0.7 | MOD-01, MOD-14, MOD-15 | Approved Planning Scope | To Be Specified | Not Started |
| F-18-11 | Read-only Audit Records | MOD-18 | Prevent editing audit records through the interface. | REL-0.1 | MOD-01, MOD-14, MOD-15 | Approved Planning Scope | To Be Specified | Not Started |

## MOD-19 — Settings

| Feature ID | Feature name | Parent module | Functional description | Proposed release | Related modules | Planning status | Business-rule status | Implementation status |
|---|---|---|---|---|---|---|---|---|
| F-19-01 | Organization Settings | MOD-19 | Manage organization settings. | REL-0.7 | MOD-07, MOD-15, MOD-17 | Approved Planning Scope | To Be Specified | Not Started |
| F-19-02 | General Settings | MOD-19 | Manage general settings. | REL-0.7 | MOD-07, MOD-15, MOD-17 | Approved Planning Scope | To Be Specified | Not Started |
| F-19-03 | Appearance | MOD-19 | Configure appearance preferences. | REL-0.7 | MOD-07, MOD-15, MOD-17 | Approved Planning Scope | To Be Specified | Not Started |
| F-19-04 | Language | MOD-19 | Configure language settings. | REL-0.7 | MOD-07, MOD-15, MOD-17 | Approved Planning Scope | To Be Specified | Not Started |
| F-19-05 | Regional Settings | MOD-19 | Configure regional settings. | REL-0.7 | MOD-07, MOD-15, MOD-17 | Approved Planning Scope | To Be Specified | Not Started |
| F-19-06 | Currency Settings | MOD-19 | Configure currency settings. | REL-0.7 | MOD-07, MOD-15, MOD-17 | Approved Planning Scope | To Be Specified | Not Started |
| F-19-07 | Timezone | MOD-19 | Configure timezone settings. | REL-0.7 | MOD-07, MOD-15, MOD-17 | Approved Planning Scope | To Be Specified | Not Started |
| F-19-08 | Pipeline Configuration | MOD-19 | Configure sales pipelines. | REL-0.7 | MOD-07, MOD-15, MOD-17 | Approved Planning Scope | To Be Specified | Not Started |
| F-19-09 | Custom Fields | MOD-19 | Configure custom fields. | REL-0.7 | MOD-07, MOD-15, MOD-17 | Approved Planning Scope | To Be Specified | Not Started |
| F-19-10 | Tags Management | MOD-19 | Manage tags. | REL-0.7 | MOD-07, MOD-15, MOD-17 | Approved Planning Scope | To Be Specified | Not Started |
| F-19-11 | Notification Settings | MOD-19 | Configure notification settings. | REL-0.7 | MOD-07, MOD-15, MOD-17 | Approved Planning Scope | To Be Specified | Not Started |
| F-19-12 | Security Settings | MOD-19 | Configure security settings. | REL-0.7 | MOD-07, MOD-15, MOD-17 | Approved Planning Scope | To Be Specified | Not Started |

## MOD-20 — Profile

| Feature ID | Feature name | Parent module | Functional description | Proposed release | Related modules | Planning status | Business-rule status | Implementation status |
|---|---|---|---|---|---|---|---|---|
| F-20-01 | Personal Information | MOD-20 | Review personal information. | REL-0.7 | MOD-01, MOD-14, MOD-17 | Approved Planning Scope | To Be Specified | Not Started |
| F-20-02 | Avatar | MOD-20 | Manage the profile avatar. | REL-0.7 | MOD-01, MOD-14, MOD-17 | Approved Planning Scope | To Be Specified | Not Started |
| F-20-03 | Change Password | MOD-20 | Change the current user's password. | REL-0.1 | MOD-01, MOD-14, MOD-17 | Approved Planning Scope | To Be Specified | Not Started |
| F-20-04 | Language Preference | MOD-20 | Set the preferred language. | REL-0.1 | MOD-01, MOD-14, MOD-17 | Approved Planning Scope | To Be Specified | Not Started |
| F-20-05 | Theme Preference | MOD-20 | Set the preferred theme. | REL-0.1 | MOD-01, MOD-14, MOD-17 | Approved Planning Scope | To Be Specified | Not Started |
| F-20-06 | Timezone Preference | MOD-20 | Set the preferred timezone. | REL-0.1 | MOD-01, MOD-14, MOD-17 | Approved Planning Scope | To Be Specified | Not Started |
| F-20-07 | Dashboard Preferences | MOD-20 | Manage dashboard preferences. | REL-0.7 | MOD-01, MOD-14, MOD-17 | Approved Planning Scope | To Be Specified | Not Started |
| F-20-08 | Active Sessions | MOD-20 | Review active sessions. | REL-0.1 | MOD-01, MOD-14, MOD-17 | Approved Planning Scope | To Be Specified | Not Started |
| F-20-09 | Notification Preferences | MOD-20 | Manage personal notification preferences. | REL-0.7 | MOD-01, MOD-14, MOD-17 | Approved Planning Scope | To Be Specified | Not Started |

## MOD-21 — Global Utilities

| Feature ID | Feature name | Parent module | Functional description | Proposed release | Related modules | Planning status | Business-rule status | Implementation status |
|---|---|---|---|---|---|---|---|---|
| F-21-01 | Global Search | MOD-21 | Search permitted CRM records globally. | REL-0.7 | MOD-03, MOD-04, MOD-05, MOD-06, MOD-15 | Approved Planning Scope | To Be Specified | Not Started |
| F-21-02 | Command Palette | MOD-21 | Open available actions through a command palette. | REL-0.7 | MOD-03, MOD-04, MOD-05, MOD-06, MOD-15 | Approved Planning Scope | To Be Specified | Not Started |
| F-21-03 | Keyboard Shortcuts | MOD-21 | Navigate or invoke actions with keyboard shortcuts. | REL-0.7 | MOD-03, MOD-04, MOD-05, MOD-06, MOD-15 | Approved Planning Scope | To Be Specified | Not Started |
| F-21-04 | Favorites | MOD-21 | Save favorite items. | REL-0.7 | MOD-03, MOD-04, MOD-05, MOD-06, MOD-15 | Approved Planning Scope | To Be Specified | Not Started |
| F-21-05 | Recently Viewed | MOD-21 | Review recently viewed records. | REL-0.7 | MOD-03, MOD-04, MOD-05, MOD-06, MOD-15 | Approved Planning Scope | To Be Specified | Not Started |
| F-21-06 | Breadcrumbs | MOD-21 | Show hierarchical navigation context. | REL-0.7 | MOD-03, MOD-04, MOD-05, MOD-06, MOD-15 | Approved Planning Scope | To Be Specified | Not Started |
| F-21-07 | Quick Create | MOD-21 | Offer quick creation of supported records. | REL-0.7 | MOD-03, MOD-04, MOD-05, MOD-06, MOD-15 | Approved Planning Scope | To Be Specified | Not Started |
| F-21-08 | Global Filters | MOD-21 | Apply shared filters across relevant views. | REL-0.7 | MOD-03, MOD-04, MOD-05, MOD-06, MOD-15 | Approved Planning Scope | To Be Specified | Not Started |
| F-21-09 | Contextual Actions | MOD-21 | Present actions relevant to the current context. | REL-0.7 | MOD-03, MOD-04, MOD-05, MOD-06, MOD-15 | Approved Planning Scope | To Be Specified | Not Started |

## MOD-22 — Import & Export

| Feature ID | Feature name | Parent module | Functional description | Proposed release | Related modules | Planning status | Business-rule status | Implementation status |
|---|---|---|---|---|---|---|---|---|
| F-22-01 | CSV Import | MOD-22 | Import records from CSV files. | REL-0.7 | MOD-03, MOD-04, MOD-05, MOD-06, MOD-15 | Approved Planning Scope | To Be Specified | Not Started |
| F-22-02 | Excel Import | MOD-22 | Import records from Excel files. | REL-0.7 | MOD-03, MOD-04, MOD-05, MOD-06, MOD-15 | Approved Planning Scope | To Be Specified | Not Started |
| F-22-03 | Column Mapping | MOD-22 | Map input columns to CRM fields. | REL-0.7 | MOD-03, MOD-04, MOD-05, MOD-06, MOD-15 | Approved Planning Scope | To Be Specified | Not Started |
| F-22-04 | Data Validation | MOD-22 | Validate imported data. | REL-0.7 | MOD-03, MOD-04, MOD-05, MOD-06, MOD-15 | Approved Planning Scope | To Be Specified | Not Started |
| F-22-05 | Import Preview | MOD-22 | Preview records before import. | REL-0.7 | MOD-03, MOD-04, MOD-05, MOD-06, MOD-15 | Approved Planning Scope | To Be Specified | Not Started |
| F-22-06 | Duplicate Handling | MOD-22 | Handle potential duplicates during import. | REL-0.7 | MOD-03, MOD-04, MOD-05, MOD-06, MOD-15 | Approved Planning Scope | To Be Specified | Not Started |
| F-22-07 | Import Error Report | MOD-22 | Report import validation errors. | REL-0.7 | MOD-03, MOD-04, MOD-05, MOD-06, MOD-15 | Approved Planning Scope | To Be Specified | Not Started |
| F-22-08 | CSV Export | MOD-22 | Export records to CSV. | REL-0.7 | MOD-03, MOD-04, MOD-05, MOD-06, MOD-15 | Approved Planning Scope | To Be Specified | Not Started |
| F-22-09 | Excel Export | MOD-22 | Export records to Excel. | REL-0.7 | MOD-03, MOD-04, MOD-05, MOD-06, MOD-15 | Approved Planning Scope | To Be Specified | Not Started |
| F-22-10 | PDF Export | MOD-22 | Export permitted data to PDF. | REL-0.7 | MOD-03, MOD-04, MOD-05, MOD-06, MOD-15 | Approved Planning Scope | To Be Specified | Not Started |
| F-22-11 | Permission-aware Export | MOD-22 | Enforce permissions during export. | REL-0.7 | MOD-03, MOD-04, MOD-05, MOD-06, MOD-15 | Approved Planning Scope | To Be Specified | Not Started |
| F-22-12 | Import History | MOD-22 | Review import history. | REL-0.7 | MOD-03, MOD-04, MOD-05, MOD-06, MOD-15 | Approved Planning Scope | To Be Specified | Not Started |
