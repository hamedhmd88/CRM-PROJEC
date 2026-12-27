# Domain context and conceptual model

## Domain responsibilities

| Domain | Authoritative concepts | External consumption |
|---|---|---|
| Organization and Access | Account, session, role, grant, team and delegation | All domains consume current authorization and eligible identities. |
| Customer Management | Contact, Company, classification, notes and customer links | Sales and Commercial reference customer identities. |
| Sales Lifecycle | Lead, conversion, Deal, Pipeline and Stage | Commercial references Deals. Intelligence reads sales facts. |
| Commercial Management | Catalog, dated prices, Quote versions and Orders | Intelligence reads authorized commercial values. |
| Productivity and Collaboration | Task, Activity, recurrence, reminder and calendar context | Customer and sales timelines project authorized work links. |
| Sales Intelligence | Metric definitions, dashboard layout and saved report configuration | Reads authorized facts from owning domains. |
| Notifications and Auditability | Recipient notices and attributed audit events | Consumes business outcomes and security events. |
| Settings and Global Utilities | Policy, preferences, custom definitions and import/export operations | Delegates domain mutations and access checks to their owners. |

These are logical ownership boundaries. They do not establish deployment boundaries. File metadata is shared through the customer model and used by profiles and import. Calendar events refer to their source when representing a Task or Meeting. Standalone events retain their own identity.

The eight domains share one CRM organization. Each owns its records and lifecycle. Cross-domain references preserve identity and require independent authorization. The diagrams show logical associations only.

## Context map

```mermaid
flowchart LR
  Access[Organization and Access]
  Customer[Customer Management]
  Sales[Sales Lifecycle]
  Commercial[Commercial Management]
  Work[Productivity and Collaboration]
  Intel[Sales Intelligence]
  Audit[Notifications and Auditability]
  Settings[Settings and Global Utilities]
  Access --> Customer
  Access --> Sales
  Access --> Commercial
  Customer --> Sales
  Customer --> Commercial
  Sales --> Commercial
  Work --> Customer
  Work --> Sales
  Intel --> Sales
  Intel --> Commercial
  Audit --> Access
  Settings --> Access
```

Arrows indicate consumption of identity, policy or business facts. Access and audit services apply across domains. Settings consume owning-domain configuration rather than duplicating it.

## Organization and Access

```mermaid
erDiagram
    Team o|--o{ User : primaryTeam
    User ||--o| UserProfile : user
    FileReference o|--o{ UserProfile : avatar
    User ||--o{ Invitation : issuer
    User o|--o{ Invitation : acceptedUser
    User ||--|| AuthenticationIdentity : user
    User ||--o{ RecoveryCredential : user
    User ||--o{ Session : user
    Organization ||--|{ Team : organization
    User ||--o{ TeamMembership : user
    Team ||--o{ TeamMembership : team
    User o|--o{ Team : manager
    Organization ||--|{ Role : organization
    User ||--o{ RoleAssignment : user
    Role ||--o{ RoleAssignment : role
    Team o|--o{ RoleAssignment : team
    User ||--o{ RoleAssignment : actor
    Role ||--o{ PermissionGrant : role
    Permission ||--o{ PermissionGrant : permission
    User ||--o{ DelegationBoundary : administrator
```

## Customer Management

```mermaid
erDiagram
    User ||--o{ Contact : owner
    User o|--o{ Contact : assignee
    Team o|--o{ Contact : team
    User ||--o{ Company : owner
    User o|--o{ Company : assignee
    Industry o|--o{ Company : industry
    Contact ||--o{ ContactCompanyLink : contact
    Company ||--o{ ContactCompanyLink : company
    User ||--o{ ResponsibilityHistory : actor
    Tag ||--o{ TagAssignment : tag
    User ||--o{ Segment : owner
    Segment ||--o{ SegmentMembership : segment
    User ||--o{ Note : author
    Note ||--|{ NoteVersion : note
    User ||--o{ NoteVersion : editor
    User ||--o{ FileReference : uploader
```

## Sales Lifecycle

```mermaid
erDiagram
    User ||--o{ Lead : owner
    User o|--o{ Lead : assignee
    Team o|--o{ Lead : team
    User ||--o{ ScoringConfiguration : author
    Lead ||--o{ ScoreAssessment : lead
    ScoringConfiguration ||--o{ ScoreAssessment : configuration
    Lead ||--o{ ScoreOverride : lead
    User ||--o{ ScoreOverride : actor
    Lead ||--o| LeadConversion : lead
    Contact ||--o{ LeadConversion : contact
    Company o|--o{ LeadConversion : company
    Deal o|--o{ LeadConversion : deal
    User ||--o{ LeadConversion : actor
    User ||--o{ Deal : owner
    User o|--o{ Deal : assignee
    Pipeline ||--o{ Deal : pipeline
    Stage ||--o{ Deal : stage
    Deal ||--o{ DealContact : deal
    Contact ||--o{ DealContact : contact
    Deal ||--o{ DealCompany : deal
    Company ||--o{ DealCompany : company
    Team o{--o{ Pipeline : team
    Pipeline ||--|{ Stage : pipeline
    Deal ||--o{ DealTransition : deal
    Stage o|--o{ DealTransition : fromStage
    Stage ||--o{ DealTransition : toStage
    User ||--o{ DealTransition : actor
    Deal ||--o{ ProbabilityOverride : deal
    User ||--o{ ProbabilityOverride : actor
    Deal ||--o{ DealCatalogReference : deal
    CatalogItem ||--o{ DealCatalogReference : item
    Lead ||--o{ LeadHistory : lead
    User ||--o{ LeadHistory : actor
```

