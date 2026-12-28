# Backend specifications

## Execution boundary

The modular monolith owns eight domains as documented in [system and modules](system-and-modules.md). Route Handlers and Server Actions validate transport, resolve the session and call one application operation. Application services authorize the current actor, coordinate transactions and return safe DTOs. Domain policies enforce invariants. Data functions accept the transaction context and use Prisma only on the server. Infrastructure adapters own mail, private storage and worker delivery. Server Components call the same authorized reads directly. Client modules import only shared schemas and types.

## Contract profiles

Every inventory row inherits these profiles and the [transport conventions](api-contracts.md). Proposed route names require review alongside the owning permission. The permission registry retains its current approval status.

| Profile | Input | Result and checks |
| --- | --- | --- |
| collection | limit, cursor, sort, allowlisted typed filters | 200 items and page. Apply scope before filtering, counting and pagination. |
| detail / read | opaque id where present and typed query | 200 explicit projection. Check related fields separately. Conceal inaccessible records consistently. |
| create | domain create DTO | 201 resource and Location. Validate references and actor scope. |
| update | expectedVersion and allowlisted changes | 200 resource with incremented version. Conditional write or 409. |
| command | expectedVersion for mutable target, operation-specific inputs below, idempotency key for consequential commands | 200 result or 202 durable job. Recheck state and permission inside transaction. |
| identity | provider credentials or single-use token at trusted auth boundary | Provider-managed session or generic recovery acknowledgement. Never return credentials. |
| policy | trusted service input | Internal decision only. No public permission grant. |

## DTO boundaries

IDs are opaque strings. Versions are positive integers. Reject unexpected fields. Each write DTO is a narrow allowlist, with length and format limits resolved in the owning requirement. Never spread a request into Prisma data. Separate read projections from write DTOs. Validate related records independently.

| Domain | Input and output contract |
| --- | --- |
| Identity and access | Login uses identifier, password and remember preference. Invitations and reset consume a single-use token. User changes allow profile fields only. Role and team assignment use explicit IDs and current version. Return safe user, effective grants and scope projections. |
| Contacts and companies | Create accepts approved identity and contact fields with optional authorized company or owner references. Updates exclude lifecycle and grants. Association, classification, tags and ownership use separate commands. Return scoped summaries and version. |
| Leads and deals | Lead qualification records an explicit decision. Conversion includes authorized target references and expected version. Deal writes include value, currency and linked customer references. Stage movement supplies target stage and pipeline IDs. Return current state and transition identity. |
| Pipeline | Configure ordered stage IDs and validated defaults. Require one Won and one Lost and at least one Open stage. Reorder validates membership and version. |
| Commercial | Product pricing uses currency and effective dates. Quote lines identify product, quantity, price reference and authorized discount inputs. Compute totals server-side. Issue, revise, accept and convert use explicit commands and source version. Orders reference an accepted quote version. |
| Productivity | Task and calendar inputs include scoped related IDs, due or start/end instants, zone and recurrence rule where applicable. Occurrence edits identify the original occurrence and edit scope. |
| Intelligence | Query by authorized date range, dimensions and currency. Return metric identity, unit, period, observation time, scoped series and accessible labels. Layout changes carry version and allowed widget IDs and dimensions. |
| Notifications and audit | Read and mark only recipient notifications. Audit reads require independent permission and redaction. Return safe event summaries. |
| Settings and utilities | Preferences use allowlisted locale, theme and timezone values. Custom fields use definition versions. Import preview uses a scoped upload ID and column mapping. Export accepts an authorized dataset and filters. Jobs return scoped status and result references. |

## Authentication and authorization

Better Auth owns credential verification and provider sessions through a verified Prisma adapter. Disable public registration. CRM owns invitation eligibility, account status, role grants and data scope. Verify provider hooks, schema and cookie behavior in Phase 15. Invitation expiry is 72 hours and reset expiry 30 minutes. Successful reset revokes sessions. Idle 30 minutes, ordinary absolute 12 hours and remembered maximum 30 days are the architecture baseline. OQ-041 retains renewal, lockout and privileged reauthentication review.

Resolve current eligibility and effective grants at each protected operation. Enforce action, organization and eligible record scope in queries and writes. The current model is a single organization. Reject client-supplied scope authority. Protect the last eligible recovery administrator with coordinated writes. Recheck related IDs, field exposure and permission after changes. Deny by default. UI visibility is advisory.

