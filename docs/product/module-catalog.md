# Module catalog

All modules are in Approved Planning Scope. Releases are proposed primary delivery milestones. See the [release roadmap](release-roadmap.md) for sequencing and foundations. The [feature catalog](feature-catalog.md) owns individual feature entries.

## MOD-01 — Authentication

**Purpose** — Authenticate and end a user session.

**Responsibilities** — Accept an administrator-issued invitation. Recover access through a password reset. Update an authenticated user's password. Manage authenticated session lifecycle. Offer a persistent sign-in option. Restrict access after failed sign-in attempts. Require authentication for protected routes. Present authentication and permission denial states.

**Related modules** — MOD-14, MOD-15, MOD-20.

**Feature range** — F-01-01 through F-01-09.

**Proposed primary release** — REL-0.1.

**Planning status** — Approved Planning Scope.

## MOD-02 — Dashboard & Intelligence

**Purpose** — Explore sales and customer geography on a map.

**Responsibilities** — Animate defined geographic sales relationships. Display key performance metrics. Summarize revenue over time. Present projected sales. Summarize deals across pipeline stages. Show recent CRM activity. Compare team performance. Reorder dashboard widgets by dragging. Resize widgets within allowed grid constraints. Configure individual widgets. Save user-specific dashboard layouts. Filter dashboard data by date range.

**Related modules** — MOD-06, MOD-07, MOD-11, MOD-13, MOD-16, MOD-15.

**Feature range** — F-02-01 through F-02-13.

**Proposed primary release** — REL-0.6.

**Planning status** — Approved Planning Scope.

## MOD-03 — Contacts

**Purpose** — Browse contacts within permitted scope.

**Responsibilities** — Inspect a contact's information and relationships. Create, update or delete contact records where permitted. Archive and restore contacts. Display a contact's avatar. Associate contacts with companies. Identify the owner of a contact. Organize contacts with tags and segments. Attach notes and files to contacts. Review contact activity chronologically. Inspect deals related to a contact. Identify potential duplicate contacts. Apply supported actions to selected contacts. Import and export contact records.

**Related modules** — MOD-04, MOD-06, MOD-11.

**Feature range** — F-03-01 through F-03-14.

**Proposed primary release** — REL-0.2.

**Planning status** — Approved Planning Scope.

## MOD-04 — Companies

**Purpose** — Browse company records.

**Responsibilities** — Inspect company details and relationships. Maintain company records through permitted operations. Classify companies by industry. Record company size. Record company geographic location. Inspect contacts associated with a company. Inspect deals associated with a company. Summarize revenue associated with a company. Review company activity history. Identify the responsible company owner. Apply actions to selected companies.

**Related modules** — MOD-03, MOD-06, MOD-10.

**Feature range** — F-04-01 through F-04-12.

**Proposed primary release** — REL-0.2.

**Planning status** — Approved Planning Scope.

## MOD-05 — Leads

**Purpose** — Browse leads within permitted scope.

**Responsibilities** — Inspect lead details. Record how a lead originated. Track lead status. Score leads using business rules to be specified. Assign responsibility for leads. Record lead qualification. Convert a qualified lead through the approved workflow. Identify potential duplicate leads. Review lead conversion history. Assign multiple leads together. Analyze lead acquisition and conversion.

**Related modules** — MOD-03, MOD-04, MOD-06, MOD-14.

**Feature range** — F-05-01 through F-05-12.

**Proposed primary release** — REL-0.3.

**Planning status** — Approved Planning Scope.

## MOD-06 — Deals

**Purpose** — Browse deals within permitted scope.

**Responsibilities** — Inspect deal details and relationships. Maintain deal records where permitted. Record the commercial value of a deal. Record deal probability. Track expected closing dates. Associate deals with contacts and companies. Associate products with deals. Identify the responsible deal owner. Review activities linked to a deal. Track won and lost deals. Record reasons for lost deals. Review deal history. Apply actions to selected deals.

**Related modules** — MOD-03, MOD-04, MOD-07, MOD-08, MOD-09.

**Feature range** — F-06-01 through F-06-14.

**Proposed primary release** — REL-0.3.

**Planning status** — Approved Planning Scope.

## MOD-07 — Sales Pipeline

**Purpose** — Manage multiple sales pipelines.

