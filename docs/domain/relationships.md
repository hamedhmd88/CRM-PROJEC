# Relationship and cardinality catalog

Each row names the referencing business side and the referenced side. Counts read as targets per source and sources per target respectively. These are logical associations and do not prescribe foreign-key direction. Join entities retain their own lifecycle. Typed resource references are described below.

For every row, the source owns the association lifecycle. Preserve historical references on archive, restrict deletion of referenced records and check current access independently for both resources. Removing a current link preserves required history. Business exceptions appear in the owning invariant. The cited business rule and invariant apply in both directions.

| ID | Source and association | Target | Targets per source | Sources per target | Rule |
|---|---|---|---|---|---|
| RELN-001 | User.primaryTeam | Team | 0..1 | 0..* | INV-002 / BR-005 |
| RELN-002 | UserProfile.user | User | 1 | 0..1 | INV-002 / BR-005 |
| RELN-003 | UserProfile.avatar | FileReference | 0..1 | 0..* | INV-002 / BR-005 |
| RELN-004 | Invitation.issuer | User | 1 | 0..* | INV-002 / BR-005 |
| RELN-005 | Invitation.acceptedUser | User | 0..1 | 0..* | INV-002 / BR-005 |
| RELN-006 | AuthenticationIdentity.user | User | 1 | 1 | INV-002 / BR-005 |
| RELN-007 | RecoveryCredential.user | User | 1 | 0..* | INV-002 / BR-005 |
| RELN-008 | Session.user | User | 1 | 0..* | INV-002 / BR-005 |
| RELN-009 | Team.organization | Organization | 1 | 1..* | INV-004 / BR-003 |
| RELN-010 | TeamMembership.user | User | 1 | 0..* | INV-004 / BR-003 |
| RELN-011 | TeamMembership.team | Team | 1 | 0..* | INV-004 / BR-003 |
| RELN-012 | Role.organization | Organization | 1 | 1..* | INV-003 / BR-004 |
| RELN-013 | RoleAssignment.user | User | 1 | 0..* | INV-003 / BR-004 |
| RELN-014 | RoleAssignment.role | Role | 1 | 0..* | INV-003 / BR-004 |
| RELN-015 | RoleAssignment.team | Team | 0..1 | 0..* | INV-003 / BR-004 |
| RELN-016 | RoleAssignment.actor | User | 1 | 0..* | INV-003 / BR-004 |
| RELN-017 | PermissionGrant.role | Role | 1 | 0..* | INV-003 / BR-004 |
| RELN-018 | PermissionGrant.permission | Permission | 1 | 0..* | INV-003 / BR-004 |
| RELN-019 | DelegationBoundary.administrator | User | 1 | 0..* | INV-003 / BR-004 |
| RELN-020 | Contact.owner | User | 1 | 0..* | INV-005 / BR-027 |
| RELN-021 | Contact.assignee | User | 0..1 | 0..* | INV-005 / BR-027 |
| RELN-022 | Contact.team | Team | 0..1 | 0..* | INV-005 / BR-027 |
| RELN-023 | Company.owner | User | 1 | 0..* | INV-005 / BR-027 |
| RELN-024 | Company.assignee | User | 0..1 | 0..* | INV-005 / BR-027 |
| RELN-025 | Company.industry | Industry | 0..1 | 0..* | INV-005 / BR-027 |
| RELN-026 | ContactCompanyLink.contact | Contact | 1 | 0..* | INV-005 / BR-027 |
| RELN-027 | ContactCompanyLink.company | Company | 1 | 0..* | INV-005 / BR-027 |
| RELN-028 | ResponsibilityHistory.actor | User | 1 | 0..* | INV-006 / BR-028 |
| RELN-029 | TagAssignment.tag | Tag | 1 | 0..* | INV-007 / BR-032 |
| RELN-030 | Segment.owner | User | 1 | 0..* | INV-007 / BR-032 |
| RELN-031 | SegmentMembership.segment | Segment | 1 | 0..* | INV-007 / BR-032 |
| RELN-032 | Note.author | User | 1 | 0..* | INV-008 / BR-033 |
| RELN-033 | NoteVersion.note | Note | 1 | 1..* | INV-008 / BR-033 |
| RELN-034 | NoteVersion.editor | User | 1 | 0..* | INV-008 / BR-033 |
| RELN-035 | FileReference.uploader | User | 1 | 0..* | INV-008 / BR-033 |
| RELN-036 | Lead.owner | User | 1 | 0..* | INV-009 / BR-044 |
| RELN-037 | Lead.assignee | User | 0..1 | 0..* | INV-009 / BR-044 |
| RELN-038 | Lead.team | Team | 0..1 | 0..* | INV-009 / BR-044 |
| RELN-039 | ScoringConfiguration.author | User | 1 | 0..* | INV-010 / BR-045 |
| RELN-040 | ScoreAssessment.lead | Lead | 1 | 0..* | INV-010 / BR-045 |
| RELN-041 | ScoreAssessment.configuration | ScoringConfiguration | 1 | 0..* | INV-010 / BR-045 |
| RELN-042 | ScoreOverride.lead | Lead | 1 | 0..* | INV-010 / BR-045 |
| RELN-043 | ScoreOverride.actor | User | 1 | 0..* | INV-010 / BR-045 |
| RELN-044 | LeadConversion.lead | Lead | 1 | 0..1 | INV-011 / BR-047 |
| RELN-045 | LeadConversion.contact | Contact | 1 | 0..* | INV-011 / BR-047 |
| RELN-046 | LeadConversion.company | Company | 0..1 | 0..* | INV-011 / BR-047 |
| RELN-047 | LeadConversion.deal | Deal | 0..1 | 0..* | INV-011 / BR-047 |
| RELN-048 | LeadConversion.actor | User | 1 | 0..* | INV-011 / BR-047 |
| RELN-049 | Deal.owner | User | 1 | 0..* | INV-012 / BR-054 |
| RELN-050 | Deal.assignee | User | 0..1 | 0..* | INV-012 / BR-054 |
| RELN-051 | Deal.pipeline | Pipeline | 1 | 0..* | INV-012 / BR-054 |
| RELN-052 | Deal.stage | Stage | 1 | 0..* | INV-012 / BR-054 |
| RELN-053 | DealContact.deal | Deal | 1 | 0..* | INV-012 / BR-054 |
| RELN-054 | DealContact.contact | Contact | 1 | 0..* | INV-012 / BR-054 |
| RELN-055 | DealCompany.deal | Deal | 1 | 0..* | INV-012 / BR-054 |
| RELN-056 | DealCompany.company | Company | 1 | 0..* | INV-012 / BR-054 |
| RELN-057 | Pipeline.team | Team | 0..* | 0..* | INV-013 / BR-059 |
| RELN-058 | Stage.pipeline | Pipeline | 1 | 1..* | INV-013 / BR-059 |
| RELN-059 | DealTransition.deal | Deal | 1 | 0..* | INV-014 / BR-060 |
| RELN-060 | DealTransition.fromStage | Stage | 0..1 | 0..* | INV-014 / BR-060 |
| RELN-061 | DealTransition.toStage | Stage | 1 | 0..* | INV-014 / BR-060 |
| RELN-062 | DealTransition.actor | User | 1 | 0..* | INV-014 / BR-060 |
| RELN-063 | ProbabilityOverride.deal | Deal | 1 | 0..* | INV-014 / BR-060 |
| RELN-064 | ProbabilityOverride.actor | User | 1 | 0..* | INV-014 / BR-060 |
| RELN-065 | DealCatalogReference.deal | Deal | 1 | 0..* | INV-014 / BR-060 |
| RELN-066 | DealCatalogReference.item | CatalogItem | 1 | 0..* | INV-014 / BR-060 |
| RELN-067 | LeadHistory.lead | Lead | 1 | 0..* | INV-009 / BR-044 |
| RELN-068 | LeadHistory.actor | User | 1 | 0..* | INV-009 / BR-044 |
| RELN-069 | CatalogItem.category | CatalogCategory | 0..1 | 0..* | INV-015 / BR-068 |
| RELN-070 | PriceEntry.item | CatalogItem | 1 | 0..* | INV-015 / BR-068 |
| RELN-071 | PriceEntry.list | PriceList | 0..1 | 0..* | INV-015 / BR-068 |
| RELN-072 | Quote.owner | User | 1 | 0..* | INV-017 / BR-079 |
| RELN-073 | Quote.deal | Deal | 0..1 | 0..* | INV-017 / BR-079 |
| RELN-074 | Quote.contact | Contact | 0..1 | 0..* | INV-017 / BR-079 |
| RELN-075 | Quote.company | Company | 0..1 | 0..* | INV-017 / BR-079 |
| RELN-076 | QuoteVersion.quote | Quote | 1 | 1..* | INV-017 / BR-079 |
| RELN-077 | QuoteLine.version | QuoteVersion | 1 | 1..* | INV-017 / BR-079 |
| RELN-078 | QuoteLine.item | CatalogItem | 1 | 0..* | INV-017 / BR-079 |
| RELN-079 | QuoteDecision.version | QuoteVersion | 1 | 0..* | INV-017 / BR-079 |
| RELN-080 | QuoteDecision.actor | User | 1 | 0..* | INV-017 / BR-079 |
| RELN-081 | Order.sourceQuote | Quote | 1 | 0..1 | INV-018 / BR-084 |
| RELN-082 | Order.sourceVersion | QuoteVersion | 1 | 0..1 | INV-018 / BR-084 |
| RELN-083 | Order.owner | User | 1 | 0..* | INV-018 / BR-084 |
| RELN-084 | OrderLine.order | Order | 1 | 1..* | INV-018 / BR-084 |
| RELN-085 | OrderLine.sourceLine | QuoteLine | 1 | 0..* | INV-018 / BR-084 |
| RELN-086 | OrderHistory.order | Order | 1 | 0..* | INV-018 / BR-084 |
| RELN-087 | OrderHistory.actor | User | 1 | 0..* | INV-018 / BR-084 |
| RELN-088 | Task.owner | User | 1 | 0..* | INV-019 / BR-095 |
| RELN-089 | Task.assignee | User | 0..1 | 0..* | INV-019 / BR-095 |
| RELN-090 | Task.team | Team | 0..1 | 0..* | INV-019 / BR-095 |
| RELN-091 | Activity.actor | User | 1 | 0..* | INV-020 / BR-098 |
| RELN-092 | ActivityLink.activity | Activity | 1 | 0..* | INV-020 / BR-098 |
| RELN-093 | RecurrenceSeries.task | Task | 0..1 | 0..1 | INV-021 / BR-096 |
| RELN-094 | RecurrenceSeries.activity | Activity | 0..1 | 0..1 | INV-021 / BR-096 |
| RELN-095 | OccurrenceException.series | RecurrenceSeries | 1 | 0..* | INV-021 / BR-096 |
| RELN-096 | Reminder.task | Task | 0..1 | 0..* | INV-021 / BR-096 |
| RELN-097 | Reminder.activity | Activity | 0..1 | 0..* | INV-021 / BR-096 |
| RELN-098 | Reminder.recipient | User | 1 | 0..* | INV-021 / BR-096 |
| RELN-099 | TaskHistory.task | Task | 1 | 0..* | INV-019 / BR-095 |
| RELN-100 | TaskHistory.actor | User | 1 | 0..* | INV-019 / BR-095 |
| RELN-101 | TaskLink.task | Task | 1 | 0..* | INV-022 / BR-097 |
| RELN-102 | CalendarEvent.task | Task | 0..1 | 0..1 | INV-022 / BR-097 |
| RELN-103 | CalendarEvent.activity | Activity | 0..1 | 0..1 | INV-022 / BR-097 |
| RELN-104 | CalendarEvent.owner | User | 1 | 0..* | INV-022 / BR-097 |
| RELN-105 | DashboardLayout.user | User | 1 | 0..1 | INV-023 / BR-101 |
| RELN-106 | WidgetInstance.layout | DashboardLayout | 1 | 0..* | INV-023 / BR-101 |
| RELN-107 | SavedReport.owner | User | 1 | 0..* | INV-024 / BR-102 |
| RELN-108 | Notification.recipient | User | 1 | 0..* | INV-025 / BR-103 |
| RELN-109 | NotificationPreference.user | User | 1 | 0..* | INV-025 / BR-103 |
| RELN-110 | OrganizationPolicy.organization | Organization | 1 | 1..* | INV-001 / BR-001 |
| RELN-111 | UserPreference.user | User | 1 | 0..* | INV-027 / BR-107 |
| RELN-112 | CustomFieldVersion.definition | CustomFieldDefinition | 1 | 1..* | INV-028 / BR-108 |
| RELN-113 | CustomFieldValue.definitionVersion | CustomFieldVersion | 1 | 0..* | INV-028 / BR-108 |
| RELN-114 | Favorite.user | User | 1 | 0..* | INV-029 / BR-109 |
| RELN-115 | RecentView.user | User | 1 | 0..* | INV-029 / BR-109 |
| RELN-116 | ImportJob.actor | User | 1 | 0..* | INV-030 / BR-110 |
| RELN-117 | ImportJob.file | FileReference | 0..1 | 0..* | INV-030 / BR-110 |
| RELN-118 | ImportRowOutcome.job | ImportJob | 1 | 0..* | INV-030 / BR-110 |
| RELN-119 | ExportRequest.actor | User | 1 | 0..* | INV-030 / BR-110 |
| RELN-120 | Team.manager | User | 0..1 | 0..* | INV-004 / BR-015 |

## Typed references

ResourceRef, CustomerRef, UserRef, ActorRef, EventRef and FileRef identify a permitted target kind and stable identity. A typed reference is never permission. Resolve the kind against an allowlist and recheck access. Notes, tags and segments accept eligible customer kinds. Task and activity links accept eligible CRM kinds. File parents include eligible records and profiles. Audit actors may represent system actions. Missing or inaccessible targets must not reveal their existence. Historical references retain identity and attribution after archival. Polymorphic references are logical associations outside the numbered direct-reference count.

## Cross-record constraints

Contact–Company, Deal–Contact, Deal–Company, tags and segments use explicit link identities. Current membership is distinct from historical intervals. Deal customer links jointly require at least one valid target. A recurrence has exactly one source. A Quote and its source version must agree on an Order. A Stage must belong to the Deal Pipeline. These constraints supplement individual cardinalities.
