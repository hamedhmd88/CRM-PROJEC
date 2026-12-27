# Proposed role-permission matrix

Role names are approved under OQ-001. OQ-040, OQ-067 and OQ-087 support incremental review. Individual grants remain proposed. Phase 02.11 retained sensitive commercial grants for explicit review. See the [registry](permission-registry.md) for permission definitions and [shared access rules](organization-and-access.md) for evaluation.

## Approved system role names

| Role | Purpose and typical actor | Candidate scope and restrictions |
| --- | --- | --- |
| Super Admin | Recovery and organization security steward | Organization. Protect the last effective recovery authority. Sensitive grants require current authority. |
| Administrator | Day-to-day account and team administration | Organization within explicit delegation. Cannot grant protected authority or exceed delegable permissions. |
| Sales Manager | Manage sales team work and membership | Team. Membership management requires a separate grant and cannot elevate privileges. |
| Sales Representative | Perform assigned sales work | Own or eligible team records per future domain rules. No administrative grants by default. |
| Account Manager | Manage assigned customer relationships | Pending scope review. No default administrative grants. |
| Analyst | Review authorized team performance | Team. Read-only access within granted scope. |
| Viewer | View permitted information | Team. Read-only access within granted scope. |

Assignment requires an authorized administrator, current eligibility and a review of the target's effective grants. Protected roles and recovery authority require additional safeguards. Candidate scopes for future business modules remain with their owners. See OQ-001, OQ-002, OQ-005 and OQ-008.

## Permission assignments

G:Own and G:Assigned require independent ownership or assignment relationships. G:Org means an explicit organization grant. G:Team means an explicit grant limited to eligible teams, including teams within an administrator's delegated boundary. N means not granted. P means pending decision and grants no access. NA means not assignable through roles. Self and public actions retain their own eligibility checks. System actions cannot be granted by a role.

