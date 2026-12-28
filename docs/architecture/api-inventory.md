# API and internal operation inventory

Generated from the permission registry and requirements matrix by `node scripts/generate-api-inventory.cjs`. These are proposed transport contracts, not approved grants or implemented routes. Each row inherits the [API conventions](api-contracts.md) and [backend profiles](backend-specifications.md). Permission scope and FR/BR references remain owned by the source registry.

## Operations

| ID | Permission or policy | Transport | Profile | Source feature | Scope | Requirements | Rules |
| --- | --- | --- | --- | --- | --- | --- | --- |
| INT-001 | auth.login | Provider / CRM auth boundary | identity | F-01-01 | None. | FR-001; AC-001, AC-002. | BR-002, BR-008, BR-009, BR-010, BR-011, BR-021, BR-022. |
| INT-002 | auth.logout | Provider / CRM auth boundary | identity | F-01-01 | Own session. | FR-001; AC-001, AC-002. | BR-002, BR-008, BR-009, BR-010, BR-011, BR-021, BR-022. |
| INT-003 | invitations.accept | Provider / CRM auth boundary | identity | F-01-02 | None. | FR-002; AC-003, AC-004. | BR-006, BR-007, BR-008, BR-014, BR-020. |
| INT-004 | passwords.request_reset | Provider / CRM auth boundary | identity | F-01-03 | None. | FR-003; AC-005, AC-006. | BR-008, BR-009, BR-011, BR-021. |
| INT-005 | passwords.reset | Provider / CRM auth boundary | identity | F-01-03 | None. | FR-003; AC-005, AC-006. | BR-008, BR-009, BR-011, BR-021. |
| INT-006 | passwords.change | Provider / CRM auth boundary | identity | F-01-04 | Own account. | FR-004; AC-007, AC-008. | BR-010, BR-011, BR-020. |
| INT-007 | sessions.view | Provider / CRM auth boundary | identity | F-01-05 | Own sessions. | FR-005; AC-009, AC-010. | BR-002, BR-010, BR-020. |
| INT-008 | sessions.revoke | Provider / CRM auth boundary | identity | F-01-05 | Own sessions. | FR-005; AC-009, AC-010. | BR-002, BR-010, BR-020. |
| INT-009 | auth.remember | Internal policy | policy | F-01-06 | None. | FR-006; AC-011, AC-012. | BR-010, BR-011. |
| INT-010 | auth.enforce_lockout | Internal policy | policy | F-01-07 | None. | FR-007; AC-013, AC-014. | BR-009, BR-021. |
| INT-011 | access.evaluate | Internal policy | policy | F-01-08 | Record-specific. | FR-008; AC-015, AC-016. | BR-002, BR-010, BR-020. |
| API-012 | users.view | GET /api/v1/users | collection | F-14-01 | Organization. | FR-010; AC-019, AC-020. | BR-002, BR-012, BR-018. |
| API-013 | users.view_details | GET /api/v1/users/{id} | detail | F-14-02 | Organization. | FR-011; AC-021, AC-022. | BR-002, BR-012, BR-018. |
| API-014 | users.create | POST /api/v1/users | create | F-14-03 | Organization. | FR-012; AC-023, AC-024. | BR-001, BR-005, BR-006, BR-012. |
| API-015 | users.invite | POST /api/v1/users/actions/invite | command | F-14-04 | Organization. | FR-013; AC-025, AC-026. | BR-006, BR-007, BR-008, BR-012. |
| API-016 | users.update | PATCH /api/v1/users/{id} | update | F-14-05 | Organization. | FR-014; AC-027, AC-028. | BR-012, BR-024. |
| API-017 | users.change_status | POST /api/v1/users/{id}/actions/change-status | command | F-14-06 | Organization. | FR-015; AC-029, AC-030. | BR-005, BR-010, BR-013, BR-020, BR-024. |
| API-018 | users.assign_roles | POST /api/v1/users/{id}/actions/assign-roles | command | F-14-07 | Organization. | FR-016; AC-031, AC-032. | BR-004, BR-005, BR-019, BR-020. |
| API-019 | users.assign_teams | POST /api/v1/users/{id}/actions/assign-teams | command | F-14-08 | Organization. | FR-017; AC-033, AC-034. | BR-004, BR-014, BR-019, BR-020. |
| API-020 | users.view_activity | GET /api/v1/users/{id}/activity | read | F-14-09 | Organization. | FR-018; AC-035, AC-036. | BR-002, BR-020. |
| API-021 | users.revoke_sessions | POST /api/v1/users/{id}/actions/revoke-sessions | command | F-14-10 | Organization. | FR-019; AC-037, AC-038. | BR-010, BR-012, BR-020. |
| API-022 | invitations.manage | POST /api/v1/invitations/actions/manage | command | F-14-11 | Organization. | FR-020; AC-039, AC-040. | BR-007, BR-008, BR-012. |
| API-023 | roles.view | GET /api/v1/roles | collection | F-15-01 | Organization. | FR-021; AC-041, AC-042. | BR-005, BR-017. |
| API-024 | roles.create | POST /api/v1/roles | create | F-15-03 | Organization. | FR-023; AC-045, AC-046. | BR-004, BR-017, BR-019. |
| API-025 | roles.update | PATCH /api/v1/roles/{id} | update | F-15-04 | Organization. | FR-024; AC-047, AC-048. | BR-004, BR-005, BR-017, BR-019, BR-024. |
| API-026 | permissions.view | GET /api/v1/permissions | collection | F-15-05 | Organization. | FR-025; AC-049, AC-050. | BR-003, BR-019. |
| API-027 | roles.configure_scope | POST /api/v1/roles/actions/configure-scope | command | F-15-07 | Organization. | FR-027; AC-053, AC-054. | BR-003, BR-018, BR-019. |
| API-028 | roles.assign | POST /api/v1/roles/{id}/actions/assign | command | F-15-08 | Organization. | FR-028; AC-055, AC-056. | BR-004, BR-005, BR-019, BR-020, BR-024. |
| API-029 | permissions.view_effective | GET /api/v1/permissions/effective | read | F-15-09 | Organization. | FR-029; AC-057, AC-058. | BR-003, BR-018, BR-019. |
| INT-030 | roles.protect | Internal policy | policy | F-15-10 | Organization. | FR-030; AC-059, AC-060. | BR-005, BR-017. |
| API-031 | permissions.view_audit | GET /api/v1/permissions/audit | read | F-15-11 | Organization. | FR-031; AC-061, AC-062. | BR-020. |
| API-032 | teams.view | GET /api/v1/teams | collection | F-16-01 | Team. | FR-032; AC-063, AC-064. | BR-002, BR-018. |
| API-033 | teams.view_details | GET /api/v1/teams/{id} | detail | F-16-02 | Team. | FR-033; AC-065, AC-066. | BR-002, BR-018. |
| API-034 | teams.create | POST /api/v1/teams | create | F-16-03 | Organization. | FR-034; AC-067, AC-068. | BR-012, BR-024. |
| API-035 | teams.update | PATCH /api/v1/teams/{id} | update | F-16-03 | Team. | FR-034; AC-067, AC-068. | BR-012, BR-024. |
| API-036 | teams.assign_manager | POST /api/v1/teams/{id}/actions/assign-manager | command | F-16-04 | Team. | FR-035; AC-069, AC-070. | BR-015, BR-024. |
| API-037 | teams.manage_members | POST /api/v1/teams/{id}/actions/manage-members | command | F-16-05 | Team. | FR-036; AC-071, AC-072. | BR-014, BR-015, BR-019, BR-020, BR-024. |
| API-038 | teams.assign | POST /api/v1/teams/{id}/actions/assign | command | F-16-06 | Team. | FR-037; AC-073, AC-074. | BR-014, BR-016, BR-013, BR-020. |
| API-039 | teams.view_performance | GET /api/v1/teams/{id}/performance | read | F-16-07 | Team. | FR-038; AC-075, AC-076. | BR-002, BR-003, BR-018. |
| API-040 | teams.configure_scope | POST /api/v1/teams/actions/configure-scope | command | F-16-08 | Organization. | FR-039; AC-077, AC-078. | BR-003, BR-014, BR-016, BR-018, BR-019. |
| API-041 | teams.archive | POST /api/v1/teams/{id}/actions/archive | command | F-16-03 | Organization. | FR-034; AC-067, AC-068. | BR-012, BR-024. |
| API-042 | teams.restore | POST /api/v1/teams/{id}/actions/restore | command | F-16-03 | Organization. | FR-034; AC-067, AC-068. | BR-012, BR-024. |
| API-043 | roles.delete | POST /api/v1/roles/{id}/actions/delete | command | F-15-02 | Organization. | FR-022; AC-043, AC-044. | BR-004, BR-017, BR-019. |
| API-044 | roles.clone | POST /api/v1/roles/actions/clone | command | F-15-02 | Organization. | FR-022; AC-043, AC-044. | BR-004, BR-017, BR-019. |
| API-045 | teams.transfer | POST /api/v1/teams/actions/transfer | command | F-16-06 | Team. | FR-037; AC-073, AC-074. | BR-014, BR-016, BR-013, BR-020. |
| API-046 | contacts.view | GET /api/v1/contacts | collection | F-03-01 | Own, Assigned, Team, Organization. | FR-042, AC-087, AC-088. | BR-026, BR-035, BR-039. |
| API-047 | contacts.create | POST /api/v1/contacts | create | F-03-03 | Team, Organization. | FR-044, AC-091, AC-092. | BR-025, BR-029, BR-030, BR-031, BR-040. |
| API-048 | contacts.update | PATCH /api/v1/contacts/{id} | update | F-03-03 | Own, Assigned, Team, Organization. | FR-044, AC-091, AC-092. | BR-025, BR-029, BR-030, BR-031, BR-040. |
| INT-049 | contacts.delete | Disabled pending OQ-042 | policy | F-03-03 | Organization. | FR-044, AC-091, AC-092. | BR-025, BR-029, BR-030, BR-031, BR-040. |
| API-050 | contacts.archive | POST /api/v1/contacts/{id}/actions/archive | command | F-03-04 | Own, Team, Organization. | FR-045, AC-093, AC-094. | BR-029, BR-030, BR-040. |
| API-051 | contacts.restore | POST /api/v1/contacts/{id}/actions/restore | command | F-03-04 | Own, Team, Organization. | FR-045, AC-093, AC-094. | BR-029, BR-030, BR-040. |
| API-052 | contacts.assign_owner | POST /api/v1/contacts/{id}/actions/assign-owner | command | F-03-07 | Team, Organization. | FR-048, AC-099, AC-100. | BR-028, BR-040. |
| API-053 | contacts.assign | POST /api/v1/contacts/{id}/actions/assign | command | F-03-07 | Team, Organization. | FR-048, AC-099, AC-100. | BR-028, BR-040. |
| API-054 | contacts.associate_company | POST /api/v1/contacts/{id}/actions/associate-company | command | F-03-06 | Own, Assigned, Team, Organization. | FR-047, AC-097, AC-098. | BR-027, BR-028, BR-040. |
| API-055 | contacts.manage_tags | POST /api/v1/contacts/{id}/actions/manage-tags | command | F-03-08 | Own, Assigned, Team, Organization. | FR-049, AC-101, AC-102. | BR-032, BR-026. |
| API-056 | contacts.manage_segments | POST /api/v1/contacts/{id}/actions/manage-segments | command | F-03-08 | Team, Organization. | FR-049, AC-101, AC-102. | BR-032, BR-026. |
| API-057 | contacts.manage_notes | POST /api/v1/contacts/{id}/actions/manage-notes | command | F-03-09 | Own, Assigned, Team, Organization. | FR-050, AC-103, AC-104. | BR-033, BR-040. |
| API-058 | contacts.manage_attachments | POST /api/v1/contacts/{id}/actions/manage-attachments | command | F-03-09 | Own, Assigned, Team, Organization. | FR-050, AC-103, AC-104. | BR-033, BR-040. |
| API-059 | contacts.view_timeline | GET /api/v1/contacts/{id}/timeline | read | F-03-10 | Own, Assigned, Team, Organization. | FR-051, AC-105, AC-106. | BR-039, BR-026. |
| API-060 | contacts.view_deals | GET /api/v1/contacts/{id}/deals | read | F-03-11 | Own, Assigned, Team, Organization. | FR-052, AC-107, AC-108. | BR-036, BR-026. |
| API-061 | contacts.detect_duplicates | POST /api/v1/contacts/{id}/actions/detect-duplicates | command | F-03-12 | Own, Assigned, Team, Organization. | FR-053, AC-109, AC-110. | BR-031, BR-040. |
| API-062 | contacts.bulk | POST /api/v1/contacts/actions/bulk | command | F-03-13 | Team, Organization. | FR-054, AC-111, AC-112. | BR-037, BR-040. |
| API-063 | contacts.import | POST /api/v1/contacts/actions/import | command | F-03-14 | Team, Organization. | FR-055, AC-113, AC-114. | BR-038, BR-031, BR-037, BR-040. |
| API-064 | contacts.export | POST /api/v1/contacts/actions/export | command | F-03-14 | Own, Assigned, Team, Organization. | FR-055, AC-113, AC-114. | BR-038, BR-031, BR-037, BR-040. |
| API-065 | companies.view | GET /api/v1/companies | collection | F-04-01 | Own, Assigned, Team, Organization. | FR-056, AC-115, AC-116. | BR-026, BR-035, BR-034. |
| API-066 | companies.create | POST /api/v1/companies | create | F-04-03 | Team, Organization. | FR-058, AC-119, AC-120. | BR-025, BR-029, BR-030, BR-031, BR-040. |
| API-067 | companies.update | PATCH /api/v1/companies/{id} | update | F-04-03 | Own, Assigned, Team, Organization. | FR-058, AC-119, AC-120. | BR-025, BR-029, BR-030, BR-031, BR-040. |
| INT-068 | companies.delete | Disabled pending OQ-042 | policy | F-04-03 | Organization. | FR-058, AC-119, AC-120. | BR-025, BR-029, BR-030, BR-031, BR-040. |
| API-069 | companies.archive | POST /api/v1/companies/{id}/actions/archive | command | F-04-03 | Own, Team, Organization. | FR-058, AC-119, AC-120. | BR-025, BR-029, BR-030, BR-031, BR-040. |
| API-070 | companies.restore | POST /api/v1/companies/{id}/actions/restore | command | F-04-03 | Own, Team, Organization. | FR-058, AC-119, AC-120. | BR-025, BR-029, BR-030, BR-031, BR-040. |
| API-071 | companies.assign_owner | POST /api/v1/companies/{id}/actions/assign-owner | command | F-04-11 | Team, Organization. | FR-066, AC-135, AC-136. | BR-028, BR-040. |
| API-072 | companies.assign | POST /api/v1/companies/{id}/actions/assign | command | F-04-11 | Team, Organization. | FR-066, AC-135, AC-136. | BR-028, BR-040. |
| API-073 | companies.classify | POST /api/v1/companies/{id}/actions/classify | command | F-04-04 | Own, Assigned, Team, Organization. | FR-059, AC-121, AC-122. | BR-034, BR-040. |
| API-074 | companies.view_contacts | GET /api/v1/companies/{id}/contacts | read | F-04-07 | Own, Assigned, Team, Organization. | FR-062, AC-127, AC-128. | BR-027, BR-026, BR-040. |
| API-075 | companies.view_deals | GET /api/v1/companies/{id}/deals | read | F-04-08 | Own, Assigned, Team, Organization. | FR-063, AC-129, AC-130. | BR-036, BR-029, BR-040. |
| API-076 | companies.view_revenue | GET /api/v1/companies/{id}/revenue | read | F-04-09 | Team, Organization. | FR-064, AC-131, AC-132. | BR-036, BR-026. |
| API-077 | companies.view_timeline | GET /api/v1/companies/{id}/timeline | read | F-04-10 | Own, Assigned, Team, Organization. | FR-065, AC-133, AC-134. | BR-039, BR-026. |
| API-078 | companies.bulk | POST /api/v1/companies/actions/bulk | command | F-04-12 | Team, Organization. | FR-067, AC-137, AC-138. | BR-037, BR-029, BR-040. |
| API-079 | leads.view | GET /api/v1/leads | collection | F-05-01 | Own, Assigned, Team, Organization. | FR-068, AC-145, AC-146. | BR-041, BR-044, BR-063. |
| API-080 | leads.create | POST /api/v1/leads | create | F-05-02 | Own, Assigned, Team, Organization. | FR-069, AC-147, AC-148. | BR-041, BR-042, BR-044, BR-048. |
| API-081 | leads.update | PATCH /api/v1/leads/{id} | update | F-05-02 | Own, Assigned, Team, Organization. | FR-069, AC-147, AC-148. | BR-041, BR-042, BR-044, BR-048. |
| API-082 | leads.assign | POST /api/v1/leads/{id}/actions/assign | command | F-05-06 | Own, Assigned, Team, Organization. | FR-073, AC-155, AC-156. | BR-042, BR-041, BR-063. |
| API-083 | leads.qualify | POST /api/v1/leads/{id}/actions/qualify | command | F-05-07 | Own, Assigned, Team, Organization. | FR-074, AC-157, AC-158. | BR-045, BR-046, BR-044. |
| API-084 | leads.convert | POST /api/v1/leads/{id}/actions/convert | command | F-05-08 | Own, Assigned, Team, Organization. | FR-075, AC-159, AC-160. | BR-047, BR-048, BR-054, BR-063. |
| API-085 | leads.review_duplicates | POST /api/v1/leads/{id}/actions/review-duplicates | command | F-05-09 | Own, Assigned, Team, Organization. | FR-076, AC-161, AC-162. | BR-048, BR-054, BR-041. |
| API-086 | leads.override_duplicate | POST /api/v1/leads/{id}/actions/override-duplicate | command | F-05-09 | Own, Assigned, Team, Organization. | FR-076, AC-161, AC-162. | BR-048, BR-054, BR-041. |
| API-087 | leads.view_conversion_history | GET /api/v1/leads/{id}/conversion-history | read | F-05-10 | Own, Assigned, Team, Organization. | FR-077, AC-163, AC-164. | BR-048, BR-064, BR-041. |
| API-088 | leads.manage_sources | POST /api/v1/leads/actions/manage-sources | command | F-05-03 | Own, Assigned, Team, Organization. | FR-070, AC-149, AC-150. | BR-043. |
| API-089 | leads.manage_scoring | POST /api/v1/leads/actions/manage-scoring | command | F-05-05 | Own, Assigned, Team, Organization. | FR-072, AC-153, AC-154. | BR-045, BR-041, BR-063. |
| API-090 | leads.view_analytics | GET /api/v1/leads/{id}/analytics | read | F-05-12 | Own, Assigned, Team, Organization. | FR-079, AC-167, AC-168. | BR-061, BR-064, BR-041. |
| API-091 | deals.view | GET /api/v1/deals | collection | F-06-01 | Own, Assigned, Team, Organization. | FR-080, AC-169, AC-170. | BR-041, BR-050, BR-061. |
| API-092 | deals.create | POST /api/v1/deals | create | F-06-03 | Own, Assigned, Team, Organization. | FR-082, AC-173, AC-174. | BR-050, BR-056, BR-057, BR-063. |
| API-093 | deals.update | PATCH /api/v1/deals/{id} | update | F-06-02 | Own, Assigned, Team, Organization. | FR-081, AC-171, AC-172. | BR-041, BR-049, BR-054, BR-063. |
| API-094 | deals.archive | POST /api/v1/deals/{id}/actions/archive | command | F-06-03 | Own, Assigned, Team, Organization. | FR-082, AC-173, AC-174. | BR-050, BR-056, BR-057, BR-063. |
| API-095 | deals.restore | POST /api/v1/deals/{id}/actions/restore | command | F-06-03 | Own, Assigned, Team, Organization. | FR-082, AC-173, AC-174. | BR-050, BR-056, BR-057, BR-063. |
| API-096 | deals.assign | POST /api/v1/deals/{id}/actions/assign | command | F-06-09 | Own, Assigned, Team, Organization. | FR-088, AC-185, AC-186. | BR-042, BR-041, BR-057. |
| API-097 | deals.manage_products | POST /api/v1/deals/{id}/actions/manage-products | command | F-06-08 | Own, Assigned, Team, Organization. | FR-087, AC-183, AC-184. | BR-055, BR-051, BR-063. |
| API-098 | deals.override_probability | POST /api/v1/deals/{id}/actions/override-probability | command | F-06-05 | Own, Assigned, Team, Organization. | FR-084, AC-177, AC-178. | BR-052, BR-059, BR-064. |
| API-099 | deals.move_stage | POST /api/v1/deals/{id}/actions/move-stage | command | F-07-04 | Own, Assigned, Team, Organization. | FR-097, AC-203, AC-204. | BR-059, BR-063, BR-064. |
| API-100 | deals.transfer_pipeline | POST /api/v1/deals/{id}/actions/transfer-pipeline | command | F-07-04 | Own, Assigned, Team, Organization. | FR-097, AC-203, AC-204. | BR-059, BR-063, BR-064. |
| API-101 | deals.close_won | POST /api/v1/deals/{id}/actions/close-won | command | F-06-11 | Own, Assigned, Team, Organization. | FR-090, AC-189, AC-190. | BR-056, BR-052, BR-058, BR-063. |
| API-102 | deals.close_lost | POST /api/v1/deals/{id}/actions/close-lost | command | F-06-11 | Own, Assigned, Team, Organization. | FR-090, AC-189, AC-190. | BR-056, BR-052, BR-058, BR-063. |
| API-103 | deals.reopen | POST /api/v1/deals/{id}/actions/reopen | command | F-06-11 | Own, Assigned, Team, Organization. | FR-090, AC-189, AC-190. | BR-056, BR-052, BR-058, BR-063. |
| API-104 | deals.view_history | GET /api/v1/deals/{id}/history | read | F-06-13 | Own, Assigned, Team, Organization. | FR-092, AC-193, AC-194. | BR-064, BR-059, BR-041. |
| API-105 | pipelines.view | GET /api/v1/pipelines | collection | F-07-01 | Organization. | FR-094, AC-197, AC-198. | BR-057, BR-058, BR-041. |
| API-106 | pipelines.create | POST /api/v1/pipelines | create | F-07-01 | Organization. | FR-094, AC-197, AC-198. | BR-057, BR-058, BR-041. |
| API-107 | pipelines.update | PATCH /api/v1/pipelines/{id} | update | F-07-08 | Organization. | FR-101, AC-211, AC-212. | BR-057, BR-058, BR-060, BR-064. |
| API-108 | pipelines.archive | POST /api/v1/pipelines/{id}/actions/archive | command | F-07-01 | Organization. | FR-094, AC-197, AC-198. | BR-057, BR-058, BR-041. |
| API-109 | pipelines.restore | POST /api/v1/pipelines/{id}/actions/restore | command | F-07-01 | Organization. | FR-094, AC-197, AC-198. | BR-057, BR-058, BR-041. |
| API-110 | pipelines.manage_stages | POST /api/v1/pipelines/actions/manage-stages | command | F-07-02 | Organization. | FR-095, AC-199, AC-200. | BR-058, BR-057, BR-059. |
| API-111 | pipelines.reorder_stages | POST /api/v1/pipelines/actions/reorder-stages | command | F-07-05 | Organization. | FR-098, AC-205, AC-206. | BR-058, BR-063, BR-064. |
| API-112 | pipelines.manage_probability | POST /api/v1/pipelines/actions/manage-probability | command | F-07-06 | Organization. | FR-099, AC-207, AC-208. | BR-052, BR-058, BR-064. |
| API-113 | pipelines.manage_validation | POST /api/v1/pipelines/actions/manage-validation | command | F-07-07 | Organization. | FR-100, AC-209, AC-210. | BR-059, BR-056, BR-063. |
| API-114 | products.view | GET /api/v1/products | collection | F-08-01 | Organization. | FR-107, AC-235, AC-236. | BR-065, BR-066. |
| API-115 | products.create | POST /api/v1/products | create | F-08-01 | Organization. | FR-107, AC-235, AC-236. | BR-065, BR-066. |
| API-116 | products.update | PATCH /api/v1/products/{id} | update | F-08-03 | Organization. | FR-109, AC-239, AC-240. | BR-065, BR-089. |
| API-117 | products.deactivate | POST /api/v1/products/{id}/actions/deactivate | command | F-08-11 | Organization. | FR-117, AC-255, AC-256. | BR-066. |
| API-118 | products.reactivate | POST /api/v1/products/{id}/actions/reactivate | command | F-08-11 | Organization. | FR-117, AC-255, AC-256. | BR-066. |
| API-119 | products.manage_categories | POST /api/v1/products/actions/manage-categories | command | F-08-04 | Organization. | FR-110, AC-241, AC-242. | BR-067. |
| API-120 | products.manage_pricing | POST /api/v1/products/actions/manage-pricing | command | F-08-06 | Organization. | FR-112, AC-245, AC-246. | BR-069, BR-070. |
| API-121 | products.view_analytics | GET /api/v1/products/{id}/analytics | read | F-08-12 | Organization. | FR-118, AC-257, AC-258. | BR-092. |
| API-122 | price_lists.view | GET /api/v1/price-lists | collection | F-08-07 | Organization. | FR-113, AC-247, AC-248. | BR-070, BR-071. |
| API-123 | price_lists.manage | POST /api/v1/price-lists/actions/manage | command | F-08-07 | Organization. | FR-113, AC-247, AC-248. | BR-070, BR-071. |
| API-124 | discounts.view | GET /api/v1/discounts | collection | F-08-09 | Organization. | FR-115, AC-251, AC-252. | BR-073, BR-074. |
| API-125 | discounts.manage | POST /api/v1/discounts/actions/manage | command | F-08-09 | Organization. | FR-115, AC-251, AC-252. | BR-073, BR-074. |
| API-126 | discounts.override | POST /api/v1/discounts/actions/override | command | F-09-06 | Organization. | FR-124, AC-269, AC-270. | BR-073, BR-074, BR-075, BR-076. |
| API-127 | taxes.view | GET /api/v1/taxes | collection | F-08-10 | Organization. | FR-116, AC-253, AC-254. | BR-075, BR-076. |
| API-128 | taxes.manage | POST /api/v1/taxes/actions/manage | command | F-08-10 | Organization. | FR-116, AC-253, AC-254. | BR-075, BR-076. |
| API-129 | taxes.override | POST /api/v1/taxes/actions/override | command | F-09-06 | Organization. | FR-124, AC-269, AC-270. | BR-073, BR-074, BR-075, BR-076. |
| API-130 | quotes.view | GET /api/v1/quotes | collection | F-09-01 | Own, Assigned, Team, Organization. | FR-119, AC-259, AC-260. | BR-080, BR-089. |
| API-131 | quotes.create | POST /api/v1/quotes | create | F-09-02 | Own, Assigned, Team, Organization. | FR-120, AC-261, AC-262. | BR-080, BR-078. |
| API-132 | quotes.update | PATCH /api/v1/quotes/{id} | update | F-09-02 | Own, Assigned, Team, Organization. | FR-120, AC-261, AC-262. | BR-080, BR-078. |
| API-133 | quotes.issue | POST /api/v1/quotes/{id}/actions/issue | command | F-09-08 | Own, Assigned, Team, Organization. | FR-126, AC-273, AC-274. | BR-082, BR-083. |
| API-134 | quotes.revise | POST /api/v1/quotes/{id}/actions/revise | command | F-09-10 | Own, Assigned, Team, Organization. | FR-128, AC-277, AC-278. | BR-081. |
| API-135 | quotes.record_acceptance | POST /api/v1/quotes/{id}/actions/record-acceptance | command | F-09-08 | Own, Assigned, Team, Organization. | FR-126, AC-273, AC-274. | BR-082, BR-083. |
| API-136 | quotes.record_rejection | POST /api/v1/quotes/{id}/actions/record-rejection | command | F-09-08 | Own, Assigned, Team, Organization. | FR-126, AC-273, AC-274. | BR-082, BR-083. |
| API-137 | quotes.cancel | POST /api/v1/quotes/{id}/actions/cancel | command | F-09-08 | Own, Assigned, Team, Organization. | FR-126, AC-273, AC-274. | BR-082, BR-083. |
| API-138 | quotes.override_price | POST /api/v1/quotes/{id}/actions/override-price | command | F-09-05 | Own, Assigned, Team, Organization. | FR-123, AC-267, AC-268. | BR-072, BR-069. |
| API-139 | quotes.override_discount | POST /api/v1/quotes/{id}/actions/override-discount | command | F-09-06 | Own, Assigned, Team, Organization. | FR-124, AC-269, AC-270. | BR-073, BR-074, BR-075, BR-076. |
| API-140 | quotes.generate_pdf | POST /api/v1/quotes/{id}/actions/generate-pdf | command | F-09-11 | Own, Assigned, Team, Organization. | FR-129, AC-279, AC-280. | BR-079, BR-094. |
| API-141 | quotes.view_versions | GET /api/v1/quotes/{id}/versions | read | F-09-10 | Own, Assigned, Team, Organization. | FR-128, AC-277, AC-278. | BR-081. |
| API-142 | quotes.convert | POST /api/v1/quotes/{id}/actions/convert | command | F-09-12 | Own, Assigned, Team, Organization. | FR-130, AC-281, AC-282. | BR-079, BR-083, BR-084, BR-088. |
| API-143 | orders.view | GET /api/v1/orders | collection | F-10-01 | Own, Assigned, Team, Organization. | FR-131, AC-283, AC-284. | BR-085, BR-089. |
| API-144 | orders.create_from_quote | POST /api/v1/orders/actions/create-from-quote | command | F-10-03 | Own, Assigned, Team, Organization. | FR-133, AC-287, AC-288. | BR-084, BR-085, BR-088, BR-090. |
| API-145 | orders.confirm | POST /api/v1/orders/{id}/actions/confirm | command | F-10-05 | Own, Assigned, Team, Organization. | FR-135, AC-291, AC-292. | BR-086, BR-087. |
| API-146 | orders.complete | POST /api/v1/orders/{id}/actions/complete | command | F-10-05 | Own, Assigned, Team, Organization. | FR-135, AC-291, AC-292. | BR-086, BR-087. |
| API-147 | orders.cancel | POST /api/v1/orders/{id}/actions/cancel | command | F-10-10 | Own, Assigned, Team, Organization. | FR-140, AC-301, AC-302. | BR-086, BR-087, BR-090. |
| API-148 | orders.view_history | GET /api/v1/orders/{id}/history | read | F-10-07 | Own, Assigned, Team, Organization. | FR-137, AC-295, AC-296. | BR-089. |
| API-149 | orders.export | POST /api/v1/orders/actions/export | command | F-10-11 | Own, Assigned, Team, Organization. | FR-141, AC-303, AC-304. | BR-094. |
| API-150 | tasks.view | GET /api/v1/tasks | collection | F-11-01 | Own, Assigned, Team, Organization. | FR-142. | BR-095. |
| API-151 | tasks.create | POST /api/v1/tasks | create | F-11-01 | Own, Assigned, Team, Organization. | FR-142. | BR-095. |
| API-152 | tasks.update | PATCH /api/v1/tasks/{id} | update | F-11-08 | Own, Assigned, Team, Organization. | FR-149. | BR-095. |
| API-153 | tasks.assign | POST /api/v1/tasks/{id}/actions/assign | command | F-11-07 | Own, Assigned, Team, Organization. | FR-148. | BR-095. |
| API-154 | tasks.manage_recurrence | POST /api/v1/tasks/{id}/actions/manage-recurrence | command | F-11-09 | Own, Assigned, Team, Organization. | FR-150. | BR-096. |
| API-155 | tasks.manage_reminders | POST /api/v1/tasks/{id}/actions/manage-reminders | command | F-11-10 | Own, Assigned, Team, Organization. | FR-151. | BR-096. |
| API-156 | activities.view | GET /api/v1/activities | collection | F-11-13 | Own, Assigned, Team, Organization. | FR-154. | BR-098. |
| API-157 | activities.manage | POST /api/v1/activities/actions/manage | command | F-11-11 | Own, Assigned, Team, Organization. | FR-152. | BR-098. |
| API-158 | calendar.view | GET /api/v1/calendar | read | F-12-01 | Own, Assigned, Team, Organization. | FR-156. | BR-097. |
| API-159 | calendar.manage | POST /api/v1/calendar/actions/manage | command | F-12-07 | Own, Assigned, Team, Organization. | FR-162. | BR-097. |
| API-160 | calendar.manage_categories | POST /api/v1/calendar/actions/manage-categories | command | F-12-10 | Organization. | FR-165. | BR-098. |
| API-161 | dashboard.view | GET /api/v1/dashboard | read | F-02-03 | Own, Assigned, Team, Organization. | FR-170. | BR-099. |
| API-162 | dashboard.manage_layout | POST /api/v1/dashboard/actions/manage-layout | command | F-02-09 | Own. | FR-176. | BR-101. |
| API-163 | analytics.view | GET /api/v1/analytics | read | F-02-01 | Own, Assigned, Team, Organization. | FR-168. | BR-100. |
| API-164 | analytics.view_financial | GET /api/v1/analytics/{id}/financial | read | F-02-04 | Own, Assigned, Team, Organization. | FR-171. | BR-099. |
| API-165 | reports.view | GET /api/v1/reports | collection | F-13-01 | Own, Assigned, Team, Organization. | FR-181. | BR-099. |
| API-166 | reports.manage | POST /api/v1/reports/actions/manage | command | F-13-11 | Own, Team, Organization. | FR-191. | BR-099. |
| API-167 | reports.export | POST /api/v1/reports/actions/export | command | F-13-12 | Own, Assigned, Team, Organization. | FR-192. | BR-099. |
| API-168 | reports.build | POST /api/v1/reports/actions/build | command | F-13-13 | Own, Team, Organization. | FR-193. | BR-099. |
| API-169 | notifications.view | GET /api/v1/notifications | collection | F-17-01 | Own. | FR-194. | BR-103. |
| API-170 | notifications.mark_read | POST /api/v1/notifications/actions/mark-read | command | F-17-04 | Own. | FR-197. | BR-104. |
| API-171 | notifications.preferences | PATCH /api/v1/notifications/preferences | update | F-17-07 | Own. | FR-200. | BR-103. |
| API-172 | audit.view | GET /api/v1/audit | collection | F-18-01 | Team, Organization. | FR-203. | BR-105. |
| API-173 | audit.view_security | GET /api/v1/audit/security | read | F-18-08 | Organization. | FR-210. | BR-105. |
| API-174 | audit.export | POST /api/v1/audit/{id}/actions/export | command | F-18-10 | Team, Organization. | FR-212. | BR-105. |
| API-175 | settings.view | GET /api/v1/settings | read | F-19-02 | Organization. | FR-215. | BR-107. |
| API-176 | settings.manage | POST /api/v1/settings/actions/manage | command | F-19-01 | Organization. | FR-214. | BR-107. |
| API-177 | settings.manage_currency | POST /api/v1/settings/actions/manage-currency | command | F-19-06 | Organization. | FR-219. | BR-107. |
| API-178 | settings.manage_notifications | POST /api/v1/settings/actions/manage-notifications | command | F-19-11 | Organization. | FR-224. | BR-107. |
| API-179 | settings.manage_security | POST /api/v1/settings/actions/manage-security | command | F-19-12 | Organization. | FR-225. | BR-107. |
| API-180 | custom_fields.manage | POST /api/v1/custom-fields/actions/manage | command | F-19-09 | Organization. | FR-222. | BR-108. |
| API-181 | tags.manage | POST /api/v1/tags/actions/manage | command | F-19-10 | Organization. | FR-223. | BR-108. |
| API-182 | profile.update | PATCH /api/v1/profile | update | F-20-01 | Own. | FR-226. | BR-107. |
| API-183 | profile.update_preferences | PATCH /api/v1/profile/preferences | update | F-20-04 | Own. | FR-229. | BR-107. |
| API-184 | search.use | GET /api/v1/search | search | F-21-01 | Own. | FR-235. | BR-109. |
| API-185 | favorites.manage | POST /api/v1/favorites/actions/manage | command | F-21-04 | Own. | FR-238. | BR-109. |
| API-186 | imports.execute | POST /api/v1/imports/actions/execute | command | F-22-01 | Own, Team, Organization. | FR-244. | BR-110. |
| API-187 | imports.view_history | GET /api/v1/imports/history | read | F-22-07 | Own, Team, Organization. | FR-250. | BR-110. |
| API-188 | exports.execute | POST /api/v1/exports/actions/execute | command | F-22-08 | Own, Team, Organization. | FR-251. | BR-110. |
| API-046-detail | contacts.view | GET /api/v1/contacts/{id} | detail | F-03-01 | Own, Assigned, Team, Organization. | FR-042, AC-087, AC-088. | BR-026, BR-035, BR-039. |
| API-065-detail | companies.view | GET /api/v1/companies/{id} | detail | F-04-01 | Own, Assigned, Team, Organization. | FR-056, AC-115, AC-116. | BR-026, BR-035, BR-034. |
| API-079-detail | leads.view | GET /api/v1/leads/{id} | detail | F-05-01 | Own, Assigned, Team, Organization. | FR-068, AC-145, AC-146. | BR-041, BR-044, BR-063. |
| API-091-detail | deals.view | GET /api/v1/deals/{id} | detail | F-06-01 | Own, Assigned, Team, Organization. | FR-080, AC-169, AC-170. | BR-041, BR-050, BR-061. |
| API-105-detail | pipelines.view | GET /api/v1/pipelines/{id} | detail | F-07-01 | Organization. | FR-094, AC-197, AC-198. | BR-057, BR-058, BR-041. |
| API-114-detail | products.view | GET /api/v1/products/{id} | detail | F-08-01 | Organization. | FR-107, AC-235, AC-236. | BR-065, BR-066. |
| API-130-detail | quotes.view | GET /api/v1/quotes/{id} | detail | F-09-01 | Own, Assigned, Team, Organization. | FR-119, AC-259, AC-260. | BR-080, BR-089. |
| API-143-detail | orders.view | GET /api/v1/orders/{id} | detail | F-10-01 | Own, Assigned, Team, Organization. | FR-131, AC-283, AC-284. | BR-085, BR-089. |
| API-150-detail | tasks.view | GET /api/v1/tasks/{id} | detail | F-11-01 | Own, Assigned, Team, Organization. | FR-142. | BR-095. |
| API-156-detail | activities.view | GET /api/v1/activities/{id} | detail | F-11-13 | Own, Assigned, Team, Organization. | FR-154. | BR-098. |
| API-165-detail | reports.view | GET /api/v1/reports/{id} | detail | F-13-01 | Own, Assigned, Team, Organization. | FR-181. | BR-099. |
| API-169-detail | notifications.view | GET /api/v1/notifications/{id} | detail | F-17-01 | Own. | FR-194. | BR-103. |
| API-S01 | access.evaluate | GET /api/v1/session | session | F-01-08 | Record-specific. | FR-008; AC-015, AC-016. | BR-002, BR-010, BR-020. |
| API-S02 | notifications.view | GET /api/v1/notifications/stream | stream | F-17-01 | Own. | FR-194. | BR-103. |
| API-S03 | imports.view_history | GET /api/v1/operations/{id} | operation-status | F-22-07 | Own, Team, Organization. | FR-250. | BR-110. |
| API-S04 | contacts.manage_attachments | POST /api/v1/files | private-upload | F-03-09 | Own, Assigned, Team, Organization. | FR-050, AC-103, AC-104. | BR-033, BR-040. |
| API-S05 | contacts.manage_attachments | GET /api/v1/files/{id}/content | private-download | F-03-09 | Own, Assigned, Team, Organization. | FR-050, AC-103, AC-104. | BR-033, BR-040. |
| API-S06 | invitations.accept | POST /api/v1/invitations/actions/accept | invitation-acceptance | F-01-02 | None. | FR-002; AC-003, AC-004. | BR-006, BR-007, BR-008, BR-014, BR-020. |