## Transactions and recovery

Application commands own the transaction. Persist critical changes, audit and outbox intent atomically. Use conditional version updates and targeted locks for cross-record invariants. Use serializable isolation when predicate races require it and retry only bounded serialization or deadlock failures. Keep network and file I/O outside transactions.

Require an Idempotency-Key for consequential commands. Bind it to actor, operation and normalized request fingerprint. Persist the outcome and unique key in the transaction. Matching retries return the authorized stored outcome. Changed input returns 409. After a lost acknowledgement query the operation record before retrying. Unknown outcomes remain pending reconciliation. OQ-069 and OQ-089 govern final recovery and commercial coordination.

## Audit and observability

Record actor, action, resource identity, timestamp, request ID, outcome and approved redacted changes. Append records with restricted access. Never log passwords, tokens, cookies, file contents or full sensitive payloads. Use structured logs and correlation IDs across requests and jobs. Separate security telemetry from business audit records. Retain privacy policy gates under OQ-042.

## Jobs, notifications and streams

Persist outbox events with the command. A separate worker claims bounded batches with leases, records attempts and retries with backoff. Recover expired leases and deduplicate by logical event and recipient. Mark terminal failures for operator review. Notification reads recheck recipient and current resource access. SSE requires an authenticated scoped connection, heartbeat, bounded replay cursor and reconnect reconciliation. Recheck eligibility on reconnect and terminate on revocation. Poll authorized reads if streaming is unavailable.

## Files and transfers

Use private storage with opaque object IDs. Authorize upload, download and deletion independently. Quarantine uploads pending content validation and approved scanning. Reject mismatched media types and excessive sizes according to the policy approved under OQ-043. Never serve arbitrary paths or public storage URLs. Bind downloads to current authorization.

Imports validate mappings and rows in a preview, record per-row outcomes and deduplicate by job and row number. Confirm before writes. Recheck permissions per target and preserve partial results. Exports apply current scope and field filtering, queue large jobs, and authorize retrieval again. PDF rendering remains conditional on Persian font and pagination validation.

## Commercial and analytics

Use exact decimal arithmetic and canonical decimal strings. A document has one currency. Preserve issued price, customer, tax and discount snapshots. Allocate document discounts deterministically and reconcile line and document totals. Deal value, weighted pipeline, won value, quote value, order value and accounting revenue remain distinct. Never sum incompatible currencies without approved conversion. Quote acceptance and order creation coordinate source version and unique source identity. Tax jurisdiction remains OQ-090.

Analytics aggregate authorized facts with explicit metric, cohort, time zone, currency and date boundaries. Geographic flows require meaningful source and destination facts. Return chart-independent series and table alternatives. Persist dashboard layout per user with version checks and allowed widget constraints. Hidden widgets confer no data access.

## Serialization and caching

Use ISO 8601 UTC instants, YYYY-MM-DD civil dates, IANA zones and decimal strings with currency codes. Preserve identifiers, emails and enum values. Localize display in the client or export renderer. Validate Jalali conversion and ambiguous local times through a calendar adapter and explicit policy.

The installed app enables cacheComponents. Keep session, permission-scoped data and private responses request-time and use private, no-store HTTP responses. Cache public reference data only with explicit invalidation. Do not put actor-specific reads in shared cache scopes. Clear client caches on logout, identity, team or grant changes. Invalidate affected queries after confirmed mutations.

## Security and verification

Validate input and output allowlists. Enforce CSRF and trusted origins on cookie mutations, secure HttpOnly SameSite cookies in deployment, restrictive CORS and security headers. Use parameterized Prisma queries. Apply bounded requests and rate limits. Prevent object and function authorization bypass, mass assignment, XSS, enumeration and SSRF in adapters. Resolve threshold policy with security owners.

Use Vitest for pure policies and DTOs, real PostgreSQL for constraints and transaction races, and Playwright for authentication and protected flows. Test denied access, stale versions, duplicate requests, lost acknowledgements, worker crashes, file rejection and decimal rounding. Use synthetic isolated fixtures. See [quality plan](quality-and-validation.md).

## Frontend handoff