| Permission | Super Admin | Administrator | Sales Manager | Sales Representative | Account Manager | Analyst | Viewer |
| --- | --- | --- | --- | --- | --- | --- | --- |
| PERM-001 `auth.login` | NA | NA | NA | NA | NA | NA | NA |
| PERM-002 `auth.logout` | NA | NA | NA | NA | NA | NA | NA |
| PERM-003 `invitations.accept` | NA | NA | NA | NA | NA | NA | NA |
| PERM-004 `passwords.request_reset` | NA | NA | NA | NA | NA | NA | NA |
| PERM-005 `passwords.reset` | NA | NA | NA | NA | NA | NA | NA |
| PERM-006 `passwords.change` | NA | NA | NA | NA | NA | NA | NA |
| PERM-007 `sessions.view` | NA | NA | NA | NA | NA | NA | NA |
| PERM-008 `sessions.revoke` | NA | NA | NA | NA | NA | NA | NA |
| PERM-009 `auth.remember` | NA | NA | NA | NA | NA | NA | NA |
| PERM-010 `auth.enforce_lockout` | NA | NA | NA | NA | NA | NA | NA |
| PERM-011 `access.evaluate` | NA | NA | NA | NA | NA | NA | NA |
| PERM-012 `users.view` | G:Org | G:Org | G:Team | N | P | N | N |
| PERM-013 `users.view_details` | G:Org | G:Org | G:Team | N | P | N | N |
| PERM-014 `users.create` | G:Org | G:Org | N | N | P | N | N |
| PERM-015 `users.invite` | G:Org | G:Org | N | N | P | N | N |
| PERM-016 `users.update` | G:Org | G:Org | N | N | P | N | N |
| PERM-017 `users.change_status` | G:Org | G:Org | N | N | P | N | N |
| PERM-018 `users.assign_roles` | G:Org | G:Org | N | N | P | N | N |
| PERM-019 `users.assign_teams` | G:Org | G:Org | N | N | P | N | N |
| PERM-020 `users.view_activity` | G:Org | G:Org | N | N | P | N | N |
| PERM-021 `users.revoke_sessions` | G:Org | G:Org | N | N | P | N | N |
| PERM-022 `invitations.manage` | G:Org | G:Org | N | N | P | N | N |
| PERM-023 `roles.view` | G:Org | G:Org | N | N | P | N | N |
| PERM-024 `roles.create` | G:Org | N | N | N | P | N | N |
| PERM-025 `roles.update` | G:Org | N | N | N | P | N | N |
| PERM-026 `permissions.view` | G:Org | G:Org | N | N | P | N | N |
| PERM-027 `roles.configure_scope` | G:Org | N | N | N | P | N | N |
| PERM-028 `roles.assign` | G:Org | G:Org | N | N | P | N | N |
| PERM-029 `permissions.view_effective` | G:Org | G:Org | N | N | P | N | N |
| PERM-030 `roles.protect` | NA | NA | NA | NA | NA | NA | NA |
| PERM-031 `permissions.view_audit` | G:Org | N | N | N | P | N | N |
| PERM-032 `teams.view` | G:Team | G:Team | G:Team | G:Team | P | G:Team | G:Team |
| PERM-033 `teams.view_details` | G:Team | G:Team | G:Team | G:Team | P | G:Team | G:Team |
| PERM-034 `teams.create` | G:Org | G:Org | N | N | P | N | N |
| PERM-035 `teams.update` | G:Team | G:Team | N | N | P | N | N |
| PERM-036 `teams.assign_manager` | G:Team | G:Team | N | N | P | N | N |
| PERM-037 `teams.manage_members` | G:Team | G:Team | G:Team | N | P | N | N |
| PERM-038 `teams.assign` | G:Team | G:Team | G:Team | N | P | N | N |
| PERM-039 `teams.view_performance` | G:Team | G:Team | G:Team | G:Team | P | G:Team | N |
| PERM-040 `teams.configure_scope` | G:Org | N | N | N | P | N | N |
| PERM-041 `teams.archive` | G:Org | G:Org | N | N | P | N | N |
| PERM-042 `teams.restore` | G:Org | G:Org | N | N | P | N | N |
| PERM-043 `roles.delete` | G:Org | N | N | N | P | N | N |
| PERM-044 `roles.clone` | G:Org | N | N | N | P | N | N |
| PERM-045 `teams.transfer` | G:Team | G:Team | G:Team | N | P | N | N |
| PERM-046 `contacts.view` | P | N | G:Team | G:Assigned | G:Assigned | G:Org | G:Team |
| PERM-047 `contacts.create` | P | N | G:Team | G:Team | G:Team | N | N |
| PERM-048 `contacts.update` | P | N | G:Team | G:Own | G:Assigned | N | N |
| PERM-049 `contacts.delete` | P | P | N | N | N | N | N |
| PERM-050 `contacts.archive` | P | N | G:Team | G:Own | N | N | N |
| PERM-051 `contacts.restore` | P | N | G:Team | G:Own | N | N | N |
| PERM-052 `contacts.assign_owner` | P | N | G:Team | N | P | N | N |
| PERM-053 `contacts.assign` | P | N | G:Team | N | P | N | N |
| PERM-054 `contacts.associate_company` | P | N | G:Team | G:Own | G:Assigned | N | N |
| PERM-055 `contacts.manage_tags` | P | N | G:Team | G:Own | G:Assigned | N | N |
| PERM-056 `contacts.manage_segments` | P | N | G:Team | N | P | N | N |
| PERM-057 `contacts.manage_notes` | P | N | G:Team | G:Own | G:Assigned | N | N |
| PERM-058 `contacts.manage_attachments` | P | N | G:Team | G:Own | G:Assigned | N | N |
| PERM-059 `contacts.view_timeline` | P | N | G:Team | G:Assigned | G:Assigned | G:Org | G:Team |
| PERM-060 `contacts.view_deals` | P | N | G:Team | G:Assigned | G:Assigned | G:Org | G:Team |
| PERM-061 `contacts.detect_duplicates` | P | N | G:Team | G:Own | G:Assigned | N | N |
| PERM-062 `contacts.bulk` | P | N | G:Team | N | P | N | N |
| PERM-063 `contacts.import` | P | N | G:Team | N | P | N | N |
| PERM-064 `contacts.export` | P | N | G:Team | N | P | P | N |
| PERM-065 `companies.view` | P | N | G:Team | G:Assigned | G:Assigned | G:Org | G:Team |
| PERM-066 `companies.create` | P | N | G:Team | G:Team | G:Team | N | N |
| PERM-067 `companies.update` | P | N | G:Team | G:Own | G:Assigned | N | N |
| PERM-068 `companies.delete` | P | P | N | N | N | N | N |
| PERM-069 `companies.archive` | P | N | G:Team | G:Own | N | N | N |
| PERM-070 `companies.restore` | P | N | G:Team | G:Own | N | N | N |
| PERM-071 `companies.assign_owner` | P | N | G:Team | N | P | N | N |
| PERM-072 `companies.assign` | P | N | G:Team | N | P | N | N |
| PERM-073 `companies.classify` | P | N | G:Team | G:Own | G:Assigned | N | N |
| PERM-074 `companies.view_contacts` | P | N | G:Team | G:Assigned | G:Assigned | G:Org | G:Team |
| PERM-075 `companies.view_deals` | P | N | G:Team | G:Assigned | G:Assigned | G:Org | G:Team |
| PERM-076 `companies.view_revenue` | P | N | G:Team | N | P | G:Org | N |
| PERM-077 `companies.view_timeline` | P | N | G:Team | G:Assigned | G:Assigned | G:Org | G:Team |
| PERM-078 `companies.bulk` | P | N | G:Team | N | P | N | N |
| PERM-079 `leads.view` | P | N | G:Team | G:Own | G:Assigned | P | N |
| PERM-080 `leads.create` | P | N | G:Team | G:Own | P | N | N |
| PERM-081 `leads.update` | P | N | G:Team | G:Own | P | N | N |
| PERM-082 `leads.assign` | P | N | G:Team | G:Own | P | N | N |
| PERM-083 `leads.qualify` | P | N | G:Team | G:Own | P | N | N |
| PERM-084 `leads.convert` | P | N | G:Team | G:Own | P | N | N |
| PERM-085 `leads.review_duplicates` | P | N | G:Team | G:Own | P | N | N |
| PERM-086 `leads.override_duplicate` | P | N | G:Team | G:Own | P | N | N |
| PERM-087 `leads.view_conversion_history` | P | N | G:Team | G:Own | G:Assigned | P | N |
| PERM-088 `leads.manage_sources` | P | N | G:Team | G:Own | P | N | N |
| PERM-089 `leads.manage_scoring` | P | N | G:Team | G:Own | P | N | N |
| PERM-090 `leads.view_analytics` | P | N | G:Team | G:Own | G:Assigned | P | N |
| PERM-091 `deals.view` | P | N | G:Team | G:Own | G:Assigned | P | N |
| PERM-092 `deals.create` | P | N | G:Team | G:Own | P | N | N |
| PERM-093 `deals.update` | P | N | G:Team | G:Own | P | N | N |
| PERM-094 `deals.archive` | P | N | G:Team | G:Own | P | N | N |
| PERM-095 `deals.restore` | P | N | G:Team | G:Own | P | N | N |
| PERM-096 `deals.assign` | P | N | G:Team | G:Own | P | N | N |
| PERM-097 `deals.manage_products` | P | N | G:Team | G:Own | P | N | N |
| PERM-098 `deals.override_probability` | P | N | G:Team | G:Own | P | N | N |
| PERM-099 `deals.move_stage` | P | N | G:Team | G:Own | P | N | N |
| PERM-100 `deals.transfer_pipeline` | P | N | G:Team | G:Own | P | N | N |
| PERM-101 `deals.close_won` | P | N | G:Team | G:Own | P | N | N |
| PERM-102 `deals.close_lost` | P | N | G:Team | G:Own | P | N | N |
| PERM-103 `deals.reopen` | P | N | G:Team | G:Own | P | N | N |
| PERM-104 `deals.view_history` | P | N | G:Team | G:Own | G:Assigned | P | N |
| PERM-105 `pipelines.view` | P | N | G:Team | G:Own | G:Assigned | P | N |
| PERM-106 `pipelines.create` | P | P | P | N | N | N | N |
| PERM-107 `pipelines.update` | P | P | P | N | N | N | N |
| PERM-108 `pipelines.archive` | P | P | P | N | N | N | N |
| PERM-109 `pipelines.restore` | P | P | P | N | N | N | N |
| PERM-110 `pipelines.manage_stages` | P | P | P | N | N | N | N |
| PERM-111 `pipelines.reorder_stages` | P | P | P | N | N | N | N |
| PERM-112 `pipelines.manage_probability` | P | P | P | N | N | N | N |
| PERM-113 `pipelines.manage_validation` | P | P | P | N | N | N | N |
| PERM-114 `products.view` | P | N | G:Team | G:Own | G:Assigned | P | N |
| PERM-115 `products.create` | P | P | P | N | N | N | N |
| PERM-116 `products.update` | P | P | P | N | N | N | N |
| PERM-117 `products.deactivate` | P | P | P | N | N | N | N |
| PERM-118 `products.reactivate` | P | P | P | N | N | N | N |
| PERM-119 `products.manage_categories` | P | P | P | N | N | N | N |
| PERM-120 `products.manage_pricing` | P | P | P | N | N | N | N |
| PERM-121 `products.view_analytics` | P | N | G:Team | G:Own | G:Assigned | P | N |
| PERM-122 `price_lists.view` | P | N | G:Team | G:Own | G:Assigned | P | N |
| PERM-123 `price_lists.manage` | P | P | P | N | N | N | N |
| PERM-124 `discounts.view` | P | N | G:Team | G:Own | G:Assigned | P | N |
| PERM-125 `discounts.manage` | P | P | P | N | N | N | N |
| PERM-126 `discounts.override` | P | P | P | N | N | N | N |
| PERM-127 `taxes.view` | P | N | G:Team | G:Own | G:Assigned | P | N |
| PERM-128 `taxes.manage` | P | P | P | N | N | N | N |
| PERM-129 `taxes.override` | P | P | P | N | N | N | N |
| PERM-130 `quotes.view` | P | N | G:Team | G:Own | G:Assigned | P | N |
| PERM-131 `quotes.create` | P | P | G:Team | N | N | N | N |
| PERM-132 `quotes.update` | P | P | G:Team | N | N | N | N |
| PERM-133 `quotes.issue` | P | P | P | N | N | N | N |
| PERM-134 `quotes.revise` | P | N | G:Team | G:Own | G:Assigned | P | N |
| PERM-135 `quotes.record_acceptance` | P | P | P | N | N | N | N |
| PERM-136 `quotes.record_rejection` | P | P | P | N | N | N | N |
| PERM-137 `quotes.cancel` | P | P | P | N | N | N | N |
| PERM-138 `quotes.override_price` | P | P | P | N | N | N | N |
| PERM-139 `quotes.override_discount` | P | P | P | N | N | N | N |
| PERM-140 `quotes.generate_pdf` | P | N | G:Team | G:Own | G:Assigned | P | N |
| PERM-141 `quotes.view_versions` | P | N | G:Team | G:Own | G:Assigned | P | N |
| PERM-142 `quotes.convert` | P | P | P | N | N | N | N |
| PERM-143 `orders.view` | P | N | G:Team | G:Own | G:Assigned | P | N |
| PERM-144 `orders.create_from_quote` | P | P | P | N | N | N | N |
| PERM-145 `orders.confirm` | P | P | P | N | N | N | N |
| PERM-146 `orders.complete` | P | P | P | N | N | N | N |
| PERM-147 `orders.cancel` | P | P | P | N | N | N | N |
| PERM-148 `orders.view_history` | P | N | G:Team | G:Own | G:Assigned | P | N |
| PERM-149 `orders.export` | P | P | P | N | N | N | N |
| PERM-150 `tasks.view` | P | N | G:Team | G:Own | G:Assigned | P | N |
| PERM-151 `tasks.create` | P | N | G:Team | G:Own | G:Assigned | P | N |
| PERM-152 `tasks.update` | P | P | P | N | N | N | N |
| PERM-153 `tasks.assign` | P | P | P | N | N | N | N |
| PERM-154 `tasks.manage_recurrence` | P | P | P | N | N | N | N |
| PERM-155 `tasks.manage_reminders` | P | N | G:Team | G:Own | G:Assigned | P | N |
| PERM-156 `activities.view` | P | N | G:Team | G:Own | G:Assigned | P | N |
| PERM-157 `activities.manage` | P | P | P | N | N | N | N |
| PERM-158 `calendar.view` | P | N | G:Team | G:Own | G:Assigned | P | N |
| PERM-159 `calendar.manage` | P | P | P | N | N | N | N |
| PERM-160 `calendar.manage_categories` | P | P | N | N | N | N | N |
| PERM-161 `dashboard.view` | P | N | G:Team | G:Own | G:Assigned | P | N |
| PERM-162 `dashboard.manage_layout` | G:Own | G:Own | G:Own | G:Own | G:Own | G:Own | G:Own |
| PERM-163 `analytics.view` | P | N | G:Team | G:Own | G:Assigned | P | N |
| PERM-164 `analytics.view_financial` | P | P | P | N | N | N | N |
| PERM-165 `reports.view` | P | N | G:Team | G:Own | G:Assigned | P | N |
| PERM-166 `reports.manage` | P | N | G:Team | G:Own | G:Assigned | P | N |
| PERM-167 `reports.export` | P | P | P | N | N | N | N |
| PERM-168 `reports.build` | P | P | P | N | N | N | N |
| PERM-169 `notifications.view` | G:Own | G:Own | G:Own | G:Own | G:Own | G:Own | G:Own |
| PERM-170 `notifications.mark_read` | G:Own | G:Own | G:Own | G:Own | G:Own | G:Own | G:Own |
| PERM-171 `notifications.preferences` | G:Own | G:Own | G:Own | G:Own | G:Own | G:Own | G:Own |
| PERM-172 `audit.view` | P | P | P | N | N | N | N |
| PERM-173 `audit.view_security` | P | P | N | N | N | N | N |
| PERM-174 `audit.export` | P | P | P | N | N | N | N |
| PERM-175 `settings.view` | P | P | N | N | N | N | N |
| PERM-176 `settings.manage` | P | P | N | N | N | N | N |
| PERM-177 `settings.manage_currency` | P | P | N | N | N | N | N |
| PERM-178 `settings.manage_notifications` | P | P | N | N | N | N | N |
| PERM-179 `settings.manage_security` | P | P | N | N | N | N | N |
| PERM-180 `custom_fields.manage` | P | P | N | N | N | N | N |
| PERM-181 `tags.manage` | P | P | N | N | N | N | N |
| PERM-182 `profile.update` | G:Own | G:Own | G:Own | G:Own | G:Own | G:Own | G:Own |
| PERM-183 `profile.update_preferences` | G:Own | G:Own | G:Own | G:Own | G:Own | G:Own | G:Own |
| PERM-184 `search.use` | G:Own | G:Own | G:Own | G:Own | G:Own | G:Own | G:Own |
| PERM-185 `favorites.manage` | G:Own | G:Own | G:Own | G:Own | G:Own | G:Own | G:Own |
| PERM-186 `imports.execute` | P | P | P | N | N | N | N |
| PERM-187 `imports.view_history` | P | P | P | N | N | N | N |
| PERM-188 `exports.execute` | P | P | P | N | N | N | N |

## Assignment boundaries

A matrix grant is an upper bound. Record access still requires the relevant relationship and current authorization. An Administrator may assign only explicitly delegable grants. Sales managers may manage membership only within eligible teams and cannot grant roles. Account Manager grants remain pending review. Role names are approved and individual grants remain proposed. Support Agent was evaluated and rejected for current scope. No explicit deny precedence applies. Multiple roles combine eligible records per permission. See OQ-007 and OQ-008.

## Phase 02.11 permission review

PERM-133, PERM-135–139, PERM-142, PERM-144–147 and PERM-149 have pending Sales Manager grants. Issuance, acceptance, rejection, cancellation, overrides, conversion, order creation and export each require independent review. Pending grants confer no access. Resource scope and delegation must be confirmed before a grant is activated. The permission keys remain distinct. All individual grants retain their proposed status.

The final policy review retains all seven system roles and custom roles. PERM-133, PERM-135–139, PERM-142, PERM-144–147 and PERM-149 remain Pending for Sales Manager. OQ-070–072 do not activate grants.