**Responsibilities** — Define stages within pipelines. View deals on a stage-based board. Move deals between stages by dragging. Change stage order. Configure stage probabilities. Validate stage transitions against future rules. Manage pipeline settings. Configure stage colors. Display deal summaries on board cards. Filter the pipeline board. Review stage transition history. Move deals using keyboard controls.

**Related modules** — MOD-06, MOD-15.

**Feature range** — F-07-01 through F-07-13.

**Proposed primary release** — REL-0.3.

**Planning status** — Approved Planning Scope.

## MOD-08 — Products & Services

**Purpose** — Browse the product catalog.

**Responsibilities** — Browse the service catalog. Inspect product details. Organize products into categories. Track product stock keeping identifiers. Maintain product and service prices. Manage price lists. Represent prices in relevant currencies. Define discount rules for commercial use. Configure applicable taxes. Manage product availability status. Analyze product sales.

**Related modules** — MOD-06, MOD-09, MOD-10.

**Feature range** — F-08-01 through F-08-12.

**Proposed primary release** — REL-0.4.

**Planning status** — Approved Planning Scope.

## MOD-09 — Quotes

**Purpose** — Browse quotes.

**Responsibilities** — Compose a quote from commercial information. Inspect quote details. Manage quote product line items. Record quantity and unit price. Apply discounts and taxes. Calculate quote totals. Track quote status. Record quote expiration. Review quote versions. Generate a quote PDF. Convert a quote into an order.

**Related modules** — MOD-06, MOD-08, MOD-10.

**Feature range** — F-09-01 through F-09-12.

**Proposed primary release** — REL-0.4.

**Planning status** — Approved Planning Scope.

## MOD-10 — Orders

**Purpose** — Browse orders.

**Responsibilities** — Inspect order details. Create an order from a quote. Inspect and maintain order line items. Track order status. Identify orders by order number. Review order history. Associate orders with customers. Relate orders to revenue information. Cancel orders where permitted. Export order information.

**Related modules** — MOD-04, MOD-08, MOD-09.

**Feature range** — F-10-01 through F-10-11.

**Proposed primary release** — REL-0.4.

**Planning status** — Approved Planning Scope.

## MOD-11 — Tasks & Activities

**Purpose** — Browse tasks.

**Responsibilities** — Review tasks assigned to the current user. Review team tasks within scope. View tasks on a board. Record task priority. Track task due dates. Assign tasks to users. Track task status. Support recurring task definitions. Provide task reminders. Record calls as activities. Record meetings. Review chronological activity history. Associate activities with CRM records.

**Related modules** — MOD-03, MOD-06, MOD-12, MOD-17.

**Feature range** — F-11-01 through F-11-14.

**Proposed primary release** — REL-0.5.

**Planning status** — Approved Planning Scope.

## MOD-12 — Calendar

**Purpose** — Display dates in the Gregorian calendar.

**Responsibilities** — Display dates in the Jalali calendar. Show events in a month view. Show events in a week view. Show events in a day view. Show events in an agenda. Create and edit calendar events. Move events by dragging. Resize event durations interactively. Classify events by category. Display events with timezone awareness. Integrate tasks and meetings with the calendar.

**Related modules** — MOD-11, MOD-14.

**Feature range** — F-12-01 through F-12-12.

**Proposed primary release** — REL-0.5.

**Planning status** — Approved Planning Scope.

## MOD-13 — Reports & Analytics

**Purpose** — Present sales reports.

**Responsibilities** — Analyze revenue trends. Analyze lead conversion. Analyze customer information. Analyze pipeline performance. Present sales forecasts. Analyze team performance. Analyze sales by geography. Filter report data. Compare reporting periods. Save report configurations. Export permitted report data. Configure custom reports.

**Related modules** — MOD-02, MOD-05, MOD-06, MOD-07.

**Feature range** — F-13-01 through F-13-13.

**Proposed primary release** — REL-0.6.

**Planning status** — Approved Planning Scope.

## MOD-14 — Users

**Purpose** — Browse users.

**Responsibilities** — Inspect user details. Create users through administration. Invite users through the approved process. Edit user information. Activate or deactivate accounts. Assign roles to users. Assign users to teams. Review user activity. Revoke user sessions. Manage outstanding invitations.

**Related modules** — MOD-01, MOD-15, MOD-16.

**Feature range** — F-14-01 through F-14-11.