Typed Fetch clients map problem codes to localized feedback. TanStack Query keys include session scope and normalized parameters. Cancel stale requests, invalidate after confirmed writes and reconcile uncertain outcomes by operation ID. React Hook Form may use shared Zod schemas for feedback. DataTable uses server pagination, sorting and filters. Keep persistent errors, field errors and transient confirmations distinct. Preserve VR-03, both themes and English LTR and Persian RTL. No UI implementation is included.


## Command and workflow contracts

The following sequences inherit current session checks, scoped references, version checks, idempotency and redacted audit. Rejected commands leave state unchanged. A retry after an uncertain commit first resolves the stored operation. Notifications are emitted from committed outbox intent where the approved event policy requires them.

| Workflow | Preconditions and sequence | Atomic result and failure test |
| --- | --- | --- |
| Invitation | Authorized issuer creates expiring token; recipient supplies token and password; validate current invitation and eligibility | Consume token and activate once. Race two acceptances and reissue. |
| Login and session | Provider verifies credentials; CRM checks active account; issue rotated cookie; protected reads recheck eligibility | Reject suspended users and expired sessions. Test revocation and remembered limits. |
| Password recovery | Return generic acknowledgement; consume current single-use token and update credentials | Revoke existing sessions. Replayed token fails without account disclosure. |
| Suspension | Check status permission and last administrator invariant; lock coordination record | Suspend and revoke access together. Race against role removal. |
| Role changes | Validate assignable grants, scope and delegation; protect recovery administrator | Versioned assignment and audit commit together. Reject privilege escalation and stale versions. |
| Ownership transfer | Check source and destination scope and assignment permission | Update owner and history together. Reject inaccessible destination or stale record. |
| Lead conversion | Check qualified state and linked customer access; lock lead and validate target references | Create conversion, linked deal and history once. Unique source prevents duplicate conversion. |
| Stage movement | Validate active pipeline, target stage membership and current version | Record transition and applicable default probability. Reject stale or foreign stage. |
| Bulk Won or Lost | Authorize each explicit ID and validate reason and current version | Record per-item outcomes under a durable operation. Retry unresolved items only after reconciliation. |
| Quote issue | Validate lines, currency and permissions; calculate totals and snapshot terms | Freeze issued version and audit. Reject invalid prices and rounding mismatch. |
| Quote revision | Check eligible state and source version; copy snapshot into a new draft version | Preserve issued history. Race competing revisions. |
| Quote acceptance | Validate current issued version and authorized acceptance evidence | Record acceptance once. Reject stale or expired source. |
| Order creation | Lock accepted source version, validate unique quote source and snapshots | Create one order with source and audit. Race two requests and lose acknowledgement. |
| Order cancellation | Check allowed state and reason with current version | Record cancellation and history. Reject completed or stale transitions per policy. |
| Recurrence | Resolve original occurrence identity and requested edit scope | Write exception or series change with version. Test DST and duplicate processing. |
| Import | Validate private upload, mapping and preview; recheck target permissions on confirmation | Persist row outcomes with unique job and row identity. Report partial failure and resume safely. |
| Export | Validate dataset, filters and field permissions; enqueue scoped job | Generate private artifact and reauthorize download. Test revoked access and expired artifact. |
| Notification | Claim outbox event with lease; resolve eligible recipient and deduplicate | Persist recipient notification once. Replay after worker crash and reject revoked access. |

Acceptance tests for each row cover success, denial, invalid input, stale state, duplicate execution and interrupted acknowledgement where applicable. Audit events identify the operation and affected resource without sensitive payloads. Outbox events carry stable event IDs and minimal references. The owning requirements and [invariants](../domain/data-integrity-and-lifecycle.md) determine allowed transitions.

## DTO and command detail

Use strict object schemas. Optional fields distinguish omission from explicit null. Create and patch schemas exclude server-generated identity, audit fields and calculated totals. Patch includes expectedVersion and at least one permitted change. Collection query profiles allow only resource-specific sort and filter fields. Bound text, arrays and upload size under the owning policy.

