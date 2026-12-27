# Physical mapping proposal

Each row proposes a physical representation for a logical identity. Names are conceptual. Every persistent table has an opaque UUID primary key unless a one-to-one provider mapping or composite association key is justified. Foreign keys restrict deletion by default. Required references are non-null, optional references nullable. The [relationship catalog](../domain/relationships.md) supplies cardinality and the [invariants](../domain/data-integrity-and-lifecycle.md) supply cross-row rules. Reference columns below use the association name and target identity. Many-to-many links require an association table or existing link entity. Review physical duplication before migration.

| Logical identity | Proposed table | Direct reference columns | Integrity source |
|---|---|---|---|
| ENT-001 Organization | organization | See typed links or attributes | INV-001 |
| ENT-002 User | crm_user linked to auth_user (provider adapter) | primary_team_id → team (0..1) | INV-002 |
| ENT-003 UserProfile | user_profile | user_id → crm_user (1); avatar_id → file_reference (0..1) | INV-002 |
| ENT-004 Invitation | invitation | issuer_id → crm_user (1); accepted_user_id → crm_user (0..1) | INV-002 |
| ENT-005 AuthenticationIdentity | auth_account (provider adapter) | user_id → auth_user (1) | INV-002 |
| ENT-006 RecoveryCredential | auth_verification (provider adapter) | provider identifier mapping to auth_user | INV-002 |
| ENT-007 Session | auth_session (provider adapter) | user_id → auth_user (1) | INV-002 |
| ENT-008 Team | team | organization_id → organization (1); manager_id → crm_user (0..1) | INV-004 |
| ENT-009 TeamMembership | team_membership | user_id → crm_user (1); team_id → team (1) | INV-004 |
| ENT-010 Role | role | organization_id → organization (1) | INV-003 |
| ENT-011 Permission | permission | See typed links or attributes | INV-003 |
| ENT-012 RoleAssignment | role_assignment | user_id → crm_user (1); role_id → role (1); team_id → team (0..1); actor_id → crm_user (1) | INV-003 |
| ENT-013 PermissionGrant | permission_grant | role_id → role (1); permission_id → permission (1) | INV-003 |
| ENT-014 DelegationBoundary | delegation_boundary | administrator_id → crm_user (1) | INV-003 |
| ENT-015 Contact | contact | owner_id → crm_user (1); assignee_id → crm_user (0..1); team_id → team (0..1) | INV-005 |
| ENT-016 Company | company | owner_id → crm_user (1); assignee_id → crm_user (0..1); industry_id → industry (0..1) | INV-005 |
| ENT-017 ContactCompanyLink | contact_company_link | contact_id → contact (1); company_id → company (1) | INV-005 |
| ENT-018 ResponsibilityHistory | responsibility_history | actor_id → crm_user (1) | INV-006 |
| ENT-019 Industry | industry | See typed links or attributes | INV-007 |
| ENT-020 Tag | tag | See typed links or attributes | INV-007 |
| ENT-021 TagAssignment | tag_assignment | tag_id → tag (1) | INV-007 |
| ENT-022 Segment | segment | owner_id → crm_user (1) | INV-007 |
| ENT-023 SegmentMembership | segment_membership | segment_id → segment (1) | INV-007 |
| ENT-024 Note | note | author_id → crm_user (1) | INV-008 |
| ENT-025 NoteVersion | note_version | note_id → note (1); editor_id → crm_user (1) | INV-008 |
| ENT-026 FileReference | file_reference | uploader_id → crm_user (1) | INV-008 |
| ENT-027 Lead | lead | owner_id → crm_user (1); assignee_id → crm_user (0..1); team_id → team (0..1) | INV-009 |
| ENT-028 ScoringConfiguration | scoring_configuration | author_id → crm_user (1) | INV-010 |
| ENT-029 ScoreAssessment | score_assessment | lead_id → lead (1); configuration_id → scoring_configuration (1) | INV-010 |
| ENT-030 ScoreOverride | score_override | lead_id → lead (1); actor_id → crm_user (1) | INV-010 |
| ENT-031 LeadConversion | lead_conversion | lead_id → lead (1); contact_id → contact (1); company_id → company (0..1); deal_id → deal (0..1); actor_id → crm_user (1) | INV-011 |
| ENT-032 Deal | deal | owner_id → crm_user (1); assignee_id → crm_user (0..1); pipeline_id → pipeline (1); stage_id → stage (1) | INV-012 |
| ENT-033 DealContact | deal_contact | deal_id → deal (1); contact_id → contact (1) | INV-012 |
| ENT-034 DealCompany | deal_company | deal_id → deal (1); company_id → company (1) | INV-012 |
| ENT-035 Pipeline | pipeline | RELN-057 team via association | INV-013 |
| ENT-036 Stage | stage | pipeline_id → pipeline (1) | INV-013 |
| ENT-037 DealTransition | deal_transition | deal_id → deal (1); from_stage_id → stage (0..1); to_stage_id → stage (1); actor_id → crm_user (1) | INV-014 |
| ENT-038 ProbabilityOverride | probability_override | deal_id → deal (1); actor_id → crm_user (1) | INV-014 |
| ENT-039 DealCatalogReference | deal_catalog_reference | deal_id → deal (1); item_id → catalog_item (1) | INV-014 |
| ENT-040 LeadHistory | lead_history | lead_id → lead (1); actor_id → crm_user (1) | INV-009 |
| ENT-041 CatalogItem | catalog_item | category_id → catalog_category (0..1) | INV-015 |
| ENT-042 CatalogCategory | catalog_category | See typed links or attributes | INV-015 |
| ENT-043 PriceList | price_list | See typed links or attributes | INV-015 |
| ENT-044 PriceEntry | price_entry | item_id → catalog_item (1); list_id → price_list (0..1) | INV-015 |
| ENT-045 DiscountRule | discount_rule | See typed links or attributes | INV-016 |
| ENT-046 TaxRule | tax_rule | See typed links or attributes | INV-016 |
| ENT-047 Quote | quote | owner_id → crm_user (1); deal_id → deal (0..1); contact_id → contact (0..1); company_id → company (0..1) | INV-017 |
| ENT-048 QuoteVersion | quote_version | quote_id → quote (1) | INV-017 |
| ENT-049 QuoteLine | quote_line | version_id → quote_version (1); item_id → catalog_item (1) | INV-017 |
| ENT-050 QuoteDecision | quote_decision | version_id → quote_version (1); actor_id → crm_user (1) | INV-017 |
| ENT-051 Order | order | source_quote_id → quote (1); source_version_id → quote_version (1); owner_id → crm_user (1) | INV-018 |
| ENT-052 OrderLine | order_line | order_id → order (1); source_line_id → quote_line (1) | INV-018 |
| ENT-053 OrderHistory | order_history | order_id → order (1); actor_id → crm_user (1) | INV-018 |
| ENT-054 Task | task | owner_id → crm_user (1); assignee_id → crm_user (0..1); team_id → team (0..1) | INV-019 |
| ENT-055 Activity | activity | actor_id → crm_user (1) | INV-020 |
| ENT-056 ActivityLink | activity_link | activity_id → activity (1) | INV-020 |
| ENT-057 RecurrenceSeries | recurrence_series | task_id → task (0..1); activity_id → activity (0..1) | INV-021 |
| ENT-058 OccurrenceException | occurrence_exception | series_id → recurrence_series (1) | INV-021 |
| ENT-059 Reminder | reminder | task_id → task (0..1); activity_id → activity (0..1); recipient_id → crm_user (1) | INV-021 |
| ENT-060 TaskHistory | task_history | task_id → task (1); actor_id → crm_user (1) | INV-019 |
| ENT-061 TaskLink | task_link | task_id → task (1) | INV-022 |
| ENT-062 CalendarEvent | calendar_event | task_id → task (0..1); activity_id → activity (0..1); owner_id → crm_user (1) | INV-022 |
| ENT-063 DashboardLayout | dashboard_layout | user_id → crm_user (1) | INV-023 |
| ENT-064 WidgetInstance | widget_instance | layout_id → dashboard_layout (1) | INV-023 |
| ENT-065 SavedReport | saved_report | owner_id → crm_user (1) | INV-024 |
| ENT-066 MetricDefinition | metric_definition (reference data or versioned configuration) | See typed links or attributes | INV-024 |
| ENT-067 GeographicReference | geographic_reference (reference data or versioned configuration) | See typed links or attributes | INV-024 |
| ENT-068 Notification | notification | recipient_id → crm_user (1) | INV-025 |
| ENT-069 NotificationPreference | notification_preference | user_id → crm_user (1) | INV-025 |
| ENT-070 AuditRecord | audit_record | See typed links or attributes | INV-026 |
| ENT-071 OrganizationPolicy | organization_policy | organization_id → organization (1) | INV-001 |
| ENT-072 UserPreference | user_preference | user_id → crm_user (1) | INV-027 |
| ENT-073 CustomFieldDefinition | custom_field_definition | See typed links or attributes | INV-028 |
| ENT-074 CustomFieldVersion | custom_field_version | definition_id → custom_field_definition (1) | INV-028 |
| ENT-075 CustomFieldValue | custom_field_value | definition_version_id → custom_field_version (1) | INV-028 |
| ENT-076 Favorite | favorite | user_id → crm_user (1) | INV-029 |
| ENT-077 RecentView | recent_view | user_id → crm_user (1) | INV-029 |
| ENT-078 ImportJob | import_job | actor_id → crm_user (1); file_id → file_reference (0..1) | INV-030 |
| ENT-079 ImportRowOutcome | import_row_outcome | job_id → import_job (1) | INV-030 |
| ENT-080 ExportRequest | export_request | actor_id → crm_user (1) | INV-030 |