## Feature traceability

Shared mappings identify a supporting policy or projection. UI-only behavior remains client-side and does not create a new endpoint. Feature-specific requirements and acceptance criteria remain in the [requirements matrix](../product/requirements/traceability-matrix.md).

| Feature | Name | Operation source IDs | Mapping |
| --- | --- | --- | --- |
| F-01-01 | Login / Logout | PERM-001, PERM-002 | Source permission |
| F-01-02 | Invitation Acceptance | PERM-003 | Source permission |
| F-01-03 | Forgot / Reset Password | PERM-004, PERM-005 | Source permission |
| F-01-04 | Change Password | PERM-006 | Source permission |
| F-01-05 | Session Management | PERM-007, PERM-008 | Source permission |
| F-01-06 | Remember Me | PERM-009 | Source permission |
| F-01-07 | Account Lockout | PERM-010 | Source permission |
| F-01-08 | Protected Routes | PERM-011 | Source permission |
| F-01-09 | Unauthorized / Forbidden States | PERM-011 | Shared projection or interaction |
| F-02-01 | Global Sales Map | PERM-163 | Source permission |
| F-02-02 | Animated Geographic Flows | PERM-163 | Shared projection or interaction |
| F-02-03 | KPI Cards | PERM-161 | Source permission |
| F-02-04 | Revenue Overview | PERM-164 | Source permission |
| F-02-05 | Sales Forecast | PERM-164 | Shared projection or interaction |
| F-02-06 | Pipeline Overview | PERM-163 | Shared projection or interaction |
| F-02-07 | Recent Activities | PERM-156 | Shared projection or interaction |
| F-02-08 | Team Performance | PERM-039 | Shared projection or interaction |
| F-02-09 | Widget Drag & Drop | PERM-162 | Source permission |
| F-02-10 | Widget Resizing | PERM-162 | Shared projection or interaction |
| F-02-11 | Widget Configuration | PERM-162 | Shared projection or interaction |
| F-02-12 | Dashboard Layout Persistence | PERM-162 | Shared projection or interaction |
| F-02-13 | Date Range Filters | PERM-161 | Shared projection or interaction |
| F-03-01 | Contacts List | PERM-046 | Source permission |
| F-03-02 | Contact Details | PERM-046 | Shared projection or interaction |
| F-03-03 | Create / Edit / Delete | PERM-047, PERM-048, PERM-049 | Source permission |
| F-03-04 | Archive / Restore | PERM-050, PERM-051 | Source permission |
| F-03-05 | Contact Avatar | PERM-046 | Shared projection or interaction |
| F-03-06 | Company Association | PERM-054 | Source permission |
| F-03-07 | Contact Owner | PERM-052, PERM-053 | Source permission |
| F-03-08 | Tags & Segments | PERM-055, PERM-056 | Source permission |
| F-03-09 | Notes & Attachments | PERM-057, PERM-058 | Source permission |
| F-03-10 | Activity Timeline | PERM-059 | Source permission |
| F-03-11 | Related Deals | PERM-060 | Source permission |
| F-03-12 | Duplicate Detection | PERM-061 | Source permission |
| F-03-13 | Bulk Actions | PERM-062 | Source permission |
| F-03-14 | Import / Export | PERM-063, PERM-064 | Source permission |
| F-04-01 | Companies List | PERM-065 | Source permission |
| F-04-02 | Company Details | PERM-065 | Shared projection or interaction |
| F-04-03 | Create / Edit / Delete | PERM-066, PERM-067, PERM-068, PERM-069, PERM-070 | Source permission |
| F-04-04 | Industry Classification | PERM-073 | Source permission |
| F-04-05 | Company Size | PERM-073 | Shared projection or interaction |
| F-04-06 | Geographic Location | PERM-067 | Shared projection or interaction |
| F-04-07 | Related Contacts | PERM-074 | Source permission |
| F-04-08 | Related Deals | PERM-075 | Source permission |
| F-04-09 | Revenue Overview | PERM-076 | Source permission |
| F-04-10 | Company Timeline | PERM-077 | Source permission |
| F-04-11 | Company Owner | PERM-071, PERM-072 | Source permission |
| F-04-12 | Bulk Actions | PERM-078 | Source permission |
| F-05-01 | Leads List | PERM-079 | Source permission |
| F-05-02 | Lead Details | PERM-080, PERM-081 | Source permission |
| F-05-03 | Lead Source | PERM-088 | Source permission |
| F-05-04 | Lead Status | PERM-079 | Shared projection or interaction |
| F-05-05 | Rule-based Lead Scoring | PERM-089 | Source permission |
| F-05-06 | Lead Assignment | PERM-082 | Source permission |
| F-05-07 | Lead Qualification | PERM-083 | Source permission |
| F-05-08 | Lead Conversion | PERM-084 | Source permission |
| F-05-09 | Duplicate Detection | PERM-085, PERM-086 | Source permission |
| F-05-10 | Conversion History | PERM-087 | Source permission |
| F-05-11 | Bulk Assignment | PERM-082 | Shared projection or interaction |
| F-05-12 | Lead Analytics | PERM-090 | Source permission |
| F-06-01 | Deals List | PERM-091 | Source permission |
| F-06-02 | Deal Details | PERM-093 | Source permission |
| F-06-03 | Create / Edit / Delete | PERM-092, PERM-094, PERM-095 | Source permission |
| F-06-04 | Deal Value | PERM-093 | Shared projection or interaction |
| F-06-05 | Probability | PERM-098 | Source permission |
| F-06-06 | Expected Closing Date | PERM-093 | Shared projection or interaction |
| F-06-07 | Related Contacts & Companies | PERM-091 | Shared projection or interaction |
| F-06-08 | Related Products | PERM-097 | Source permission |
| F-06-09 | Deal Owner | PERM-096 | Source permission |
| F-06-10 | Deal Activities | PERM-156 | Shared projection or interaction |
| F-06-11 | Won / Lost Status | PERM-101, PERM-102, PERM-103 | Source permission |
| F-06-12 | Lost Reasons | PERM-102 | Shared projection or interaction |
| F-06-13 | Deal History | PERM-104 | Source permission |
| F-06-14 | Bulk Actions | PERM-101, PERM-102, PERM-099 | Shared projection or interaction |
| F-07-01 | Multiple Pipelines | PERM-105, PERM-106, PERM-108, PERM-109 | Source permission |
| F-07-02 | Custom Stages | PERM-110 | Source permission |
| F-07-03 | Kanban Board | PERM-091 | Shared projection or interaction |
| F-07-04 | Drag & Drop Deals | PERM-099, PERM-100 | Source permission |
| F-07-05 | Stage Reordering | PERM-111 | Source permission |
| F-07-06 | Stage Probability | PERM-112 | Source permission |
| F-07-07 | Stage Validation | PERM-113 | Source permission |
| F-07-08 | Pipeline Settings | PERM-107 | Source permission |
| F-07-09 | Stage Colors | PERM-110 | Shared projection or interaction |
| F-07-10 | Deal Cards | PERM-091 | Shared projection or interaction |
| F-07-11 | Pipeline Filters | PERM-105 | Shared projection or interaction |
| F-07-12 | Stage Transition History | PERM-104 | Shared projection or interaction |
| F-07-13 | Keyboard-accessible Movement | PERM-099 | Shared projection or interaction |
| F-08-01 | Product Catalog | PERM-114, PERM-115 | Source permission |
| F-08-02 | Service Catalog | PERM-114 | Shared projection or interaction |
| F-08-03 | Product Details | PERM-116 | Source permission |
| F-08-04 | Product Categories | PERM-119 | Source permission |
| F-08-05 | SKU | PERM-116 | Shared projection or interaction |
| F-08-06 | Pricing | PERM-120 | Source permission |
| F-08-07 | Price Lists | PERM-122, PERM-123 | Source permission |
| F-08-08 | Currency | PERM-120 | Shared projection or interaction |
| F-08-09 | Discount Rules | PERM-124, PERM-125 | Source permission |
| F-08-10 | Tax Configuration | PERM-127, PERM-128 | Source permission |
| F-08-11 | Active / Inactive Products | PERM-117, PERM-118 | Source permission |
| F-08-12 | Product Sales Analytics | PERM-121 | Source permission |
| F-09-01 | Quotes List | PERM-130 | Source permission |
| F-09-02 | Quote Builder | PERM-131, PERM-132 | Source permission |
| F-09-03 | Quote Details | PERM-130 | Shared projection or interaction |
| F-09-04 | Product Line Items | PERM-132 | Shared projection or interaction |
| F-09-05 | Quantity & Unit Price | PERM-138 | Source permission |
| F-09-06 | Discounts & Taxes | PERM-126, PERM-129, PERM-139 | Source permission |
| F-09-07 | Automatic Totals | PERM-130 | Shared projection or interaction |
| F-09-08 | Quote Status | PERM-133, PERM-135, PERM-136, PERM-137 | Source permission |
| F-09-09 | Expiration Date | PERM-132 | Shared projection or interaction |
| F-09-10 | Quote Version History | PERM-134, PERM-141 | Source permission |
| F-09-11 | PDF Generation | PERM-140 | Source permission |
| F-09-12 | Convert Quote to Order | PERM-142 | Source permission |
| F-10-01 | Orders List | PERM-143 | Source permission |
| F-10-02 | Order Details | PERM-143 | Shared projection or interaction |
| F-10-03 | Create from Quote | PERM-144 | Source permission |
| F-10-04 | Order Line Items | PERM-143 | Shared projection or interaction |
| F-10-05 | Order Status | PERM-145, PERM-146 | Source permission |
| F-10-06 | Order Number | PERM-143 | Shared projection or interaction |
| F-10-07 | Order History | PERM-148 | Source permission |
| F-10-08 | Customer Association | PERM-143 | Shared projection or interaction |
| F-10-09 | Revenue Association | PERM-164 | Shared projection or interaction |
| F-10-10 | Cancel Order | PERM-147 | Source permission |
| F-10-11 | Export Order | PERM-149 | Source permission |
| F-11-01 | Tasks List | PERM-150, PERM-151 | Source permission |
| F-11-02 | My Tasks | PERM-150 | Shared projection or interaction |
| F-11-03 | Team Tasks | PERM-150 | Shared projection or interaction |
| F-11-04 | Task Board | PERM-150 | Shared projection or interaction |
| F-11-05 | Task Priority | PERM-152 | Shared projection or interaction |
| F-11-06 | Due Date | PERM-152 | Shared projection or interaction |
| F-11-07 | Assignment | PERM-153 | Source permission |
| F-11-08 | Task Status | PERM-152 | Source permission |
| F-11-09 | Recurring Tasks | PERM-154 | Source permission |
| F-11-10 | Task Reminders | PERM-155 | Source permission |
| F-11-11 | Calls | PERM-157 | Source permission |
| F-11-12 | Meetings | PERM-158 | Shared projection or interaction |
| F-11-13 | Activity Timeline | PERM-156 | Source permission |
| F-11-14 | Related CRM Records | PERM-156 | Shared projection or interaction |
| F-12-01 | Gregorian Calendar | PERM-158 | Source permission |
| F-12-02 | Jalali Calendar | PERM-158 | Shared projection or interaction |
| F-12-03 | Month View | PERM-158 | Shared projection or interaction |
| F-12-04 | Week View | PERM-158 | Shared projection or interaction |
| F-12-05 | Day View | PERM-158 | Shared projection or interaction |
| F-12-06 | Agenda View | PERM-158 | Shared projection or interaction |
| F-12-07 | Create / Edit Events | PERM-159 | Source permission |
| F-12-08 | Drag & Drop Events | PERM-159 | Shared projection or interaction |
| F-12-09 | Event Resizing | PERM-159 | Shared projection or interaction |
| F-12-10 | Event Categories | PERM-160 | Source permission |
| F-12-11 | Timezone Handling | PERM-158 | Shared projection or interaction |
| F-12-12 | Task & Meeting Integration | PERM-158 | Shared projection or interaction |
| F-13-01 | Sales Reports | PERM-165 | Source permission |
| F-13-02 | Revenue Analytics | PERM-164 | Shared projection or interaction |
| F-13-03 | Lead Conversion | PERM-163 | Shared projection or interaction |
| F-13-04 | Customer Analytics | PERM-163 | Shared projection or interaction |
| F-13-05 | Pipeline Analytics | PERM-163 | Shared projection or interaction |
| F-13-06 | Sales Forecast | PERM-163 | Shared projection or interaction |
| F-13-07 | Team Performance | PERM-039 | Shared projection or interaction |
| F-13-08 | Geographic Analytics | PERM-163 | Shared projection or interaction |
| F-13-09 | Report Filters | PERM-165 | Shared projection or interaction |
| F-13-10 | Period Comparison | PERM-165 | Shared projection or interaction |
| F-13-11 | Saved Reports | PERM-166 | Source permission |
| F-13-12 | Report Export | PERM-167 | Source permission |
| F-13-13 | Custom Report Builder | PERM-168 | Source permission |
| F-14-01 | Users List | PERM-012 | Source permission |
| F-14-02 | User Details | PERM-013 | Source permission |
| F-14-03 | Create User | PERM-014 | Source permission |
| F-14-04 | Invite User | PERM-015 | Source permission |
| F-14-05 | Edit User | PERM-016 | Source permission |
| F-14-06 | Activate / Deactivate | PERM-017 | Source permission |
| F-14-07 | Assign Roles | PERM-018 | Source permission |
| F-14-08 | Assign Teams | PERM-019 | Source permission |
| F-14-09 | User Activity | PERM-020 | Source permission |
| F-14-10 | Session Revocation | PERM-021 | Source permission |
| F-14-11 | Invitation Management | PERM-022 | Source permission |
| F-15-01 | System Roles | PERM-023 | Source permission |
| F-15-02 | Custom Roles | PERM-043, PERM-044 | Source permission |
| F-15-03 | Role Creation | PERM-024 | Source permission |
| F-15-04 | Role Editing | PERM-025 | Source permission |
| F-15-05 | Permission Matrix | PERM-026 | Source permission |
| F-15-06 | Permission Groups | PERM-026 | Shared projection or interaction |
| F-15-07 | Data Scope | PERM-027 | Source permission |
| F-15-08 | Role Assignment | PERM-028 | Source permission |
| F-15-09 | Effective Permissions | PERM-029 | Source permission |
| F-15-10 | Protected System Roles | PERM-030 | Source permission |
| F-15-11 | Permission Change Audit | PERM-031 | Source permission |
| F-16-01 | Teams List | PERM-032 | Source permission |
| F-16-02 | Team Details | PERM-033 | Source permission |
| F-16-03 | Create / Edit Team | PERM-034, PERM-035, PERM-041, PERM-042 | Source permission |
| F-16-04 | Team Manager | PERM-036 | Source permission |
| F-16-05 | Team Members | PERM-037 | Source permission |
| F-16-06 | Team Assignment | PERM-038, PERM-045 | Source permission |
| F-16-07 | Team Performance | PERM-039 | Source permission |
| F-16-08 | Team Data Scope | PERM-040 | Source permission |
| F-17-01 | Notification Center | PERM-169 | Source permission |
| F-17-02 | Real-time Notifications | PERM-169 | Shared projection or interaction |
| F-17-03 | Unread Counter | PERM-169 | Shared projection or interaction |
| F-17-04 | Mark as Read | PERM-170 | Source permission |
| F-17-05 | Mark All as Read | PERM-170 | Shared projection or interaction |
| F-17-06 | Notification Filters | PERM-169 | Shared projection or interaction |
| F-17-07 | Notification Preferences | PERM-171 | Source permission |
| F-17-08 | Related Record Navigation | PERM-169 | Shared projection or interaction |
| F-17-09 | Connection Recovery | PERM-169 | Shared projection or interaction |
| F-18-01 | Audit Log Table | PERM-172 | Source permission |
| F-18-02 | Actor Information | PERM-172 | Shared projection or interaction |
| F-18-03 | Action Type | PERM-172 | Shared projection or interaction |
| F-18-04 | Entity Information | PERM-172 | Shared projection or interaction |
| F-18-05 | Change Details | PERM-172 | Shared projection or interaction |
| F-18-06 | Before / After Values | PERM-172 | Shared projection or interaction |
| F-18-07 | Timestamp | PERM-172 | Shared projection or interaction |
| F-18-08 | Security Events | PERM-173 | Source permission |
| F-18-09 | Advanced Filters | PERM-172 | Shared projection or interaction |
| F-18-10 | Audit Export | PERM-174 | Source permission |
| F-18-11 | Read-only Audit Records | PERM-172 | Shared projection or interaction |
| F-19-01 | Organization Settings | PERM-176 | Source permission |
| F-19-02 | General Settings | PERM-175 | Source permission |
| F-19-03 | Appearance | PERM-183 | Shared projection or interaction |
| F-19-04 | Language | PERM-183 | Shared projection or interaction |
| F-19-05 | Regional Settings | PERM-176 | Shared projection or interaction |
| F-19-06 | Currency Settings | PERM-177 | Source permission |
| F-19-07 | Timezone | PERM-176 | Shared projection or interaction |
| F-19-08 | Pipeline Configuration | PERM-107 | Shared projection or interaction |
| F-19-09 | Custom Fields | PERM-180 | Source permission |
| F-19-10 | Tags Management | PERM-181 | Source permission |
| F-19-11 | Notification Settings | PERM-178 | Source permission |
| F-19-12 | Security Settings | PERM-179 | Source permission |
| F-20-01 | Personal Information | PERM-182 | Source permission |
| F-20-02 | Avatar | PERM-182 | Shared projection or interaction |
| F-20-03 | Change Password | PERM-006 | Shared projection or interaction |
| F-20-04 | Language Preference | PERM-183 | Source permission |
| F-20-05 | Theme Preference | PERM-183 | Shared projection or interaction |
| F-20-06 | Timezone Preference | PERM-183 | Shared projection or interaction |
| F-20-07 | Dashboard Preferences | PERM-162 | Shared projection or interaction |
| F-20-08 | Active Sessions | PERM-007 | Shared projection or interaction |
| F-20-09 | Notification Preferences | PERM-171 | Shared projection or interaction |
| F-21-01 | Global Search | PERM-184 | Source permission |
| F-21-02 | Command Palette | PERM-184 | Shared projection or interaction |
| F-21-03 | Keyboard Shortcuts | PERM-011 | Shared projection or interaction |
| F-21-04 | Favorites | PERM-185 | Source permission |
| F-21-05 | Recently Viewed | PERM-185 | Shared projection or interaction |
| F-21-06 | Breadcrumbs | PERM-011 | Shared projection or interaction |
| F-21-07 | Quick Create | PERM-011 | Shared projection or interaction |
| F-21-08 | Global Filters | PERM-184 | Shared projection or interaction |
| F-21-09 | Contextual Actions | PERM-011 | Shared projection or interaction |
| F-22-01 | CSV Import | PERM-186 | Source permission |
| F-22-02 | Excel Import | PERM-186 | Shared projection or interaction |
| F-22-03 | Column Mapping | PERM-186 | Shared projection or interaction |
| F-22-04 | Data Validation | PERM-186 | Shared projection or interaction |
| F-22-05 | Import Preview | PERM-186 | Shared projection or interaction |
| F-22-06 | Duplicate Handling | PERM-186 | Shared projection or interaction |
| F-22-07 | Import Error Report | PERM-187 | Source permission |
| F-22-08 | CSV Export | PERM-188 | Source permission |
| F-22-09 | Excel Export | PERM-188 | Shared projection or interaction |
| F-22-10 | PDF Export | PERM-188 | Shared projection or interaction |
| F-22-11 | Permission-aware Export | PERM-188 | Shared projection or interaction |
| F-22-12 | Import History | PERM-187 | Shared projection or interaction |