## Commercial Management

```mermaid
erDiagram
    CatalogCategory o|--o{ CatalogItem : category
    CatalogItem ||--o{ PriceEntry : item
    PriceList o|--o{ PriceEntry : list
    User ||--o{ Quote : owner
    Deal o|--o{ Quote : deal
    Contact o|--o{ Quote : contact
    Company o|--o{ Quote : company
    Quote ||--|{ QuoteVersion : quote
    QuoteVersion ||--|{ QuoteLine : version
    CatalogItem ||--o{ QuoteLine : item
    QuoteVersion ||--o{ QuoteDecision : version
    User ||--o{ QuoteDecision : actor
    Quote ||--o| Order : sourceQuote
    QuoteVersion ||--o| Order : sourceVersion
    User ||--o{ Order : owner
    Order ||--|{ OrderLine : order
    QuoteLine ||--o{ OrderLine : sourceLine
    Order ||--o{ OrderHistory : order
    User ||--o{ OrderHistory : actor
```

## Productivity and Collaboration

```mermaid
erDiagram
    User ||--o{ Task : owner
    User o|--o{ Task : assignee
    Team o|--o{ Task : team
    User ||--o{ Activity : actor
    Activity ||--o{ ActivityLink : activity
    Task o|--o| RecurrenceSeries : task
    Activity o|--o| RecurrenceSeries : activity
    RecurrenceSeries ||--o{ OccurrenceException : series
    Task o|--o{ Reminder : task
    Activity o|--o{ Reminder : activity
    User ||--o{ Reminder : recipient
    Task ||--o{ TaskHistory : task
    User ||--o{ TaskHistory : actor
    Task ||--o{ TaskLink : task
    Task o|--o| CalendarEvent : task
    Activity o|--o| CalendarEvent : activity
    User ||--o{ CalendarEvent : owner
```

## Sales Intelligence

```mermaid
erDiagram
    User ||--o| DashboardLayout : user
    DashboardLayout ||--o{ WidgetInstance : layout
    User ||--o{ SavedReport : owner
```

## Notifications and Auditability

```mermaid
erDiagram
    User ||--o{ Notification : recipient
    User ||--o{ NotificationPreference : user
```

## Settings and Global Utilities

```mermaid
erDiagram
    Organization ||--|{ OrganizationPolicy : organization
    User ||--o{ UserPreference : user
    CustomFieldDefinition ||--|{ CustomFieldVersion : definition
    CustomFieldVersion ||--o{ CustomFieldValue : definitionVersion
    User ||--o{ Favorite : user
    User ||--o{ RecentView : user
    User ||--o{ ImportJob : actor
    FileReference o|--o{ ImportJob : file
    ImportJob ||--o{ ImportRowOutcome : job
    User ||--o{ ExportRequest : actor
```

## Lead conversion

```mermaid
erDiagram
    Lead ||--o| LeadConversion : lead
    Contact ||--o{ LeadConversion : contact
    Company o|--o{ LeadConversion : company
    Deal o|--o{ LeadConversion : deal
    User ||--o{ LeadConversion : actor
```

## Deal progression

```mermaid
erDiagram
    Pipeline ||--o{ Deal : pipeline
    Stage ||--o{ Deal : stage
    Pipeline ||--|{ Stage : pipeline
    Deal ||--o{ DealTransition : deal
    Stage o|--o{ DealTransition : fromStage
    Stage ||--o{ DealTransition : toStage
    Deal ||--o{ ProbabilityOverride : deal
```

## Quote to Order

```mermaid
erDiagram
    Quote ||--|{ QuoteVersion : quote
    QuoteVersion ||--|{ QuoteLine : version
    QuoteVersion ||--o{ QuoteDecision : version
    Quote ||--o| Order : sourceQuote
    QuoteVersion ||--o| Order : sourceVersion
    Order ||--|{ OrderLine : order
    QuoteLine ||--o{ OrderLine : sourceLine
```

## Recurrence

```mermaid
erDiagram
    Task o|--o| RecurrenceSeries : task
    Activity o|--o| RecurrenceSeries : activity
    RecurrenceSeries ||--o{ OccurrenceException : series
    Task o|--o{ Reminder : task
    Activity o|--o{ Reminder : activity
    Task o|--o| CalendarEvent : task
    Activity o|--o| CalendarEvent : activity
```

## Authorization

```mermaid
erDiagram
    User ||--o{ TeamMembership : user
    Team ||--o{ TeamMembership : team
    User ||--o{ RoleAssignment : user
    Role ||--o{ RoleAssignment : role
    Team o|--o{ RoleAssignment : team
    User ||--o{ RoleAssignment : actor
    Role ||--o{ PermissionGrant : role
    Permission ||--o{ PermissionGrant : permission
```