## Constraint and representation details

Use unique login comparison keys in the provider boundary and a unique CRM identity link. Unique team name and role key are organization-scoped. Role and membership effective intervals retain history. Enforce one active primary company link per contact with a partial unique index. Link tags and segments by unique target and definition. Notes have ordered versions. Typed resource references require an allowlisted resource type and owner validation, with explicit link tables where referential integrity demands them.

Lead conversion has a unique lead reference. Stage has a unique active pipeline position and a composite pipeline identity for validating deal membership. A deal requires at least one current contact or company link through a coordinated transaction. Retain transition and probability history. Catalog SKU is unique across item types. Price entries use effective dates and currency, with overlap checks under a coordinated write. Quote version number is unique within quote, line position within version, and accepted quote source within order. Validate source version membership. Order number is organization-unique. Issued version and order lines retain immutable exact numeric snapshots.

Series occurrence exceptions use a unique series and original occurrence key. Notifications use unique event and recipient. Custom field values use unique resource and definition version. Import outcomes use unique job and row number. Use database checks for nonnegative quantities and valid ranges where approved, with policy validation for lifecycle-dependent rules. Prisma support for partial indexes and checks must be verified; future reviewed SQL migrations may supply unsupported constraints. No executable schema or migration is generated.

## Detailed integrity proposals