| Command family | Required input | Result |
| --- | --- | --- |
| Lifecycle | expectedVersion and approved reason where required | id, state, version |
| Assignment | expectedVersion, target user or team ID | id, authorized owner projection, version |
| Stage move | expectedVersion, pipelineId, stageId | id, stageId, effective probability, version |
| Conversion | expectedVersion, authorized target IDs or validated creation inputs | operationId, resulting resource IDs, version |
| Commercial | expectedVersion, source version where applicable, approved line inputs | document ID, version, currency, decimal totals |
| Bulk | bounded explicit IDs with versions and action inputs | operationId, per-item status and safe error code |
| Layout | expectedVersion, ordered widget IDs and bounded dimensions | validated layout and version |
| Import | upload ID, mapping, duplicate policy and preview reference | job ID, status and row outcomes |
| Export | dataset, allowlisted fields and normalized filters | job ID and scoped status URL |

## Error and test ownership

Use INVALID_INPUT for schema errors, ACCESS_DENIED or concealed NOT_FOUND for scope failure, VERSION_CONFLICT for stale writes and IDEMPOTENCY_CONFLICT for reused keys with changed input. RULE_VIOLATION identifies an invalid transition. Return safe field paths and codes for forms. Store server diagnostics privately under request ID. Retry only bounded transient failures.

Exercise PostgreSQL constraints and locks using separate connections and synchronized barriers. Isolate a database or schema per worker, seed synthetic deterministic fixtures and remove only test-owned data. Route integration tests verify status, content type, request ID, authorization and response projection. Browser tests cover protected flows and localized feedback. Test SSE reconnect, revocation and replay bounds. Map acceptance criteria through the [requirements matrix](../product/requirements/traceability-matrix.md).


## Decision gates

| Question | Class | Recommendation and approval |
| --- | --- | --- |
| OQ-041 | B, required for session enablement in Phase 15 | Security and Product Owner review renewal, lockout and privileged reauthentication. Keep approved lifetimes and deny sensitive actions without required assurance. Alternative policies require review. |
| OQ-042 | C, privacy remediation | Keep permanent deletion and anonymization disabled until Privacy and Product Owner approve retention and dependency policy. Archive remains scoped. |
| OQ-043 | C, attachment enablement | Security and Product Owner select categories, limits, scanning and retention. Start with a restricted reviewed set or defer uploads. |
| OQ-069 | B for recovery infrastructure, C for conversion and bulk | Technical Lead and Product Owner review unique operation records, bounded retries and reconciliation. Validate crash and race behavior on PostgreSQL. |
| OQ-089 | C, commercial coordination | Technical Lead and Product Owner review unique quote source and coordinated writes. Alternative mechanisms require equivalent concurrency evidence. |
| OQ-090 | C, tax-dependent workflows | Legal and Product Owner approve jurisdiction and effective-dated rates. Restrict tax applicability until reviewed. |

Permission registry entries and individual grants remain proposed where their source says so. Role assignment requires approved grants and explicit scope. Review pending grants before enabling each affected operation. No new product policy is approved by a route proposal.

## Operation input and response conventions

For create, require the domain's mandatory identity and owner fields and validate every referenced object. For example contact creation requires a nonempty display name and an eligible active owner. Company creation follows the same identity and owner requirement. Contact patch accepts only editable profile fields and expectedVersion. Ownership, lifecycle and relationship changes use distinct commands.

For commands, path identity identifies the target. Collection commands take explicit target IDs in the body. Return the updated authorized projection or a durable operation reference. Read projections omit restricted relations and counts. Use the owning FR, BR and INV records for allowed fields and transitions. The inventory is a proposed routing map. Final strict schemas and resource-specific query allowlists must be checked against those records before implementation.

Queries accept only resource-specific fields. Contact filters include permitted owner, company, team, geography, tag and segment. Sort by approved display name or stable timestamp with ID tie-breaker. Search normalizes comparison values while preserving original scripts. Reject unknown sort and filter fields. Bound bulk selection and file sizes under reviewed policy. Never turn a list selection into unbounded authority.

For high-impact command results include operationId, status and per-item outcomes when applicable. Distinguish rejected, committed, pending reconciliation and partial success. An operation status read checks current resource access. Expired or revoked access cannot retrieve an old result. A failed notification delivery does not reverse a committed business transaction.


## Phase 15 implementation handoff

