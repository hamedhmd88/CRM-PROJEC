# Runtime and operations

## Durable coordination

Domain events describe committed business facts. Application events coordinate workflows. Audit records preserve accountable actions. Notifications are persistent recipient records. Jobs perform deferred work. SSE carries transient hints and UI feedback stays local. These responsibilities have separate lifecycles.

A transactional outbox is recommended for durable side effects. Write the event and mutation in one transaction. A database-backed worker claims available jobs with short transactions and row locks using skip-locked behavior after PostgreSQL and Prisma validation. Record owner, lease expiry, attempts and next availability. Execute external work outside the claim transaction. Renew leases only while owned. Use conditional completion and idempotent handlers. A crash may repeat delivery. Deduplicate using stable event and recipient keys. Classify transient and permanent failures, bound retries with backoff, expose failed jobs for authorized inspection and support cancellation and reconciliation. Schedule reminders from durable due times. Exact coordination and retry policy require OQ-069 and OQ-089 review where applicable.

## Notifications and SSE

Persist recipient notifications and unread state. Authenticate each SSE connection and bind delivery to its recipient. Revalidate session and permission during long connections and close on expiry or revocation. Use ordered event identifiers for bounded replay, deduplicate on reconnect and fetch authoritative unread counts and records after gaps. Poll as a fallback where streaming is unavailable. Clean up disconnected streams. Business commits do not depend on SSE delivery. Consider connection limits and proxy timeouts during deployment validation.

## Files and documents

Private local storage is the initial adapter. Generate opaque storage keys, keep metadata and parent associations in PostgreSQL, and authorize both upload and download. Prevent path traversal, validate MIME and signatures, reject active content and quarantine or scan according to approved policy. Do not expose public file paths. Use temporary objects and reconciliation for failed writes and orphan cleanup. File size and retention limits remain open under OQ-043 and OQ-042. Object storage may replace the adapter later.

Contacts are the initial import resource. Stage uploads, parse safely, map columns and preview validation and duplicates. Recheck permissions for each row and require authorized overwrite. Persist unique row outcomes and process independently with partial success. Protect error reports and support safe retry. Export uses resource, field and format allowlists with current scope checks at request, generation and download. Neutralize spreadsheet formulas in CSV and Excel. Large exports run as jobs with protected artifacts. Separate canonical and localized output.

PDF rendering uses an adapter. Chromium HTML-to-PDF remains conditional on Persian shaping, embedded local fonts, RTL and pagination tests. Render immutable historical QuoteVersion snapshots. Restrict resource loading and isolate rendering from untrusted network access. Recover failed jobs without modifying issued terms.

## Topology

```mermaid
flowchart LR
  Browser --> Next[Local Next.js]
  Next --> PG[(Compose PostgreSQL)]
  Next --> Files[(Private local files)]
  Worker[Local worker] --> PG
  Worker --> Files
  Worker --> Mail[Compose Mailpit]
  Next --> Mail
```

Run Next and the worker locally with PostgreSQL and Mailpit through Docker Compose. Native PostgreSQL is an alternative with equivalent version and backup controls. On Windows check bind mounts, file locks, path handling and process shutdown. Separate development, test and production configuration. Read secrets server-side from environment management, never commit them. Isolate test databases and mail delivery. Health checks cover application readiness, database and worker progress without leaking credentials.

Use structured logs with correlation IDs and redaction. Pino is a supporting candidate. Evaluate OpenTelemetry when cross-process tracing warrants it. Monitor job age, retry failures, connection health and database saturation. Document backup, restore drills and private file consistency. Logs, audit history and business history have separate access and retention responsibilities.

```mermaid
flowchart LR
  Users --> Proxy[Ingress and TLS]
  Proxy --> App[Next instances]
  App --> Pool[Connection management]
  Pool --> DB[(PostgreSQL)]
  Worker[Persistent worker] --> DB
  App --> Store[Persistent private storage]
  Worker --> Store
  Worker --> Mail[Approved mail transport]
```

Future self-hosted and container deployments require persistent workers and storage. Managed PostgreSQL shifts operational ownership and requires network and pooling review. Serverless hosting needs explicit support or adaptations for long-lived SSE, worker scheduling, connection limits and durable files. Multiple instances share durable state and require coordinated claims. Hosting, scaling and external services remain future decisions. No paid dependency is mandatory locally.

## Durable notification delivery

```mermaid
sequenceDiagram
  participant A as Business service
  participant D as PostgreSQL
  participant W as Worker
  participant S as SSE server
  participant B as Browser
  A->>D: Commit mutation and outbox
  W->>D: Claim available work
  W->>D: Persist deduplicated notification
  S->>D: Read authorized recipient state
  S-->>B: Event hint
  B->>S: Reconcile on reconnect
```

## Approved delivery boundaries

Persist outbox intent with the originating change. Workers may repeat work after interruption, so use stable deduplication keys and idempotent outcomes. SSE sends recipient-scoped hints and clients reconcile from persistent records after reconnect. Claiming, lease and recovery details require Phase 15 validation. Keep private storage access behind an adapter. Persian PDF rendering and file policy remain conditional.
