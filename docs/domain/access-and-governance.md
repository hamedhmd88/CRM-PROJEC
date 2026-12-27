# Data access and governance

## Source ownership and reporting

Current-state metrics read current eligible records. Cohort metrics identify the entry window and observation cutoff. Lifecycle metrics use attributed transitions and deduplicate reopened records according to the metric definition. Unknown amounts and timestamps are excluded with coverage disclosed. A zero denominator yields unavailable. Weighted pipeline uses Open Deal amount multiplied by effective probability divided by 100. Won Deal, accepted Quote, confirmed Order and completed Order values remain separate measures.

Geographic views use canonical country and optional finer location with provenance. Unknown geography is disclosed separately. Cross-currency aggregation requires an approved conversion policy. Display calendar and timezone affect presentation and explicit window boundaries. Date-only facts retain their original local dates.

## Access and integrity review

Read and write authority are independent. Ownership and assignment do not imply delegation. Scope is evaluated for the requested resource and action at the time of use. Sensitive grants remain ineffective until approved. Archived records and historical versions require current access. Bulk operations authorize each record and preserve independent outcomes.

## Grant evaluation

Users may hold multiple roles and team memberships. For each resource and action, combine the eligible record sets of active positive grants. Own, Assigned, Team and Organization scopes remain independent. None means no grant. No matching grant yields denial. An organization-wide view grant cannot expand a team-limited update grant. A primary team adds no access. Team managers require explicit management grants and eligible membership.

Delegated changes must remain within the actor's current delegation boundary. Protect system roles and the last effective recovery authority. Validate the resulting authority under concurrent changes. Role membership, team membership and resource ownership retain separate histories. Sensitive pending grants and unapproved role combinations confer no authority.

Import initially supports Contacts. Mapping and preview bind to the source version. Unsafe content and unsupported formats are refused. Duplicate candidates do not authorize overwrite. Export requires an eligible resource, format and field allowlist, with current authority checked again at retrieval. CSV and spreadsheet output must neutralize executable cell content.

## Authorization

Every operation checks current authenticated identity, active account, action grant and applicable record scope on the server. Ownership, assignment, team membership and links are independent. Pending sensitive grants confer no access. Delegation remains within current administrator authority. Historical access and export require separate permission. Denials reveal no hidden record identities or counts.

| Access pattern | Source of truth | Required boundary |
|---|---|---|
| Lists and detail | Owning resource and current grants | Filter before paging and counting |
| Related records | Explicit links | Authorize each target |
| Duplicate review | Eligible candidate identities | Never reveal hidden matches |
| Ownership transfer | Responsibility history and eligible users | Source and destination authority |
| User sessions | Session and current user state | Only eligible sessions |
| Role inspection | Role grants and assignments | Current scope and delegation |
| Timeline | Activity and authorized links | Filter each source and target |
| Historical documents | Issued version snapshots | Independent historical export |
| Dashboard and reports | Metric definitions and source facts | Filter before aggregation |
| Global search | Authorized resource facts | Recheck result visibility |
| Notifications | Recipient and current target | Recipient isolation and target recheck |
| Audit | AuditRecord | Allowlisted fields and privileged access |
| Custom values | Definition version and resource | Resource and field authorization |
| Files | Parent, validation and security state | No download before validation |
| Import | Per-row outcome | Current create or overwrite authority |
| Export | Request and current source scope | Recheck at generation and retrieval |

## Classification and history

Credentials and recovery secrets are restricted and excluded from logs and audit. Identity, contact details, notes and files are personal or confidential. Commercial amounts and customer snapshots are confidential business data. Role grants and security events require restricted administration. Audit changes use explicit allowlists and redaction. Retention and anonymization await OQ-043. Historical access follows current authority. No tamper-proof storage claim is made.

## Derived values and localization

Effective score uses the active override or current calculated score. Effective probability uses the stage-entry value or active override. Forecasts use eligible Open Deals, probability and currency. Metrics define population, observation cutoff, time basis, denominator and unknown coverage. Zero denominators yield unavailable values. Avoid double-counting Deal, Quote and Order as independent revenue. Group incompatible currencies separately. Geographic aggregation uses authorized canonical geography and discloses missing data. Reports revalidate allowlisted datasets and fields on execution.

Canonical identifiers, dates and currency codes remain locale-independent. English and Persian labels and display formats are presentation preferences. Preserve RTL/LTR isolation for identifiers. Mandatory policy precedes user preference, then organization default. Missing preference inherits the current default.

## Custom fields and files

Definitions have stable identity and versions. Typed values retain their definition version. Validate required fields and options against the active definition. Type changes require explicit compatibility review and migration, without silent truncation. Typed tables, flexible values and EAV have differing validation and query tradeoffs. Physical representation remains open. Files retain metadata, parent and upload actor. Validate type, size and security state before access. Orphans remain inaccessible pending approved handling. Storage and scanning remain technical decisions.