**Proposed primary release** — REL-0.2.

**Planning status** — Approved Planning Scope.

## MOD-15 — Roles & Permissions

**Purpose** — Represent protected system roles.

**Responsibilities** — Support organization-defined roles. Create custom roles. Edit role definitions. Display permissions in a matrix. Organize permissions into groups. Represent record-level data scopes. Assign roles to users. Inspect effective permissions. Protect system roles from unsafe changes. Audit permission changes.

**Related modules** — MOD-14, MOD-16, MOD-18.

**Feature range** — F-15-01 through F-15-11.

**Proposed primary release** — REL-0.2.

**Planning status** — Approved Planning Scope.

## MOD-16 — Teams

**Purpose** — Browse teams.

**Responsibilities** — Inspect team details. Create and edit teams. Identify a team's manager. Manage team membership. Assign work or records to teams. Review team performance. Apply team-based data scope.

**Related modules** — MOD-14, MOD-15.

**Feature range** — F-16-01 through F-16-08.

**Proposed primary release** — REL-0.2.

**Planning status** — Approved Planning Scope.

## MOD-17 — Notifications

**Purpose** — Display in-app notifications.

**Responsibilities** — Deliver real-time notifications through a pending transport. Show the unread notification count. Mark a notification as read. Mark all notifications as read. Filter notifications. Manage notification preferences. Navigate to related authorized records. Recover notification connectivity after interruption.

**Related modules** — MOD-11, MOD-14, MOD-15.

**Feature range** — F-17-01 through F-17-09.

**Proposed primary release** — REL-0.5.

**Planning status** — Approved Planning Scope.

## MOD-18 — Audit Logs

**Purpose** — Browse audit records.

**Responsibilities** — Identify the actor of an audited action. Classify audited actions. Identify affected entities. Inspect recorded change details. Show permitted before and after values. Display audit timestamps. Record security events. Filter audit records. Export permitted audit information. Prevent editing audit records through the interface.

**Related modules** — MOD-01, MOD-14, MOD-15.

**Feature range** — F-18-01 through F-18-11.

**Proposed primary release** — REL-0.7.

**Planning status** — Approved Planning Scope.

## MOD-19 — Settings

**Purpose** — Manage organization settings.

**Responsibilities** — Manage general settings. Configure appearance preferences. Configure language settings. Configure regional settings. Configure currency settings. Configure timezone settings. Configure sales pipelines. Configure custom fields. Manage tags. Configure notification settings. Configure security settings.

**Related modules** — MOD-07, MOD-15, MOD-17.

**Feature range** — F-19-01 through F-19-12.

**Proposed primary release** — REL-0.7.

**Planning status** — Approved Planning Scope.

## MOD-20 — Profile

**Purpose** — Review personal information.

**Responsibilities** — Manage the profile avatar. Change the current user's password. Set the preferred language. Set the preferred theme. Set the preferred timezone. Manage dashboard preferences. Review active sessions. Manage personal notification preferences.

**Related modules** — MOD-01, MOD-14, MOD-17.

**Feature range** — F-20-01 through F-20-09.

**Proposed primary release** — REL-0.7.

**Planning status** — Approved Planning Scope.

## MOD-21 — Global Utilities

**Purpose** — Search permitted CRM records globally.

**Responsibilities** — Open available actions through a command palette. Navigate or invoke actions with keyboard shortcuts. Save favorite items. Review recently viewed records. Show hierarchical navigation context. Offer quick creation of supported records. Apply shared filters across relevant views. Present actions relevant to the current context.

**Related modules** — MOD-03, MOD-04, MOD-05, MOD-06, MOD-15.

**Feature range** — F-21-01 through F-21-09.

**Proposed primary release** — REL-0.7.

**Planning status** — Approved Planning Scope.

## MOD-22 — Import & Export

**Purpose** — Import records from CSV files.

**Responsibilities** — Import records from Excel files. Map input columns to CRM fields. Validate imported data. Preview records before import. Handle potential duplicates during import. Report import validation errors. Export records to CSV. Export records to Excel. Export permitted data to PDF. Enforce permissions during export. Review import history.

**Related modules** — MOD-03, MOD-04, MOD-05, MOD-06, MOD-15.

**Feature range** — F-22-01 through F-22-12.

**Proposed primary release** — REL-0.7.

**Planning status** — Approved Planning Scope.