1. Verify a compatible pinned dependency graph for Prisma, PostgreSQL, Better Auth, Zod and test tooling. Use local Docker Compose PostgreSQL and a mail sandbox where needed. Keep secrets in validated server environment configuration.
2. Establish migrations, constraints, client lifecycle and isolated synthetic seeds. Verify clean migration and rollback recovery procedures on disposable databases.
3. Implement shared validation, problem mapping, structured logging and request correlation. Add unit and route contract tests.
4. Integrate provider identity with CRM eligibility. Verify invitation-only access, session rotation, revocation and password recovery. Resolve OQ-041 before enabling sensitive session behavior.
5. Enforce grants and scope in trusted services. Test denied cross-scope access and last administrator races. Add audit and outbox persistence within transactions.
6. Verify version checks, unique operation records and lost-acknowledgement recovery under concurrent PostgreSQL connections. Resolve OQ-069 mechanisms before enabling dependent commands.
7. Deliver the first protected operation with contract, integration and browser smoke coverage. Leave attachment, tax and commercial coordination gates scoped to their features.

Acceptance requires reproducible installation and migrations, passing static and integration checks, negative authorization tests, session lifecycle evidence, transactional audit and safe recovery. No database or provider was started in Phase 13.

## Provider and stream details

The proposed provider mount is /api/auth/[...all]. Verify the pinned Better Auth handlers for email sign-in, sign-out, password change, reset request and reset completion, session listing and revocation. CRM invitation acceptance consumes its own single-use invitation and creates an eligible provider identity through the reviewed adapter. Do not expose public sign-up. Provider route details and cookie names depend on the selected version.

The session projection contains safe user ID, locale and effective capabilities. A stream event contains event ID, type and a minimal authorized reference. Use text/event-stream and a bounded Last-Event-ID replay window. On an expired cursor require a scoped refetch. Heartbeats carry no private payload. Revocation terminates the stream. Polling remains an authorized fallback.

Shared file operations resolve the parent type and ID, then apply its attachment permission and scope. The download checks the current parent permission and quarantine state. The operation-status route checks the underlying operation's resource permissions, including export and import scopes. Its representative permission in the inventory does not grant access to other operation types.

## Phase 15 implementation checkpoint

The Node.js Route Handlers use Prisma with the PostgreSQL adapter and Better Auth email credentials. Provider signup is inaccessible over HTTP. CRM eligibility is checked when creating and using sessions. Session access uses a 30-minute idle limit and 12-hour absolute limit with refresh and remembered sessions disabled. Session projections and commands use private, no-store responses. Administrative commands serialize on the primary organization row, recheck current authority and session state, and persist the version, audit event and idempotency result atomically.

API-017 implements status changes, API-018 replaces role assignments and API-021 revokes all target sessions. API-S01 provides the safe session projection. INT-001/002, INT-004/005 and INT-007/008 use the restricted auth mount. Role changes require both users.assign_roles and roles.assign plus explicit delegation of affected grants. Protected accounts and self-modification are blocked. The local bootstrap requires explicit permission and delegation inputs. Fixed role names are seeded without grants.

Invitation activation and resend remain disabled pending an approved atomic identity and invitation lifecycle. Password recovery uses provider tokens with a 30-minute expiry and session revocation. Local email delivery is synchronous and has no durable outbox. The local common-password blocklist requires periodic maintenance and a deployment-specific compromised-password policy. Remember Me, session warning UI, custom role management and team management remain outside this implementation. OQ-041 and OQ-069 remain open for broader policy and operational recovery decisions. See [local development](../development/backend-local.md) for setup and integration details.

## Phase 15.1 hardening

Administrative changes hold the primary organization lock and verify at least one active credential-backed account retains effective recovery authority before commit. The conservative implemented authority requires organization grants and explicit delegations for users.change_status, users.assign_roles and roles.assign. Grants may be combined across roles. Protected role labels provide an additional restriction. Future permission, scope and delegation mutation services must acquire the same lock and enforce the invariant. Bootstrap requires the same authority explicitly.

Recovery email remains synchronous. Delivery failure is logged without tokens and the public response stays generic. There is no durable retry or outbox. Future outbox work needs protected token handling, bounded retries and duplicate-delivery controls. OQ-041 and OQ-069 remain open for broader policy.

## Phase 15.2 closure

The owner verified unchanged Role, Permission and CrmUser counts across the local PostgreSQL restart. The [runtime evidence](quality-and-validation.md) records the scope and limitations. Phase 15 and Phase 15.1 are complete for the implemented backend foundation. Phase 16 is ready to start. Remember Me, invitation activation, transactional outbox and production deployment security remain deferred. Open policies retain their existing status.