## Module ownership

Resolve each module's feature, FR, BR, AC, ENT and INV references in the linked source matrix. All operations inherit the security, transaction and test profiles. Module ownership and ADRs below come from [architecture coverage](coverage.md).

| Module | Owner | ADR | Validation phases |
| --- | --- | --- | --- |
| MOD-01 | organization-access | ADR-003 | 15–18 |
| MOD-02 | sales-intelligence | ADR-005, ADR-006, ADR-010 | 15–18 |
| MOD-03 | customer-management | ADR-002, ADR-004 | 15–18 |
| MOD-04 | customer-management | ADR-002, ADR-004 | 15–18 |
| MOD-05 | sales-lifecycle | ADR-002, ADR-007, ADR-008 | 15–18 |
| MOD-06 | sales-lifecycle | ADR-002, ADR-007, ADR-008 | 15–18 |
| MOD-07 | sales-lifecycle | ADR-002, ADR-007, ADR-008 | 15–18 |
| MOD-08 | commercial-management | ADR-002, ADR-007, ADR-009 | 15–18 |
| MOD-09 | commercial-management | ADR-002, ADR-007, ADR-009 | 15–18 |
| MOD-10 | commercial-management | ADR-002, ADR-007, ADR-009 | 15–18 |
| MOD-11 | productivity-collaboration | ADR-005, ADR-006 | 15–18 |
| MOD-12 | productivity-collaboration | ADR-005, ADR-006 | 15–18 |
| MOD-13 | sales-intelligence | ADR-005, ADR-006, ADR-010 | 15–18 |
| MOD-14 | organization-access | ADR-003 | 15–18 |
| MOD-15 | organization-access | ADR-003 | 15–18 |
| MOD-16 | organization-access | ADR-003 | 15–18 |
| MOD-17 | notifications-audit | ADR-003, ADR-008 | 15–18 |
| MOD-18 | notifications-audit | ADR-003, ADR-008 | 15–18 |
| MOD-19 | settings-utilities | ADR-004, ADR-005 | 15–18 |
| MOD-20 | settings-utilities | ADR-004, ADR-005 | 15–18 |
| MOD-21 | settings-utilities | ADR-004, ADR-005 | 15–18 |
| MOD-22 | settings-utilities | ADR-004, ADR-005 | 15–18 |

