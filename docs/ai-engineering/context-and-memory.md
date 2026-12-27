# Context and project memory

## Progressive loading

| Level | Load | Trigger |
|---|---|---|
| 0 | Applicable instructions and security boundaries | Every task |
| 1 | Current state, roadmap, index and approved ADRs | Orientation or phase changes |
| 2 | Owning requirements, logical model, invariants, permissions and feedback | Domain behavior |
| 3 | Relevant source, contracts, tests and design references | Specific files and feature work |
| 4 | Official framework guidance, specialist evidence and reviewed skills | High risk or unfamiliar behavior |

Select by task type, feature ID, domain, layer, risk and changed files. Read only the needed sections. Load bundled Next.js documentation before writing relevant code. Resolve platform and higher-priority instructions first. Within project sources distinguish approved decisions, proposals, conditional policies, current implementation evidence and historical reports. Inspect conflicts and report them. A newer timestamp alone does not supersede an approval.

## Domain routing

All feature groups resolve through [architecture coverage](../architecture/coverage.md) and the [requirements matrix](../product/requirements/traceability-matrix.md).

| Domain and modules | Context and skill category | Sensitive operation and validation |
|---|---|---|
| Organization and Access, MOD-01, 14–16 | Authentication, roles, security architecture, permission matrix | Session revocation, delegation and last administrator. Negative access and concurrency tests |
| Customer Management, MOD-03–04 | Customer requirements, ENT-015–026, ownership rules | Archive, duplicate and attachment handling. Scope and history tests |
| Sales Lifecycle, MOD-05–07 | Lead and deal rules, INV-009–014, transition contracts | Conversion and stage moves. Race, probability and keyboard tests |
| Commercial Management, MOD-08–10 | Commercial requirements, INV-015–018, ADR-007 | Pricing and issuance. Exact arithmetic, immutable snapshots and unique conversion tests |
| Productivity, MOD-11–12 | Task and calendar rules, recurrence and locale | Series edits and reminders. Timezone and occurrence tests |
| Sales Intelligence, MOD-02, 13 | Metric requirements, scoped queries and chart contracts | Aggregation and geography. Permission and currency separation tests |
| Notifications and Audit, MOD-17–18 | Delivery, audit and security contracts | Recipient isolation and redaction. Restart and replay tests |
| Settings and Utilities, MOD-19–22 | Preferences, custom fields, import and export rules | Bulk access and sensitive exports. Per-row authorization and formula protection tests |

For each row consult the owning requirements through the [requirements index](../product/requirements/INDEX.md), the [logical model](../domain/logical-data-model.md), [invariants](../domain/data-integrity-and-lifecycle.md), [permissions](../product/requirements/permission-registry.md) and [feedback](../product/requirements/feedback-coverage-matrix.md) as relevant. Escalate policy gaps to the owning authority. Update only the affected source.

## Memory ownership

Authoritative memory lives in product decisions, requirements, domain models, technology and ADR registers. Operational memory lives in current state, roadmap, risk register, traceability and validation evidence. Git and superseded decisions preserve history. Temporary notes support the current task and have no approval authority.

Check the current revision, decision status and source links before relying on old reports. On contradiction, compare approved policy with code evidence and record the discrepancy. Update the owning document after an authorized change. Mark superseded material with its replacement. Remove temporary notes when incorporated. Exclude credentials, private customer data and unnecessary personal information. Agents do not automatically share persistent memory.

## Handoff

For interrupted work record task ID, objective, approved scope, current state, completed work, changed files, decisions, validation results, remaining work, blockers, approvals and next safe action. Include the current commit and uncommitted changes when relevant. Use current state for durable milestones and a task summary for short-lived work. Store a lasting note only when a later session needs it. Archive or remove it after the owner incorporates the findings. After compaction reload applicable instructions and verify repository state before continuing.
