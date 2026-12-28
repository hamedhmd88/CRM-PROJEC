// Generated from approved project inventories by qa/catalog.cjs.
export const catalog = {
  "pages": [
    {
      "id": "PAGE-001",
      "name": "Login",
      "module": "MOD-01",
      "route": "`/login`",
      "family": "Workspace",
      "objective": "Sign in",
      "features": "F-01-01",
      "access": "Public authentication entry",
      "template": "TPL-010",
      "presentation": "Page candidate",
      "action": "Sign in",
      "components": "CMP-008",
      "patterns": "PAT-018, PAT-019",
      "visuals": "—",
      "permissions": "PERM-001 [E, N], PERM-002 [E"
    },
    {
      "id": "PAGE-002",
      "name": "Dashboard",
      "module": "MOD-02",
      "route": "`/dashboard`",
      "family": "Workspace",
      "objective": "Review sales intelligence and widgets",
      "features": "F-02-01, F-02-03, F-02-09, F-02-12",
      "access": "Permission and scope filtered",
      "template": "TPL-001",
      "presentation": "Page candidate",
      "action": "Configure layout and drill down",
      "components": "CMP-074, CMP-026, CMP-075",
      "patterns": "PAT-026, PAT-022",
      "visuals": "VIZ-007, WGT-001, WGT-005",
      "permissions": "PERM-163 [E, S, U], PERM-161 [E, PERM-162 [E, S], PERM-161 [C"
    },
    {
      "id": "PAGE-003",
      "name": "Contacts",
      "module": "MOD-03",
      "route": "`/contacts`",
      "family": "Customers",
      "objective": "Browse contacts",
      "features": "F-03-01, F-03-13",
      "access": "Scoped contact access",
      "template": "TPL-002",
      "presentation": "Page candidate",
      "action": "Search and create Contacts",
      "components": "CMP-058, CMP-062",
      "patterns": "PAT-009, PAT-010",
      "visuals": "—",
      "permissions": "PERM-046 [E, S, U], PERM-062 [E"
    },
    {
      "id": "PAGE-004",
      "name": "Contact details",
      "module": "MOD-03",
      "route": "`/contacts/[id]`",
      "family": "Customers",
      "objective": "Inspect a contact",
      "features": "F-03-02, F-03-06, F-03-10, F-03-11",
      "access": "Record-level access",
      "template": "TPL-003",
      "presentation": "Detail route candidate",
      "action": "Edit, archive and inspect activity",
      "components": "CMP-092, CMP-015, CMP-096, CMP-093",
      "patterns": "PAT-006, PAT-004, PAT-016",
      "visuals": "—",
      "permissions": "PERM-046 [C, S, U], PERM-054 [E, PERM-059 [E, PERM-060 [E"
    },
    {
      "id": "PAGE-005",
      "name": "Companies",
      "module": "MOD-04",
      "route": "`/companies`",
      "family": "Customers",
      "objective": "Browse companies",
      "features": "F-04-01, F-04-12",
      "access": "Scoped company access",
      "template": "TPL-002",
      "presentation": "Page candidate",
      "action": "Search and create Companies",
      "components": "CMP-058, CMP-062",
      "patterns": "PAT-009, PAT-010",
      "visuals": "—",
      "permissions": "PERM-065 [E, S, U], PERM-078 [E"
    },
    {
      "id": "PAGE-006",
      "name": "Company details",
      "module": "MOD-04",
      "route": "`/companies/[id]`",
      "family": "Customers",
      "objective": "Inspect a company",
      "features": "F-04-02, F-04-07, F-04-08",
      "access": "Record-level access",
      "template": "TPL-003",
      "presentation": "Detail route candidate",
      "action": "Inspect links and history",
      "components": "CMP-092, CMP-093",
      "patterns": "PAT-006, PAT-016",
      "visuals": "—",
      "permissions": "PERM-065 [C, S, U], PERM-074 [E, PERM-075 [E"
    },
    {
      "id": "PAGE-007",
      "name": "Leads",
      "module": "MOD-05",
      "route": "`/leads`",
      "family": "Sales",
      "objective": "Review and qualify leads",
      "features": "F-05-01, F-05-07, F-05-08",
      "access": "Scoped lead access",
      "template": "TPL-002",
      "presentation": "Page candidate",
      "action": "Qualify or convert eligible Leads",
      "components": "CMP-058, CMP-020, CMP-046",
      "patterns": "PAT-009, PAT-006, PAT-004, PAT-019, PAT-020",
      "visuals": "—",
      "permissions": "PERM-079 [E, S, U], PERM-083 [E, PERM-084 [E"
    },
    {
      "id": "PAGE-008",
      "name": "Deals",
      "module": "MOD-06",
      "route": "`/deals`",
      "family": "Sales",
      "objective": "Browse sales opportunities",
      "features": "F-06-01, F-06-11",
      "access": "Scoped deal access",
      "template": "TPL-002",
      "presentation": "Page candidate",
      "action": "Review and close eligible Deals",
      "components": "CMP-058, CMP-023",
      "patterns": "PAT-009, PAT-006, PAT-005, PAT-019",
      "visuals": "—",
      "permissions": "PERM-091 [E, S, U], PERM-101 [E, PERM-102 [E, PERM-103 [E"
    },
    {
      "id": "PAGE-009",
      "name": "Pipeline board",
      "module": "MOD-07",
      "route": "`/pipelines/[id]`",
      "family": "Sales",
      "objective": "Review and move deals through stages",
      "features": "F-07-02, F-07-03, F-07-04, F-07-13",
      "access": "Check pipeline and deal permissions",
      "template": "TPL-005",
      "presentation": "Page candidate",
      "action": "Move eligible Deals",
      "components": "CMP-020, CMP-077, CMP-078",
      "patterns": "PAT-004, PAT-021, PAT-017, PAT-019, PAT-020, PAT-027",
      "visuals": "—",
      "permissions": "PERM-110 [E, U], PERM-105 [C, S, PERM-099 [E, PERM-100 [E"
    },
    {
      "id": "PAGE-010",
      "name": "Products",
      "module": "MOD-08",
      "route": "`/products`",
      "family": "Commercial",
      "objective": "Browse products and services",
      "features": "F-08-01, F-08-02, F-08-06",
      "access": "Commercial access",
      "template": "TPL-002",
      "presentation": "Page candidate",
      "action": "Review catalog and prices",
      "components": "CMP-058, CMP-010",
      "patterns": "PAT-009, PAT-004",
      "visuals": "—",
      "permissions": "PERM-114 [E, S, U], PERM-115 [E, PERM-114 [C, PERM-120 [E"
    },
    {
      "id": "PAGE-011",
      "name": "Quotes",
      "module": "MOD-09",
      "route": "`/quotes`",
      "family": "Commercial",
      "objective": "Browse quotes",
      "features": "F-09-01, F-09-08",
      "access": "Scoped commercial access",
      "template": "TPL-002",
      "presentation": "Page candidate",
      "action": "Review and create Quotes",
      "components": "CMP-058, CMP-097",
      "patterns": "PAT-009, PAT-006, PAT-005, PAT-019, PAT-020",
      "visuals": "—",
      "permissions": "PERM-130 [E, S, U], PERM-133 [E, PERM-135 [E, PERM-136 [E, PERM-137 [E"
    },
    {
      "id": "PAGE-012",
      "name": "New quote",
      "module": "MOD-09",
      "route": "`/quotes/new`",
      "family": "Commercial",
      "objective": "Compose a quote",
      "features": "F-09-02, F-09-04, F-09-07",
      "access": "Quote creation permission",
      "template": "TPL-008",
      "presentation": "Page candidate",
      "action": "Save or issue eligible Quote",
      "components": "CMP-084, CMP-085",
      "patterns": "PAT-004, PAT-019",
      "visuals": "—",
      "permissions": "PERM-131 [E, S, U], PERM-132 [E, PERM-130 [C"
    },
    {
      "id": "PAGE-013",
      "name": "Orders",
      "module": "MOD-10",
      "route": "`/orders`",
      "family": "Commercial",
      "objective": "Browse orders",
      "features": "F-10-01, F-10-05",
      "access": "Scoped order access",
      "template": "TPL-002",
      "presentation": "Page candidate",
      "action": "Review Orders",
      "components": "CMP-058, CMP-097",
      "patterns": "PAT-009, PAT-006",
      "visuals": "—",
      "permissions": "PERM-143 [E, S, U], PERM-145 [E, PERM-146 [E"
    },
    {
      "id": "PAGE-014",
      "name": "Tasks",
      "module": "MOD-11",
      "route": "`/tasks`",
      "family": "Productivity",
      "objective": "Review tasks",
      "features": "F-11-01, F-11-02, F-11-03",
      "access": "Assigned and team scope",
      "template": "TPL-002",
      "presentation": "Page candidate",
      "action": "Review and assign Tasks",
      "components": "CMP-080",
      "patterns": "PAT-009",
      "visuals": "—",
      "permissions": "PERM-150 [E, S, U], PERM-151 [E, PERM-150 [C"
    },
    {
      "id": "PAGE-015",
      "name": "Calendar",
      "module": "MOD-12",
      "route": "`/calendar`",
      "family": "Productivity",
      "objective": "Review scheduled events",
      "features": "F-12-03, F-12-07, F-12-11, F-12-12",
      "access": "Scoped event access",
      "template": "TPL-006",
      "presentation": "Page candidate",
      "action": "Navigate dates and edit events",
      "components": "CMP-079, CMP-020, CMP-017",
      "patterns": "PAT-022, PAT-003, PAT-028",
      "visuals": "—",
      "permissions": "PERM-158 [C, S, U], PERM-159 [E"
    },
    {
      "id": "PAGE-016",
      "name": "Activities",
      "module": "MOD-11",
      "route": "`/activities`",
      "family": "Productivity",
      "objective": "Review activity history",
      "features": "F-11-11, F-11-12, F-11-13, F-11-14",
      "access": "Record scope applies",
      "template": "TPL-007",
      "presentation": "Page candidate",
      "action": "Review authorized activity",
      "components": "CMP-080, CMP-096, CMP-027",
      "patterns": "PAT-006, PAT-016",
      "visuals": "—",
      "permissions": "PERM-157 [E, U], PERM-150 [C, S, PERM-156 [E"
    },
    {
      "id": "PAGE-017",
      "name": "Analytics",
      "module": "MOD-13",
      "route": "`/analytics`",
      "family": "Insights",
      "objective": "Explore sales analytics",
      "features": "F-13-02, F-13-03, F-13-05, F-13-08",
      "access": "Scope aggregation by permission",
      "template": "TPL-009",
      "presentation": "Page candidate",
      "action": "Explore scoped analytics",
      "components": "CMP-071, CMP-072, CMP-074",
      "patterns": "PAT-026",
      "visuals": "VIZ-001, VIZ-003, VIZ-004",
      "permissions": "PERM-165 [C, S, U]"
    },
    {
      "id": "PAGE-018",
      "name": "Reports",
      "module": "MOD-13",
      "route": "`/reports`",
      "family": "Insights",
      "objective": "Review and configure reports",
      "features": "F-13-01, F-13-09, F-13-11, F-13-12, F-13-13",
      "access": "Report and export permissions",
      "template": "TPL-009",
      "presentation": "Page candidate",
      "action": "Configure personal reports",
      "components": "CMP-058, CMP-060, CMP-091",
      "patterns": "PAT-009, PAT-012, PAT-024, PAT-004",
      "visuals": "VIZ-005, VIZ-009, VIZ-013",
      "permissions": "PERM-165 [E, S, U], PERM-165 [C, PERM-166 [E, PERM-167 [E, PERM-168 [E"
    },
    {
      "id": "PAGE-019",
      "name": "Users",
      "module": "MOD-14",
      "route": "`/admin/users`",
      "family": "Administration",
      "objective": "Manage users and invitations",
      "features": "F-14-01, F-14-03, F-14-04, F-14-06, F-14-07, F-14-11",
      "access": "Administrative permission",
      "template": "TPL-012",
      "presentation": "Page candidate",
      "action": "Invite and manage eligible users",
      "components": "CMP-058, CMP-020, CMP-046, CMP-015",
      "patterns": "PAT-009, PAT-003, PAT-006, PAT-019, PAT-005, PAT-020",
      "visuals": "—",
      "permissions": "PERM-012 [E, S, U], PERM-014 [E, PERM-015 [E, PERM-017 [E, PERM-018 [E, PERM-022 [E"
    },
    {
      "id": "PAGE-020",
      "name": "Roles",
      "module": "MOD-15",
      "route": "`/admin/roles`",
      "family": "Administration",
      "objective": "Manage roles and permissions",
      "features": "F-15-01, F-15-02, F-15-05, F-15-07, F-15-09",
      "access": "Restricted administration",
      "template": "TPL-012",
      "presentation": "Page candidate",
      "action": "Review roles and grants",
      "components": "CMP-058, CMP-027",
      "patterns": "PAT-009, PAT-004, PAT-017",
      "visuals": "—",
      "permissions": "PERM-023 [E, S, U], PERM-043 [E, PERM-044 [E, PERM-026 [E, PERM-027 [E, PERM-029 [E"
    },
    {
      "id": "PAGE-021",
      "name": "Teams",
      "module": "MOD-16",
      "route": "`/admin/teams`",
      "family": "Administration",
      "objective": "Manage teams and membership",
      "features": "F-16-01, F-16-03, F-16-05, F-16-08",
      "access": "Administrative permission",
      "template": "TPL-012",
      "presentation": "Page candidate",
      "action": "Manage eligible teams",
      "components": "CMP-058, CMP-020, CMP-015, CMP-027",
      "patterns": "PAT-009, PAT-003, PAT-004, PAT-017",
      "visuals": "—",
      "permissions": "PERM-032 [E, S, U], PERM-034 [E, PERM-035 [E, PERM-041 [E, PERM-042 [E, PERM-037 [E, PERM-040 [E"
    },
    {
      "id": "PAGE-022",
      "name": "Audit logs",
      "module": "MOD-18",
      "route": "`/admin/audit-logs`",
      "family": "Administration",
      "objective": "Inspect audit records",
      "features": "F-18-01, F-18-05, F-18-09, F-18-10, F-18-11",
      "access": "Restricted audit access",
      "template": "TPL-012",
      "presentation": "Page candidate",
      "action": "Inspect read-only audit",
      "components": "CMP-058, CMP-027, CMP-060, CMP-091",
      "patterns": "PAT-009, PAT-006, PAT-012, PAT-024, PAT-017",
      "visuals": "—",
      "permissions": "PERM-172 [E, U], PERM-172 [C, PERM-174 [E"
    },
    {
      "id": "PAGE-023",
      "name": "Settings",
      "module": "MOD-19",
      "route": "`/settings`",
      "family": "Settings",
      "objective": "Manage organization settings",
      "features": "F-19-01, F-19-03, F-19-04, F-19-08, F-19-12",
      "access": "Settings permissions",
      "template": "TPL-011",
      "presentation": "Page candidate",
      "action": "Save organization settings",
      "components": "CMP-020, CMP-043",
      "patterns": "PAT-003, PAT-028, PAT-004",
      "visuals": "—",
      "permissions": "PERM-176 [E, U], PERM-175 [C, PERM-179 [E"
    },
    {
      "id": "PAGE-024",
      "name": "Profile",
      "module": "MOD-20",
      "route": "`/profile`",
      "family": "Profile",
      "objective": "Manage personal preferences",
      "features": "F-20-01, F-20-04, F-20-05, F-20-06, F-20-07",
      "access": "Current user",
      "template": "TPL-011",
      "presentation": "Page candidate",
      "action": "Save personal preferences",
      "components": "CMP-020, CMP-043, CMP-075",
      "patterns": "PAT-003, PAT-028, PAT-022",
      "visuals": "—",
      "permissions": "PERM-182 [E, S], PERM-183 [E, PERM-183 [C"
    },
    {
      "id": "PAGE-025",
      "name": "Invitation acceptance",
      "module": "MOD-01",
      "route": "Undecided",
      "family": "Workspace",
      "objective": "Accept an invitation",
      "features": "F-01-02",
      "access": "Validate invitation access",
      "template": "TPL-010",
      "presentation": "Flow or state",
      "action": "Accept eligible invitation",
      "components": "CMP-008",
      "patterns": "PAT-018, PAT-003, PAT-019",
      "visuals": "—",
      "permissions": "PERM-003 [E, N]"
    },
    {
      "id": "PAGE-026",
      "name": "Password recovery",
      "module": "MOD-01",
      "route": "Undecided",
      "family": "Workspace",
      "objective": "Recover account access",
      "features": "F-01-03",
      "access": "Public recovery flow",
      "template": "TPL-010",
      "presentation": "Flow or state",
      "action": "Request or complete recovery",
      "components": "CMP-008",
      "patterns": "PAT-018, PAT-003, PAT-019",
      "visuals": "—",
      "permissions": "PERM-004 [E, N], PERM-005 [E"
    },
    {
      "id": "PAGE-027",
      "name": "Authentication states",
      "module": "MOD-01",
      "route": "Undecided",
      "family": "Workspace",
      "objective": "Explain denied access",
      "features": "F-01-08, F-01-09",
      "access": "Avoid sensitive disclosures",
      "template": "TPL-013",
      "presentation": "Flow or state",
      "action": "Show safe access state",
      "components": "CMP-055",
      "patterns": "PAT-017",
      "visuals": "—",
      "permissions": "PERM-011 [E, N], PERM-011 [C"
    },
    {
      "id": "PAGE-028",
      "name": "Lead details",
      "module": "MOD-05",
      "route": "Undecided",
      "family": "Sales",
      "objective": "Inspect and qualify a lead",
      "features": "F-05-02, F-05-06, F-05-07, F-05-08",
      "access": "Record-level access",
      "template": "TPL-003",
      "presentation": "Detail route candidate",
      "action": "Review qualification",
      "components": "CMP-093, CMP-081, CMP-020, CMP-046",
      "patterns": "PAT-006, PAT-004, PAT-019, PAT-020",
      "visuals": "—",
      "permissions": "PERM-080 [E, S, U], PERM-081 [E, PERM-082 [E, PERM-083 [E, PERM-084 [E"
    },
    {
      "id": "PAGE-029",
      "name": "Deal details",
      "module": "MOD-06",
      "route": "Undecided",
      "family": "Sales",
      "objective": "Inspect a deal",
      "features": "F-06-02, F-06-07, F-06-10, F-06-13",
      "access": "Record-level access",
      "template": "TPL-003",
      "presentation": "Detail route candidate",
      "action": "Review deal history",
      "components": "CMP-093, CMP-092, CMP-096, CMP-030",
      "patterns": "PAT-006, PAT-016",
      "visuals": "—",
      "permissions": "PERM-093 [E, S, U], PERM-091 [C, PERM-104 [E"
    },
    {
      "id": "PAGE-030",
      "name": "Service and pricing views",
      "module": "MOD-08",
      "route": "Undecided",
      "family": "Commercial",
      "objective": "Review services and price lists",
      "features": "F-08-02, F-08-07, F-08-09, F-08-10",
      "access": "Commercial access",
      "template": "TPL-002",
      "presentation": "Collection variant",
      "action": "Review services and price lists",
      "components": "CMP-058, CMP-027, CMP-086",
      "patterns": "PAT-009, PAT-004",
      "visuals": "—",
      "permissions": "PERM-114 [C, S, U], PERM-122 [E, PERM-123 [E, PERM-124 [E, PERM-125 [E, PERM-127 [E, PERM-128 [E"
    },
    {
      "id": "PAGE-031",
      "name": "Quote details",
      "module": "MOD-09",
      "route": "Undecided",
      "family": "Commercial",
      "objective": "Review quote versions and output",
      "features": "F-09-03, F-09-10, F-09-11, F-09-12",
      "access": "Record-level access",
      "template": "TPL-008",
      "presentation": "Detail route candidate",
      "action": "Review versions and convert",
      "components": "CMP-087, CMP-030, CMP-091, CMP-046",
      "patterns": "PAT-006, PAT-004, PAT-019, PAT-020, PAT-024",
      "visuals": "—",
      "permissions": "PERM-130 [C, S, U], PERM-134 [E, PERM-141 [E, PERM-140 [E, PERM-142 [E"
    },
    {
      "id": "PAGE-032",
      "name": "Order details",
      "module": "MOD-10",
      "route": "Undecided",
      "family": "Commercial",
      "objective": "Review order lifecycle",
      "features": "F-10-02, F-10-07, F-10-10, F-10-11",
      "access": "Record-level access",
      "template": "TPL-008",
      "presentation": "Detail route candidate",
      "action": "Review snapshot and cancel",
      "components": "CMP-087, CMP-030, CMP-046, CMP-091",
      "patterns": "PAT-006, PAT-016, PAT-005, PAT-019, PAT-020, PAT-024",
      "visuals": "—",
      "permissions": "PERM-143 [C, S, U], PERM-148 [E, PERM-147 [E, PERM-149 [E"
    },
    {
      "id": "PAGE-033",
      "name": "Notification center",
      "module": "MOD-17",
      "route": "Undecided",
      "family": "Workspace",
      "objective": "Review notifications",
      "features": "F-17-01, F-17-04, F-17-05, F-17-06",
      "access": "Current user and record access",
      "template": "TPL-002",
      "presentation": "Collection or panel",
      "action": "Review and mark notices",
      "components": "CMP-053, CMP-060",
      "patterns": "PAT-015, PAT-006, PAT-012",
      "visuals": "—",
      "permissions": "PERM-169 [E, S], PERM-170 [E, PERM-169 [C"
    },
    {
      "id": "PAGE-034",
      "name": "Administrative settings",
      "module": "MOD-19",
      "route": "Undecided",
      "family": "Settings",
      "objective": "Review security and notification settings",
      "features": "F-19-11, F-19-12",
      "access": "Restricted settings access",
      "template": "TPL-011",
      "presentation": "Settings section",
      "action": "Manage authorized settings",
      "components": "CMP-020",
      "patterns": "PAT-003",
      "visuals": "—",
      "permissions": "PERM-178 [E, U], PERM-179 [E"
    },
    {
      "id": "PAGE-035",
      "name": "Import history",
      "module": "MOD-22",
      "route": "Undecided",
      "family": "Administration",
      "objective": "Review import results",
      "features": "F-22-05, F-22-07, F-22-12",
      "access": "Import permissions",
      "template": "TPL-002",
      "presentation": "Collection variant",
      "action": "Inspect import results",
      "components": "CMP-090, CMP-091",
      "patterns": "PAT-024, PAT-019, PAT-020, PAT-006",
      "visuals": "—",
      "permissions": "PERM-186 [C, U], PERM-187 [E"
    },
    {
      "id": "PAGE-036",
      "name": "Global search and commands",
      "module": "MOD-21",
      "route": "Undecided",
      "family": "Workspace",
      "objective": "Find permitted records and actions",
      "features": "F-21-01, F-21-02, F-21-09",
      "access": "Permission-filter results",
      "template": "",
      "presentation": "Global overlay",
      "action": "Search permitted records and commands",
      "components": "CMP-041, CMP-049",
      "patterns": "PAT-011, PAT-014",
      "visuals": "—",
      "permissions": "PERM-184 [E, S], PERM-184 [C"
    }
  ],
  "components": [
    {
      "id": "CMP-001",
      "name": "Button",
      "source": "N · Native HTML",
      "status": "Proposed"
    },
    {
      "id": "CMP-002",
      "name": "Icon Button",
      "source": "N · Native HTML",
      "status": "Proposed"
    },
    {
      "id": "CMP-003",
      "name": "Button Group / Toggle Group",
      "source": "R · Radix-based",
      "status": "Proposed"
    },
    {
      "id": "CMP-004",
      "name": "Split Button",
      "source": "C · Custom Shared UI / composition",
      "status": "Proposed"
    },
    {
      "id": "CMP-005",
      "name": "Toggle",
      "source": "R · Radix-based",
      "status": "Proposed"
    },
    {
      "id": "CMP-006",
      "name": "Link",
      "source": "N · Native HTML",
      "status": "Proposed"
    },
    {
      "id": "CMP-007",
      "name": "Floating Action",
      "source": "X · Rejected / deferred",
      "status": "Excluded"
    },
    {
      "id": "CMP-008",
      "name": "Input / Search Input / Password Input",
      "source": "N · Native HTML",
      "status": "Proposed"
    },
    {
      "id": "CMP-009",
      "name": "Textarea",
      "source": "N · Native HTML",
      "status": "Proposed"
    },
    {
      "id": "CMP-010",
      "name": "Number / Currency / Percentage Input",
      "source": "C · Custom Shared UI / composition",
      "status": "Proposed"
    },
    {
      "id": "CMP-011",
      "name": "Checkbox",
      "source": "N · Native HTML",
      "status": "Proposed"
    },
    {
      "id": "CMP-012",
      "name": "Radio Group",
      "source": "N · Native HTML",
      "status": "Proposed"
    },
    {
      "id": "CMP-013",
      "name": "Switch",
      "source": "R · Radix-based",
      "status": "Proposed"
    },
    {
      "id": "CMP-014",
      "name": "Select",
      "source": "R · Radix-based",
      "status": "Proposed"
    },
    {
      "id": "CMP-015",
      "name": "Multi Select / Combobox / Autocomplete",
      "source": "R · Radix-based",
      "status": "Proposed"
    },
    {
      "id": "CMP-016",
      "name": "Slider / Range Slider",
      "source": "R · Radix-based",
      "status": "Proposed"
    },
    {
      "id": "CMP-017",
      "name": "Date / Date Range / Time Picker",
      "source": "C · Custom Shared UI / composition",
      "status": "Proposed"
    },
    {
      "id": "CMP-018",
      "name": "File Input / File Upload",
      "source": "N · Native HTML",
      "status": "Proposed"
    },
    {
      "id": "CMP-019",
      "name": "Tag Input",
      "source": "C · Custom Shared UI / composition",
      "status": "Proposed"
    },
    {
      "id": "CMP-020",
      "name": "Field / Field Group",
      "source": "C · Custom Shared UI / composition",
      "status": "Proposed"
    },
    {
      "id": "CMP-021",
      "name": "Form Error",
      "source": "C · Custom Shared UI / composition",
      "status": "Proposed"
    },
    {
      "id": "CMP-022",
      "name": "Form Section",
      "source": "C · Custom Shared UI / composition",
      "status": "Proposed"
    },
    {
      "id": "CMP-023",
      "name": "Badge / Status Badge",
      "source": "C · Custom Shared UI / composition",
      "status": "Proposed"
    },
    {
      "id": "CMP-024",
      "name": "Avatar / Avatar Group",
      "source": "C · Custom Shared UI / composition",
      "status": "Proposed"
    },
    {
      "id": "CMP-025",
      "name": "Card / Glass Card",
      "source": "C · Custom Shared UI / composition",
      "status": "Proposed"
    },
    {
      "id": "CMP-026",
      "name": "Metric Card / KPI Card / Stat",
      "source": "C · Custom Shared UI / composition",
      "status": "Proposed"
    },
    {
      "id": "CMP-027",
      "name": "Description List / Data List",
      "source": "N · Native HTML",
      "status": "Proposed"
    },
    {
      "id": "CMP-028",
      "name": "Progress Bar / Progress Ring",
      "source": "N · Native HTML",
      "status": "Proposed"
    },
    {
      "id": "CMP-029",
      "name": "Meter / Gauge",
      "source": "C · Custom Shared UI / composition",
      "status": "Proposed"
    },
    {
      "id": "CMP-030",
      "name": "Timeline / Activity Feed",
      "source": "C · Custom Shared UI / composition",
      "status": "Proposed"
    },
    {
      "id": "CMP-031",
      "name": "Accordion / Collapsible",
      "source": "R · Radix-based",
      "status": "Proposed"
    },
    {
      "id": "CMP-032",
      "name": "Separator",
      "source": "N · Native HTML",
      "status": "Proposed"
    },
    {
      "id": "CMP-033",
      "name": "Tooltip",
      "source": "R · Radix-based",
      "status": "Proposed"
    },
    {
      "id": "CMP-034",
      "name": "Sidebar / Sidebar Item / Sidebar Group",
      "source": "C · Custom Shared UI / composition",
      "status": "Proposed"
    },
    {
      "id": "CMP-035",
      "name": "Header",
      "source": "C · Custom Shared UI / composition",
      "status": "Proposed"
    },
    {
      "id": "CMP-036",
      "name": "Breadcrumb",
      "source": "C · Custom Shared UI / composition",
      "status": "Proposed"
    },
    {
      "id": "CMP-037",
      "name": "Tabs",
      "source": "R · Radix-based",
      "status": "Proposed"
    },
    {
      "id": "CMP-038",
      "name": "Navigation Menu",
      "source": "R · Radix-based",
      "status": "Proposed"
    },
    {
      "id": "CMP-039",
      "name": "Pagination",
      "source": "C · Custom Shared UI / composition",
      "status": "Proposed"
    },
    {
      "id": "CMP-040",
      "name": "Stepper",
      "source": "C · Custom Shared UI / composition",
      "status": "Proposed"
    },
    {
      "id": "CMP-041",
      "name": "Command Palette / Global Search",
      "source": "F · Feature-specific",
      "status": "Proposed"
    },
    {
      "id": "CMP-042",
      "name": "Mobile Navigation",
      "source": "C · Custom Shared UI / composition",
      "status": "Proposed"
    },
    {
      "id": "CMP-043",
      "name": "Language / Theme Switcher",
      "source": "C · Custom Shared UI / composition",
      "status": "Proposed"
    },
    {
      "id": "CMP-044",
      "name": "User Menu",
      "source": "C · Custom Shared UI / composition",
      "status": "Proposed"
    },
    {
      "id": "CMP-045",
      "name": "Dialog",
      "source": "R · Radix-based",
      "status": "Proposed"
    },
    {
      "id": "CMP-046",
      "name": "Alert / Confirmation Dialog",
      "source": "R · Radix-based",
      "status": "Proposed"
    },
    {
      "id": "CMP-047",
      "name": "Drawer / Sheet",
      "source": "R · Radix-based",
      "status": "Proposed"
    },
    {
      "id": "CMP-048",
      "name": "Popover",
      "source": "R · Radix-based",
      "status": "Proposed"
    },
    {
      "id": "CMP-049",
      "name": "Dropdown / Context Menu",
      "source": "R · Radix-based",
      "status": "Proposed"
    },
    {
      "id": "CMP-050",
      "name": "Overlay",
      "source": "C · Custom Shared UI / composition",
      "status": "Proposed"
    },
    {
      "id": "CMP-051",
      "name": "Fullscreen Overlay",
      "source": "X · Rejected / deferred",
      "status": "Excluded"
    },
    {
      "id": "CMP-052",
      "name": "Toast",
      "source": "H · Headless integration (conditional)",
      "status": "Proposed"
    },
    {
      "id": "CMP-053",
      "name": "Alert / Banner / Inline Feedback",
      "source": "C · Custom Shared UI / composition",
      "status": "Proposed"
    },
    {
      "id": "CMP-054",
      "name": "Spinner / Loading Indicator / Skeleton",
      "source": "C · Custom Shared UI / composition",
      "status": "Proposed"
    },
    {
      "id": "CMP-055",
      "name": "Empty / Error / Permission Denied / Not Found State",
      "source": "C · Custom Shared UI / composition",
      "status": "Proposed"
    },
    {
      "id": "CMP-056",
      "name": "Offline / Retry State",
      "source": "C · Custom Shared UI / composition",
      "status": "Proposed"
    },
    {
      "id": "CMP-057",
      "name": "Progress / Partial Success / Action Required Feedback",
      "source": "C · Custom Shared UI / composition",
      "status": "Proposed"
    },
    {
      "id": "CMP-058",
      "name": "DataTable",
      "source": "H · Headless integration (conditional)",
      "status": "Proposed"
    },
    {
      "id": "CMP-059",
      "name": "Table Toolbar / Table Search",
      "source": "C · Custom Shared UI / composition",
      "status": "Proposed"
    },
    {
      "id": "CMP-060",
      "name": "Filter Bar / Filter Builder / Filter Chip",
      "source": "C · Custom Shared UI / composition",
      "status": "Proposed"
    },
    {
      "id": "CMP-061",
      "name": "Column Visibility / Column Header",
      "source": "C · Custom Shared UI / composition",
      "status": "Proposed"
    },
    {
      "id": "CMP-062",
      "name": "Row Selection / Bulk Action Bar",
      "source": "C · Custom Shared UI / composition",
      "status": "Proposed"
    },
    {
      "id": "CMP-063",
      "name": "Row Action Menu / Expandable Row",
      "source": "C · Custom Shared UI / composition",
      "status": "Proposed"
    },
    {
      "id": "CMP-064",
      "name": "Editable Cell",
      "source": "C · Custom Shared UI / composition",
      "status": "Proposed"
    },
    {
      "id": "CMP-065",
      "name": "Table Pagination",
      "source": "C · Custom Shared UI / composition",
      "status": "Proposed"
    },
    {
      "id": "CMP-066",
      "name": "Virtualized Collection",
      "source": "H · Headless integration (conditional)",
      "status": "Proposed"
    },
    {
      "id": "CMP-067",
      "name": "Responsive Data List",
      "source": "C · Custom Shared UI / composition",
      "status": "Proposed"
    },
    {
      "id": "CMP-068",
      "name": "Chart Container / Chart Card",
      "source": "H · Headless integration (conditional)",
      "status": "Proposed"
    },
    {
      "id": "CMP-069",
      "name": "Chart Legend / Tooltip / Controls",
      "source": "C · Custom Shared UI / composition",
      "status": "Proposed"
    },
    {
      "id": "CMP-070",
      "name": "Sparkline",
      "source": "C · Custom Shared UI / composition",
      "status": "Proposed"
    },
    {
      "id": "CMP-071",
      "name": "Line / Area / Bar / Stacked Chart",
      "source": "H · Headless integration (conditional)",
      "status": "Proposed"
    },
    {
      "id": "CMP-072",
      "name": "Donut / Funnel Chart",
      "source": "H · Headless integration (conditional)",
      "status": "Proposed"
    },
    {
      "id": "CMP-073",
      "name": "Heatmap / Radar / Scatter / Treemap / Sankey",
      "source": "X · Rejected / deferred",
      "status": "Deferred"
    },
    {
      "id": "CMP-074",
      "name": "Geographic Visualization / Sales Flow Map",
      "source": "F · Feature-specific",
      "status": "Proposed"
    },
    {
      "id": "CMP-075",
      "name": "Dashboard Widget / Widget Grid / Widget Configuration",
      "source": "F · Feature-specific",
      "status": "Proposed"
    },
    {
      "id": "CMP-076",
      "name": "Animated Metric / Goal Progress",
      "source": "C · Custom Shared UI / composition",
      "status": "Proposed"
    },
    {
      "id": "CMP-077",
      "name": "Kanban Board / Column / Card",
      "source": "F · Feature-specific",
      "status": "Proposed"
    },
    {
      "id": "CMP-078",
      "name": "Drag Handle",
      "source": "H · Headless integration (conditional)",
      "status": "Proposed"
    },
    {
      "id": "CMP-079",
      "name": "Calendar Container / Calendar Event",
      "source": "F · Feature-specific",
      "status": "Proposed"
    },
    {
      "id": "CMP-080",
      "name": "Task Item / Task List / Checklist",
      "source": "F · Feature-specific",
      "status": "Proposed"
    },
    {
      "id": "CMP-081",
      "name": "Assignee Picker",
      "source": "C · Custom Shared UI / composition",
      "status": "Proposed"
    },
    {
      "id": "CMP-082",
      "name": "Priority / Deadline Indicator",
      "source": "C · Custom Shared UI / composition",
      "status": "Proposed"
    },
    {
      "id": "CMP-083",
      "name": "Recurrence Editor",
      "source": "F · Feature-specific",
      "status": "Proposed"
    },
    {
      "id": "CMP-084",
      "name": "Line Item Editor / Product Picker / Quantity Control",
      "source": "F · Feature-specific",
      "status": "Proposed"
    },
    {
      "id": "CMP-085",
      "name": "Money Display",
      "source": "C · Custom Shared UI / composition",
      "status": "Proposed"
    },
    {
      "id": "CMP-086",
      "name": "Discount Control / Tax Summary",
      "source": "F · Feature-specific",
      "status": "Proposed"
    },
    {
      "id": "CMP-087",
      "name": "Document Summary",
      "source": "F · Feature-specific",
      "status": "Proposed"
    },
    {
      "id": "CMP-088",
      "name": "Attachment List / Upload Queue",
      "source": "C · Custom Shared UI / composition",
      "status": "Proposed"
    },
    {
      "id": "CMP-089",
      "name": "File Preview",
      "source": "C · Custom Shared UI / composition",
      "status": "Proposed"
    },
    {
      "id": "CMP-090",
      "name": "Import Preview / Import Progress",
      "source": "F · Feature-specific",
      "status": "Proposed"
    },
    {
      "id": "CMP-091",
      "name": "Export Control",
      "source": "C · Custom Shared UI / composition",
      "status": "Proposed"
    },
    {
      "id": "CMP-092",
      "name": "Contact Summary / Company Summary",
      "source": "F · Feature-specific",
      "status": "Proposed"
    },
    {
      "id": "CMP-093",
      "name": "Lead Summary / Deal Summary",
      "source": "F · Feature-specific",
      "status": "Proposed"
    },
    {
      "id": "CMP-094",
      "name": "Owner and Assignee Display",
      "source": "F · Feature-specific",
      "status": "Proposed"
    },
    {
      "id": "CMP-095",
      "name": "Pipeline Stage Indicator / Lead Score Display",
      "source": "F · Feature-specific",
      "status": "Proposed"
    },
    {
      "id": "CMP-096",
      "name": "Customer Activity Timeline",
      "source": "F · Feature-specific",
      "status": "Proposed"
    },
    {
      "id": "CMP-097",
      "name": "Quote Status / Order Status",
      "source": "F · Feature-specific",
      "status": "Proposed"
    },
    {
      "id": "CMP-098",
      "name": "Team Summary / Permission Summary",
      "source": "F · Feature-specific",
      "status": "Proposed"
    },
    {
      "id": "CMP-099",
      "name": "Audit Event Display",
      "source": "F · Feature-specific",
      "status": "Proposed"
    }
  ],
  "patterns": [
    {
      "id": "PAT-001",
      "name": "Feedback routing",
      "Trigger": "Operation outcome. **Interaction** Classify intent, severity and persistence. Route field errors to fields, confirmed transient outcomes to toast and durable actions to an alert or notification. **Confirmed outcome** Announce once after confirmation. **Failure and recovery** Keep recovery visible and deduplicate by operation. **Verification** Verify passive reads stay silent and invalid fields retain focus.",
      "Interaction": "Classify intent, severity and persistence. Route field errors to fields, confirmed transient outcomes to toast and durable actions to an alert or notification. **Confirmed outcome** Announce once after confirmation. **Failure and recovery** Keep recovery visible and deduplicate by operation. **Verification** Verify passive reads stay silent and invalid fields retain focus.",
      "Verification": "Verify passive reads stay silent and invalid fields retain focus."
    },
    {
      "id": "PAT-002",
      "name": "Persistent recovery notices",
      "Trigger": "Blocking or uncertain outcome. **Interaction** Show a safe persistent message with the available next action. Link authorized job status where relevant. **Confirmed outcome** Clear when resolved or acknowledged under policy. **Failure and recovery** Retain context without sensitive details. **Verification** Verify actionable partial and uncertain results remain discoverable.",
      "Interaction": "Show a safe persistent message with the available next action. Link authorized job status where relevant. **Confirmed outcome** Clear when resolved or acknowledged under policy. **Failure and recovery** Retain context without sensitive details. **Verification** Verify actionable partial and uncertain results remain discoverable.",
      "Verification": "Verify actionable partial and uncertain results remain discoverable."
    },
    {
      "id": "PAT-003",
      "name": "Create and edit forms",
      "Trigger": "Open a create or edit task. **Interaction** Initialize approved defaults or current values. Label fields and validate on interaction or submit. Submit once after valid input. **Confirmed outcome** Use confirmed values and mark clean. **Failure and recovery** Retain input, focus summary or first invalid field. **Verification** Verify invalid input, dirty exit and duplicate submit.",
      "Interaction": "Initialize approved defaults or current values. Label fields and validate on interaction or submit. Submit once after valid input. **Confirmed outcome** Use confirmed values and mark clean. **Failure and recovery** Retain input, focus summary or first invalid field. **Verification** Verify invalid input, dirty exit and duplicate submit.",
      "Verification": "Verify invalid input, dirty exit and duplicate submit."
    },
    {
      "id": "PAT-004",
      "name": "Dependent and complex forms",
      "Trigger": "Edit dependent or multi-section data. **Interaction** Show relevant fields from current choices. Explain dependencies and revalidate affected values. Group sections and use steps only for a justified sequence. **Confirmed outcome** Confirm the authoritative result and preserve valid context. **Failure and recovery** Retain values on failure and identify affected sections. **Verification** Verify monetary totals, conditional fields and backward navigation.",
      "Interaction": "Show relevant fields from current choices. Explain dependencies and revalidate affected values. Group sections and use steps only for a justified sequence. **Confirmed outcome** Confirm the authoritative result and preserve valid context. **Failure and recovery** Retain values on failure and identify affected sections. **Verification** Verify monetary totals, conditional fields and backward navigation.",
      "Verification": "Verify monetary totals, conditional fields and backward navigation."
    },
    {
      "id": "PAT-005",
      "name": "Destructive lifecycle actions",
      "Trigger": "Archive, delete or cancel where permitted. **Interaction** Check current state, dependencies and action grant. Explain impact and collect required reason. Request explicit confirmation for high impact. **Confirmed outcome** Refresh authorized data after confirmed outcome. **Failure and recovery** Keep record unchanged in presentation until confirmed and reconcile uncertainty. **Verification** Verify restricted deletion, cancellation and repeated confirmation.",
      "Interaction": "Check current state, dependencies and action grant. Explain impact and collect required reason. Request explicit confirmation for high impact. **Confirmed outcome** Refresh authorized data after confirmed outcome. **Failure and recovery** Keep record unchanged in presentation until confirmed and reconcile uncertainty. **Verification** Verify restricted deletion, cancellation and repeated confirmation.",
      "Verification": "Verify restricted deletion, cancellation and repeated confirmation."
    },
    {
      "id": "PAT-006",
      "name": "Entity viewing and actions",
      "Trigger": "View, assign, activate or transition an eligible record. **Interaction** Show permitted actions with context. Validate target eligibility and dependencies. Confirm consequential changes before submission. **Confirmed outcome** Refresh the affected record and related projections. **Failure and recovery** Preserve prior state and explain safe refusal. **Verification** Verify independent target grants and audit attribution.",
      "Interaction": "Show permitted actions with context. Validate target eligibility and dependencies. Confirm consequential changes before submission. **Confirmed outcome** Refresh the affected record and related projections. **Failure and recovery** Preserve prior state and explain safe refusal. **Verification** Verify independent target grants and audit attribution.",
      "Verification": "Verify independent target grants and audit attribution."
    },
    {
      "id": "PAT-007",
      "name": "Data state presentation",
      "Trigger": "Read data or enter a route. **Interaction** Show a local skeleton on first load. Distinguish empty collection, no matches, denied, unavailable and partial data. **Confirmed outcome** Replace placeholder with authorized data. **Failure and recovery** Offer safe recovery without disclosing record existence. **Verification** Verify empty, no results, denied and unknown values.",
      "Interaction": "Show a local skeleton on first load. Distinguish empty collection, no matches, denied, unavailable and partial data. **Confirmed outcome** Replace placeholder with authorized data. **Failure and recovery** Offer safe recovery without disclosing record existence. **Verification** Verify empty, no results, denied and unknown values.",
      "Verification": "Verify empty, no results, denied and unknown values."
    },
    {
      "id": "PAT-008",
      "name": "Background refresh",
      "Trigger": "Refresh existing data. **Interaction** Keep last confirmed data when still authorized. Mark refresh or staleness and cancel superseded reads. **Confirmed outcome** Replace only with the latest authorized result. **Failure and recovery** Label stale data and offer retry. Remove data when access is revoked. **Verification** Verify out-of-order results and revoked access.",
      "Interaction": "Keep last confirmed data when still authorized. Mark refresh or staleness and cancel superseded reads. **Confirmed outcome** Replace only with the latest authorized result. **Failure and recovery** Label stale data and offer retry. Remove data when access is revoked. **Verification** Verify out-of-order results and revoked access.",
      "Verification": "Verify out-of-order results and revoked access."
    },
    {
      "id": "PAT-009",
      "name": "Collection table",
      "Trigger": "Browse an authorized collection. **Interaction** Load scoped rows with stable sort and bounded pagination. Apply column and row controls through feature query contracts. **Confirmed outcome** Show current count and page context. **Failure and recovery** Retain valid prior rows during safe refresh and distinguish failure. **Verification** Verify sorting, keyboard headers and narrow viewport.",
      "Interaction": "Load scoped rows with stable sort and bounded pagination. Apply column and row controls through feature query contracts. **Confirmed outcome** Show current count and page context. **Failure and recovery** Retain valid prior rows during safe refresh and distinguish failure. **Verification** Verify sorting, keyboard headers and narrow viewport.",
      "Verification": "Verify sorting, keyboard headers and narrow viewport."
    },
    {
      "id": "PAT-010",
      "name": "Selection and bulk actions",
      "Trigger": "Select rows or request a bulk action. **Interaction** Identify page selection explicitly. Offer all matching only when supported. Review affected scope and action eligibility. **Confirmed outcome** Show confirmed per-item outcomes and clear completed selection. **Failure and recovery** Retain eligible failed items for review and recheck permissions. **Verification** Verify filter changes, partial success and scope changes.",
      "Interaction": "Identify page selection explicitly. Offer all matching only when supported. Review affected scope and action eligibility. **Confirmed outcome** Show confirmed per-item outcomes and clear completed selection. **Failure and recovery** Retain eligible failed items for review and recheck permissions. **Verification** Verify filter changes, partial success and scope changes.",
      "Verification": "Verify filter changes, partial success and scope changes."
    },
    {
      "id": "PAT-011",
      "name": "Search interaction",
      "Trigger": "Search globally or within a collection. **Interaction** Identify search scope. Debounce only where useful, cancel old requests and reject stale responses. Offer clear and keyboard access. **Confirmed outcome** Show scoped results or no matches. **Failure and recovery** Retain query and show a local recovery action. **Verification** Verify rapid typing, empty query and permission filtering.",
      "Interaction": "Identify search scope. Debounce only where useful, cancel old requests and reject stale responses. Offer clear and keyboard access. **Confirmed outcome** Show scoped results or no matches. **Failure and recovery** Retain query and show a local recovery action. **Verification** Verify rapid typing, empty query and permission filtering.",
      "Verification": "Verify rapid typing, empty query and permission filtering."
    },
    {
      "id": "PAT-012",
      "name": "Filter and URL state",
      "Trigger": "Change a filter or sort. **Interaction** Apply allowlisted canonical values and explicit supported combinations. Reset page and selection scope. Serialize safe state and support history. **Confirmed outcome** Restore validated state on refresh and back navigation. **Failure and recovery** Remove invalid parameters safely with a visible reset option. **Verification** Verify URL round trips and no sensitive parameters.",
      "Interaction": "Apply allowlisted canonical values and explicit supported combinations. Reset page and selection scope. Serialize safe state and support history. **Confirmed outcome** Restore validated state on refresh and back navigation. **Failure and recovery** Remove invalid parameters safely with a visible reset option. **Verification** Verify URL round trips and no sensitive parameters.",
      "Verification": "Verify URL round trips and no sensitive parameters."
    },
    {
      "id": "PAT-013",
      "name": "Overlay selection",
      "Trigger": "Open a bounded task or contextual surface. **Interaction** Choose page, dialog, drawer or popover by complexity and interruption. Set initial focus, close rules and restoration. **Confirmed outcome** Return focus to the trigger or a logical successor. **Failure and recovery** Preserve dirty input and show pending status before closing. **Verification** Verify Escape, focus containment and mobile viewport.",
      "Interaction": "Choose page, dialog, drawer or popover by complexity and interruption. Set initial focus, close rules and restoration. **Confirmed outcome** Return focus to the trigger or a logical successor. **Failure and recovery** Preserve dirty input and show pending status before closing. **Verification** Verify Escape, focus containment and mobile viewport.",
      "Verification": "Verify Escape, focus containment and mobile viewport."
    },
    {
      "id": "PAT-014",
      "name": "Contextual actions",
      "Trigger": "Open a menu or contextual help. **Interaction** Expose named actions in a keyboard-operable menu. Provide visible alternatives to context menus and essential tooltip content. **Confirmed outcome** Return focus after selection or dismissal. **Failure and recovery** Keep unavailable reasons accessible where safe. **Verification** Verify arrows, Escape and touch alternatives.",
      "Interaction": "Expose named actions in a keyboard-operable menu. Provide visible alternatives to context menus and essential tooltip content. **Confirmed outcome** Return focus after selection or dismissal. **Failure and recovery** Keep unavailable reasons accessible where safe. **Verification** Verify arrows, Escape and touch alternatives.",
      "Verification": "Verify arrows, Escape and touch alternatives."
    },
    {
      "id": "PAT-015",
      "name": "Application navigation",
      "Trigger": "Navigate to a permitted route. **Interaction** Show current route and permitted groups. Preserve history and handle dirty exits. Move focus to the new content heading when appropriate. **Confirmed outcome** Show the confirmed route and current navigation state. **Failure and recovery** Retain the previous context on cancelled navigation. **Verification** Verify back, deep links and mobile navigation.",
      "Interaction": "Show current route and permitted groups. Preserve history and handle dirty exits. Move focus to the new content heading when appropriate. **Confirmed outcome** Show the confirmed route and current navigation state. **Failure and recovery** Retain the previous context on cancelled navigation. **Verification** Verify back, deep links and mobile navigation.",
      "Verification": "Verify back, deep links and mobile navigation."
    },
    {
      "id": "PAT-016",
      "name": "Local navigation",
      "Trigger": "Switch local content or follow a breadcrumb. **Interaction** Use tabs for related local panels and links for routes. Identify current location and preserve valid history. **Confirmed outcome** Show selected content with correct focus. **Failure and recovery** Keep prior panel when a transition is blocked. **Verification** Verify tab activation and meaningful breadcrumb labels.",
      "Interaction": "Use tabs for related local panels and links for routes. Identify current location and preserve valid history. **Confirmed outcome** Show selected content with correct focus. **Failure and recovery** Keep prior panel when a transition is blocked. **Verification** Verify tab activation and meaningful breadcrumb labels.",
      "Verification": "Verify tab activation and meaningful breadcrumb labels."
    },
    {
      "id": "PAT-017",
      "name": "Action availability",
      "Trigger": "Present a resource action. **Interaction** Use current capabilities and state. Enable allowed actions, disable explainable temporary restrictions and hide sensitive unavailable actions. Server rechecks every request. **Confirmed outcome** Reflect current authorized state. **Failure and recovery** Remove restricted data and actions when grants change. **Verification** Verify no hidden counts or client-only authorization.",
      "Interaction": "Use current capabilities and state. Enable allowed actions, disable explainable temporary restrictions and hide sensitive unavailable actions. Server rechecks every request. **Confirmed outcome** Reflect current authorized state. **Failure and recovery** Remove restricted data and actions when grants change. **Verification** Verify no hidden counts or client-only authorization.",
      "Verification": "Verify no hidden counts or client-only authorization."
    },
    {
      "id": "PAT-018",
      "name": "Session boundary",
      "Trigger": "Session expires or access is revoked. **Interaction** Stop protected requests, isolate or clear session-scoped caches and show safe sign-in guidance. Preserve only policy-safe draft context. **Confirmed outcome** Resume only after fresh authorization. **Failure and recovery** Do not disclose account existence or replay mutations automatically. **Verification** Verify expiry during a form and another user signing in.",
      "Interaction": "Stop protected requests, isolate or clear session-scoped caches and show safe sign-in guidance. Preserve only policy-safe draft context. **Confirmed outcome** Resume only after fresh authorization. **Failure and recovery** Do not disclose account existence or replay mutations automatically. **Verification** Verify expiry during a form and another user signing in.",
      "Verification": "Verify expiry during a form and another user signing in."
    },
    {
      "id": "PAT-019",
      "name": "Asynchronous mutation",
      "Trigger": "Submit a user operation. **Interaction** Guard duplicate submission, show local pending state and retain inputs. Track operation identity when available. Await authoritative outcome. **Confirmed outcome** Refresh affected authorized data and route feedback once. **Failure and recovery** Classify validation, denial, conflict and unknown outcome separately. **Verification** Verify timeout after server commit and safe reconciliation.",
      "Interaction": "Guard duplicate submission, show local pending state and retain inputs. Track operation identity when available. Await authoritative outcome. **Confirmed outcome** Refresh affected authorized data and route feedback once. **Failure and recovery** Classify validation, denial, conflict and unknown outcome separately. **Verification** Verify timeout after server commit and safe reconciliation.",
      "Verification": "Verify timeout after server commit and safe reconciliation."
    },
    {
      "id": "PAT-020",
      "name": "Conflict and recovery",
      "Trigger": "Receive a conflict or uncertain result. **Interaction** Keep local input and last confirmed state. Fetch authorized current status before retry. Offer compare, reload or reapply when supported. **Confirmed outcome** Confirm only the resolved server state. **Failure and recovery** Keep uncertainty visible when reconciliation is unavailable. **Verification** Verify concurrent edits and expired permissions.",
      "Interaction": "Keep local input and last confirmed state. Fetch authorized current status before retry. Offer compare, reload or reapply when supported. **Confirmed outcome** Confirm only the resolved server state. **Failure and recovery** Keep uncertainty visible when reconciliation is unavailable. **Verification** Verify concurrent edits and expired permissions.",
      "Verification": "Verify concurrent edits and expired permissions."
    },
    {
      "id": "PAT-021",
      "name": "Board transitions",
      "Trigger": "Move a deal or task. **Interaction** Start from a named handle or keyboard action. Show valid destinations and validate current grant and stage rules. Submit the intended transition. **Confirmed outcome** Move to confirmed destination and refresh projections. **Failure and recovery** Return to confirmed location on rejection or reconcile uncertainty. **Verification** Verify invalid drop, keyboard move and probability rules.",
      "Interaction": "Start from a named handle or keyboard action. Show valid destinations and validate current grant and stage rules. Submit the intended transition. **Confirmed outcome** Move to confirmed destination and refresh projections. **Failure and recovery** Return to confirmed location on rejection or reconcile uncertainty. **Verification** Verify invalid drop, keyboard move and probability rules.",
      "Verification": "Verify invalid drop, keyboard move and probability rules."
    },
    {
      "id": "PAT-022",
      "name": "Schedule and layout changes",
      "Trigger": "Change schedule or widget layout. **Interaction** Edit a bounded time or layout proposal using pointer or keyboard. Check timezone, grid constraints and permissions. Save a versioned change. **Confirmed outcome** Persist confirmed layout or event state. **Failure and recovery** Restore confirmed state and explain conflicts. **Verification** Verify DST, Jalali dates and keyboard resizing.",
      "Interaction": "Edit a bounded time or layout proposal using pointer or keyboard. Check timezone, grid constraints and permissions. Save a versioned change. **Confirmed outcome** Persist confirmed layout or event state. **Failure and recovery** Restore confirmed state and explain conflicts. **Verification** Verify DST, Jalali dates and keyboard resizing.",
      "Verification": "Verify DST, Jalali dates and keyboard resizing."
    },
    {
      "id": "PAT-023",
      "name": "File transfer",
      "Trigger": "Select or upload an attachment. **Interaction** Validate visible type and size guidance. Send through authorized transfer. Show real byte progress only when available, then processing status. **Confirmed outcome** Show validated attachment after confirmation. **Failure and recovery** Preserve safe retry or cancellation status and reject unsafe preview. **Verification** Verify invalid type, scanning failure and cancellation.",
      "Interaction": "Validate visible type and size guidance. Send through authorized transfer. Show real byte progress only when available, then processing status. **Confirmed outcome** Show validated attachment after confirmation. **Failure and recovery** Preserve safe retry or cancellation status and reject unsafe preview. **Verification** Verify invalid type, scanning failure and cancellation.",
      "Verification": "Verify invalid type, scanning failure and cancellation."
    },
    {
      "id": "PAT-024",
      "name": "Import and export",
      "Trigger": "Prepare an approved import or export. **Interaction** For Contacts import, map allowed columns, validate and preview duplicates. Confirm authorized scope and supported overwrite policy. Export only allowlisted fields. **Confirmed outcome** Show per-row results or authorized download when ready. **Failure and recovery** Retain mapping and report partial results with safe recovery. **Verification** Verify duplicate handling, formula safety and scoped export.",
      "Interaction": "For Contacts import, map allowed columns, validate and preview duplicates. Confirm authorized scope and supported overwrite policy. Export only allowlisted fields. **Confirmed outcome** Show per-row results or authorized download when ready. **Failure and recovery** Retain mapping and report partial results with safe recovery. **Verification** Verify duplicate handling, formula safety and scoped export.",
      "Verification": "Verify duplicate handling, formula safety and scoped export."
    },
    {
      "id": "PAT-025",
      "name": "Interaction motion",
      "Trigger": "Hover, press, disclose or dismiss. **Interaction** Use existing interaction and overlay roles. CSS handles simple transitions. Focus and actions remain immediate. **Confirmed outcome** Finish in the real interaction state. **Failure and recovery** Reverse from current state or render immediately for reduced motion. **Verification** Verify interruption, focus and reduced motion.",
      "Interaction": "Use existing interaction and overlay roles. CSS handles simple transitions. Focus and actions remain immediate. **Confirmed outcome** Finish in the real interaction state. **Failure and recovery** Reverse from current state or render immediately for reduced motion. **Verification** Verify interruption, focus and reduced motion.",
      "Verification": "Verify interruption, focus and reduced motion."
    },
    {
      "id": "PAT-026",
      "name": "Data motion and visualization",
      "Trigger": "Present a confirmed metric or chart update. **Interaction** Use ECharts First for analytical charts and native or SVG for simple indicators. Label units, scope and missing values. Provide equivalent data. **Confirmed outcome** Render confirmed values with optional data motion. **Failure and recovery** Show static values and safe error or empty states. **Verification** Verify reconciled totals, resize, RTL labels and reduced motion.",
      "Interaction": "Use ECharts First for analytical charts and native or SVG for simple indicators. Label units, scope and missing values. Provide equivalent data. **Confirmed outcome** Render confirmed values with optional data motion. **Failure and recovery** Show static values and safe error or empty states. **Verification** Verify reconciled totals, resize, RTL labels and reduced motion.",
      "Verification": "Verify reconciled totals, resize, RTL labels and reduced motion."
    },
    {
      "id": "PAT-027",
      "name": "Keyboard and focus",
      "Trigger": "Interact without a pointer. **Interaction** Use semantic controls, visible focus, meaningful names and predictable tab order. Restore focus after dismissal. Provide keyboard move controls. **Confirmed outcome** Announce meaningful state changes once. **Failure and recovery** Keep focus in a useful location after errors or removal. **Verification** Verify keyboard and manual screen reader scenarios.",
      "Interaction": "Use semantic controls, visible focus, meaningful names and predictable tab order. Restore focus after dismissal. Provide keyboard move controls. **Confirmed outcome** Announce meaningful state changes once. **Failure and recovery** Keep focus in a useful location after errors or removal. **Verification** Verify keyboard and manual screen reader scenarios.",
      "Verification": "Verify keyboard and manual screen reader scenarios."
    },
    {
      "id": "PAT-028",
      "name": "Locale and responsive adaptation",
      "Trigger": "Change language, theme or available width. **Interaction** Use logical properties and locale formatting. Preserve safe draft state and canonical values. Adapt tables, overlays and charts to available space. **Confirmed outcome** Render correct direction, theme and localized labels. **Failure and recovery** Retain input and explain unsupported date conversion safely. **Verification** Verify Persian RTL, English LTR, themes and narrow widths.",
      "Interaction": "Use logical properties and locale formatting. Preserve safe draft state and canonical values. Adapt tables, overlays and charts to available space. **Confirmed outcome** Render correct direction, theme and localized labels. **Failure and recovery** Retain input and explain unsupported date conversion safely. **Verification** Verify Persian RTL, English LTR, themes and narrow widths.",
      "Verification": "Verify Persian RTL, English LTR, themes and narrow widths."
    },
    {
      "id": "PAT-029",
      "name": "Pattern lifecycle",
      "Trigger": "Propose or revise interaction behavior. **Interaction** Inspect existing catalog and feature mapping. Record owner, evidence, reuse and validation. Review changes with responsible authorities. **Confirmed outcome** Publish approved specification and synchronize references. **Failure and recovery** Keep proposed, rejected and superseded history distinct. **Verification** Verify identifier uniqueness and traceability.",
      "Interaction": "Inspect existing catalog and feature mapping. Record owner, evidence, reuse and validation. Review changes with responsible authorities. **Confirmed outcome** Publish approved specification and synchronize references. **Failure and recovery** Keep proposed, rejected and superseded history distinct. **Verification** Verify identifier uniqueness and traceability.",
      "Verification": "Verify identifier uniqueness and traceability."
    },
    {
      "id": "PAT-030",
      "name": "Pattern exceptions",
      "Trigger": "Request a scoped deviation. **Interaction** Record pattern, feature, business reason and accessibility, security and locale impact. Set owner, approval and review date. **Confirmed outcome** Apply only the approved scope and retain a migration plan. **Failure and recovery** Use the existing pattern until approval is recorded. **Verification** Verify expiry and no global behavior drift.",
      "Interaction": "Record pattern, feature, business reason and accessibility, security and locale impact. Set owner, approval and review date. **Confirmed outcome** Apply only the approved scope and retain a migration plan. **Failure and recovery** Use the existing pattern until approval is recorded. **Verification** Verify expiry and no global behavior drift.",
      "Verification": "Verify expiry and no global behavior drift."
    }
  ],
  "templates": [
    {
      "id": "TPL-001",
      "name": "Dashboard",
      "Regions": "Header, filters, KPI summary, widget grid, independent widget status. **Components** CMP-075, CMP-026, CMP-068. **Patterns** PAT-022, PAT-026, PAT-012.",
      "Data_and_access": "Authorized metric snapshots and per-user layout. Use current action-specific grants and Data Scope. **Actions** Edit layout, filter, drill down.",
      "Actions": "Edit layout, filter, drill down.",
      "Responsive_behavior": "Stack widgets by priority and preserve independent errors. **Material** Premium Glass cards with solid data surfaces. **Acceptance** Verify scoped access, local state recovery, keyboard focus, both locales and themes. **Status** Proposed, Not Started, Not Verified."
    },
    {
      "id": "TPL-002",
      "name": "Collection",
      "Regions": "Header, search and filters, table or list, pagination. **Components** CMP-058, CMP-059, CMP-060, CMP-065. **Patterns** PAT-009, PAT-010, PAT-011, PAT-012.",
      "Data_and_access": "Scoped rows, totals and capabilities. Use current action-specific grants and Data Scope. **Actions** Create where permitted, select and act.",
      "Actions": "Create where permitted, select and act.",
      "Responsive_behavior": "Labeled list or bounded horizontal table. **Material** Operational. **Acceptance** Verify scoped access, local state recovery, keyboard focus, both locales and themes. **Status** Proposed, Not Started, Not Verified."
    },
    {
      "id": "TPL-003",
      "name": "Record detail",
      "Regions": "Identity header, summary, local tabs, related panels. **Components** CMP-025, CMP-027, CMP-030. **Patterns** PAT-006, PAT-016, PAT-008.",
      "Data_and_access": "Authorized record and independently scoped related data. Use current action-specific grants and Data Scope. **Actions** Edit or permitted lifecycle action.",
      "Actions": "Edit or permitted lifecycle action.",
      "Responsive_behavior": "Stack summary and panels, load tabs independently. **Material** Operational with selective header surface. **Acceptance** Verify scoped access, local state recovery, keyboard focus, both locales and themes. **Status** Proposed, Not Started, Not Verified."
    },
    {
      "id": "TPL-004",
      "name": "Create and edit",
      "Regions": "Form header, sections, errors, action footer. **Components** CMP-020, CMP-021, CMP-022. **Patterns** PAT-003, PAT-004, PAT-019.",
      "Data_and_access": "Defaults or authorized revision and validation. Use current action-specific grants and Data Scope. **Actions** Save, cancel, reset.",
      "Actions": "Save, cancel, reset.",
      "Responsive_behavior": "Single column with reachable actions. **Material** Operational. **Acceptance** Verify scoped access, local state recovery, keyboard focus, both locales and themes. **Status** Proposed, Not Started, Not Verified."
    },
    {
      "id": "TPL-005",
      "name": "Pipeline board",
      "Regions": "Pipeline selector, filters, stage columns, cards, status. **Components** CMP-077, CMP-078, CMP-095. **Patterns** PAT-021, PAT-012, PAT-020.",
      "Data_and_access": "Scoped Deals, valid stages and effective values. Use current action-specific grants and Data Scope. **Actions** Move with confirmation where required.",
      "Actions": "Move with confirmation where required.",
      "Responsive_behavior": "Bounded horizontal board and keyboard move controls. **Material** Operational. **Acceptance** Verify scoped access, local state recovery, keyboard focus, both locales and themes. **Status** Proposed, Not Started, Not Verified."
    },
    {
      "id": "TPL-006",
      "name": "Calendar",
      "Regions": "Date navigation, view selector, filters, grid or agenda. **Components** CMP-079, CMP-083. **Patterns** PAT-022, PAT-028, PAT-019.",
      "Data_and_access": "Scoped events, timezone and recurrence. Use current action-specific grants and Data Scope. **Actions** Change date or view, edit eligible event.",
      "Actions": "Change date or view, edit eligible event.",
      "Responsive_behavior": "Agenda when grid is cramped. **Material** Operational. **Acceptance** Verify scoped access, local state recovery, keyboard focus, both locales and themes. **Status** Proposed, Not Started, Not Verified."
    },
    {
      "id": "TPL-007",
      "name": "Activity timeline",
      "Regions": "Header, time groups, event rows, load more. **Components** CMP-030, CMP-096. **Patterns** PAT-008, PAT-016, PAT-017.",
      "Data_and_access": "Authorized events with attribution and timestamps. Use current action-specific grants and Data Scope. **Actions** Inspect related authorized record.",
      "Actions": "Inspect related authorized record.",
      "Responsive_behavior": "Linear feed with wrapped labels. **Material** Operational. **Acceptance** Verify scoped access, local state recovery, keyboard focus, both locales and themes. **Status** Proposed, Not Started, Not Verified."
    },
    {
      "id": "TPL-008",
      "name": "Commercial document",
      "Regions": "Identity and version, customer, lines, totals, history, actions. **Components** CMP-084, CMP-085, CMP-086, CMP-087. **Patterns** PAT-004, PAT-006, PAT-019, PAT-020.",
      "Data_and_access": "Exact amounts, currency, snapshots and eligible actions. Use current action-specific grants and Data Scope. **Actions** Save draft, issue or convert where permitted.",
      "Actions": "Save draft, issue or convert where permitted.",
      "Responsive_behavior": "Stack totals and allow labeled line overflow. **Material** Operational. **Acceptance** Verify scoped access, local state recovery, keyboard focus, both locales and themes. **Status** Proposed, Not Started, Not Verified."
    },
    {
      "id": "TPL-009",
      "name": "Reports and analytics",
      "Regions": "Report header, filter context, chart cards, equivalent table. **Components** CMP-068, CMP-071, CMP-058. **Patterns** PAT-026, PAT-012, PAT-017.",
      "Data_and_access": "Metric definitions, scoped aggregates, freshness. Use current action-specific grants and Data Scope. **Actions** Filter, drill down, export when authorized.",
      "Actions": "Filter, drill down, export when authorized.",
      "Responsive_behavior": "Stack cards and preserve data alternative. **Material** Operational with selected Premium Glass cards. **Acceptance** Verify scoped access, local state recovery, keyboard focus, both locales and themes. **Status** Proposed, Not Started, Not Verified."
    },
    {
      "id": "TPL-010",
      "name": "Authentication",
      "Regions": "Neutral identity area, form, safe status, locale control. **Components** CMP-020, CMP-008, CMP-053. **Patterns** PAT-018, PAT-003, PAT-001.",
      "Data_and_access": "Eligibility and safe authentication outcome. Use current action-specific grants and Data Scope. **Actions** Sign in, accept invitation or recover.",
      "Actions": "Sign in, accept invitation or recover.",
      "Responsive_behavior": "Bounded centered form with fluid width. **Material** Selective Expressive Glass with solid fallback. **Acceptance** Verify scoped access, local state recovery, keyboard focus, both locales and themes. **Status** Proposed, Not Started, Not Verified."
    },
    {
      "id": "TPL-011",
      "name": "Settings",
      "Regions": "Section navigation, labeled form, save state. **Components** CMP-020, CMP-037, CMP-043. **Patterns** PAT-003, PAT-004, PAT-017.",
      "Data_and_access": "Current preferences, effective permissions and revision. Use current action-specific grants and Data Scope. **Actions** Save, reset or cancel.",
      "Actions": "Save, reset or cancel.",
      "Responsive_behavior": "Stack sections with accessible navigation. **Material** Operational. **Acceptance** Verify scoped access, local state recovery, keyboard focus, both locales and themes. **Status** Proposed, Not Started, Not Verified."
    },
    {
      "id": "TPL-012",
      "name": "Administration",
      "Regions": "Scoped collection or detail, policy panel, confirmation. **Components** CMP-058, CMP-020, CMP-046. **Patterns** PAT-009, PAT-017, PAT-005, PAT-020.",
      "Data_and_access": "Current grants, scope, protected invariants and audit. Use current action-specific grants and Data Scope. **Actions** Review and confirm eligible changes.",
      "Actions": "Review and confirm eligible changes.",
      "Responsive_behavior": "Stack panels and preserve permission labels. **Material** Operational. **Acceptance** Verify scoped access, local state recovery, keyboard focus, both locales and themes. **Status** Proposed, Not Started, Not Verified."
    },
    {
      "id": "TPL-013",
      "name": "System state",
      "Regions": "State heading, safe explanation, recovery action. **Components** CMP-055, CMP-056. **Patterns** PAT-007, PAT-017, PAT-020.",
      "Data_and_access": "Safe state category and authorized recovery. Use current action-specific grants and Data Scope. **Actions** Retry safe reads or sign in.",
      "Actions": "Retry safe reads or sign in.",
      "Responsive_behavior": "Readable single-column state. **Material** Operational. **Acceptance** Verify scoped access, local state recovery, keyboard focus, both locales and themes. **Status** Proposed, Not Started, Not Verified."
    }
  ]
} as const;