The following column families refine the mapping. Types and nullability are proposals pending Phase 15 adapter validation. Numeric precision and scale require reviewed currency and quantity fixtures before migration.

| Table family | Proposed columns and constraints |
|---|---|
| crm_user | UUID PK, unique provider identity link, account state text with allowed values, created_at timestamptz, optional lockout_until timestamptz |
| role_assignment and permission_grant | UUID PK, required role and principal or permission references, scope and approval state, effective_from timestamptz and optional effective_until, validated interval |
| team_membership | Required team and user references, effective interval, uniqueness for current membership |
| contact_company_link | Required contact and company references, primary flag and interval, unique current pair and one current primary per contact |
| lead_conversion | Required unique lead reference, required contact and optional company and deal references, actor and committed timestamp |
| deal and stage | Deal version integer and required pipeline and stage references, composite stage membership check, unique active stage position within pipeline |
| quote_version and quote_line | Quote reference and unique version number, state and issued_at, line position unique within version, numeric quantities and amounts, immutable issued snapshots |
| order and order_line | Unique accepted quote reference, required source version and organization number, currency code, numeric totals and immutable line snapshots |
| occurrence_exception | Required series reference and original occurrence key, unique pair, optional effective local time and zone |
| notification | Required recipient and event identity, unique pair, created_at and optional read_at |
| audit_record | Actor kind and optional user reference, resource type and identity, action, outcome, timestamp, correlation and redacted payload |
| import_row_outcome | Required job reference and row number, unique pair, result and safe error code |
| outbox and job | Additional infrastructure representations with stable event or job identity, status, available_at, lease owner and expiry, attempt count and unique deduplication key |

Infrastructure tables supplement logical identities. Provider-managed tables and generated associations need a final count after adapter review. No executable schema is specified.