## Input profiles

These proposed inputs inherit the domain field allowlists and [execution rules](backend-specifications.md). Read projections always enforce current scope. Commands require an idempotency key when they have a durable consequential outcome. Provider inputs remain controlled by the verified provider adapter.

| Action | Input |
| --- | --- |
| accept | single-use invitation token, password |
| archive | expectedVersion and reason when required |
| assign | expectedVersion, authorized target IDs |
| assign_manager | expectedVersion, manager ID |
| assign_owner | expectedVersion, owner ID |
| assign_roles | expectedVersion, role IDs |
| assign_teams | expectedVersion, team IDs |
| associate_company | expectedVersion, company ID or explicit unlink |
| build | validated report definition and version |
| bulk | bounded IDs, versions, action and action inputs |
| cancel | expectedVersion and reason |
| change | current password, new password |
| change_status | expectedVersion, target status and reason |
| classify | expectedVersion, classification inputs |
| clone | source ID and new role key |
| close_lost | expectedVersion and lost reason |
| close_won | expectedVersion and closure inputs |
| complete | expectedVersion |
| configure_scope | expectedVersion, scope rules |
| confirm | expectedVersion |
| convert | expectedVersion, authorized target references or creation inputs |
| create | strict domain create DTO |
| create_from_quote | accepted quote ID and version |
| deactivate | expectedVersion |
| delete | expectedVersion and policy gate |
| detect_duplicates | scoped matching fields |
| enforce_lockout | trusted attempt context |
| evaluate | actor, action, resource and scope |
| execute | validated job inputs and preview reference |
| export | allowed fields, filters and dataset |
| generate_pdf | source version and locale |
| import | upload ID, mapping, preview and duplicate policy |
| invite | eligible identity and permitted initial grants |
| issue | expectedVersion and validated quote lines |
| login | identifier, password, remember |
| logout | current session |
| manage | expectedVersion and resource-specific management DTO |
| manage_attachments | parent ID, private upload reference and approved metadata |
| manage_categories | expectedVersion and category IDs |
| manage_currency | expectedVersion and approved currency settings |
| manage_layout | expectedVersion, ordered widgets and dimensions |
| manage_members | expectedVersion, member changes |
| manage_notes | parent ID, note text and version |
| manage_notifications | expectedVersion and notification settings |
| manage_pricing | expectedVersion and effective price inputs |
| manage_probability | expectedVersion and stage defaults |
| manage_products | expectedVersion and product references |
| manage_recurrence | expectedVersion, recurrence rule, zone and edit scope |
| manage_reminders | expectedVersion and reminder configuration |
| manage_scoring | expectedVersion and versioned scoring configuration |
| manage_security | expectedVersion and approved security settings |
| manage_segments | expectedVersion, segment IDs |
| manage_sources | expectedVersion and source configuration |
| manage_stages | expectedVersion and stage definitions |
| manage_tags | expectedVersion, tag IDs |
| manage_validation | expectedVersion and approved rule configuration |
| mark_read | bounded recipient-owned notification IDs |
| move_stage | expectedVersion, pipelineId and stageId |
| override | expectedVersion, authorized override and reason |
| override_discount | expectedVersion, discount and reason |
| override_duplicate | expectedVersion and reason |
| override_price | expectedVersion, line ID, price and reason |
| override_probability | expectedVersion, probability and reason |
| preferences | validated notification preferences |
| protect | trusted recovery administrator state |
| qualify | expectedVersion and qualification decision |
| reactivate | expectedVersion |
| record_acceptance | expectedVersion and acceptance evidence |
| record_rejection | expectedVersion and rejection evidence |
| remember | remember preference |
| reopen | expectedVersion and reason |
| reorder_stages | expectedVersion and ordered stage IDs |
| request_reset | identifier |
| reset | single-use reset token, new password |
| restore | expectedVersion |
| review_duplicates | scoped candidate references |
| revise | expectedVersion and source quote version |
| revoke | authorized session ID or all own sessions |
| revoke_sessions | path id and session selection |
| transfer | expectedVersion, source and destination IDs |
| transfer_pipeline | expectedVersion, target pipeline and stage |
| update | expectedVersion and editable domain fields |
| update_preferences | expectedVersion, locale, theme and timezone |
| use | bounded query and allowed resource types |
| view | normalized collection query or singleton context |
| view_activity | path id and cursor |
| view_analytics | authorized period, dimensions and currency |
| view_audit | scoped audit query |
| view_contacts | path id and collection query |
| view_conversion_history | path id and cursor |
| view_deals | path id and collection query |
| view_details | path id |
| view_effective | authorized subject reference |
| view_financial | authorized period and currency |
| view_history | scoped cursor and target where applicable |
| view_performance | path id and date range |
| view_revenue | path id, period and currency |
| view_security | authorized security audit query |
| view_timeline | path id and cursor |
| view_versions | path id and cursor |

## Counts

206 operations, 192 HTTP proposals, 14 provider, disabled or internal policies, 253 feature mappings. HTTP detail reads may share a collection permission.
