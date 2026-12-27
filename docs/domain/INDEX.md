# Domain and logical data modeling

Phase 03 models the approved CRM scope at the conceptual and logical levels. It owns logical identities, associations, integrity and lifecycle constraints. Product behavior remains owned by the [requirements](../product/requirements/INDEX.md). Physical schema, technology selection and implementation remain future work.

## Reading order

1. [Domain context](domain-context.md) describes domain boundaries and diagrams.
2. [Logical model](logical-data-model.md) owns entities, attributes and logical value types.
3. [Relationships](relationships.md) owns direct associations and cardinalities.
4. [Integrity and lifecycle](data-integrity-and-lifecycle.md) owns invariants, state models and transaction boundaries.
5. [Access and governance](access-and-governance.md) owns access patterns, privacy, derived values and localization.
6. [Seed strategy](seed-strategy.md) defines synthetic scenarios and proposed volumes.
7. The [requirements matrix](../product/requirements/traceability-matrix.md) links all 253 features to model dependencies, invariants and requirement acceptance criteria.

## Domain review

| Domain | Features | Entities | Direct relationships | Invariants | Review |
|---|---:|---:|---:|---:|---|
| Organization and Access | 39 | 14 | 20 | 4 | Passed. Delegation and pending grants remain restricted. |
| Customer Management | 26 | 12 | 16 | 4 | Passed. Primary links and ownership retain history. |
| Sales Lifecycle | 39 | 14 | 33 | 6 | Passed. Conversion, stage membership and closure guards reviewed. |
| Commercial Management | 35 | 13 | 19 | 4 | Passed. Issued snapshots and unique Order source preserved. |
| Productivity and Collaboration | 26 | 9 | 17 | 4 | Passed. Recurrence identity and time semantics reviewed. |
| Sales Intelligence | 26 | 5 | 3 | 2 | Passed. Metrics use authorized facts and explicit cohorts. |
| Notifications and Auditability | 20 | 3 | 2 | 2 | Passed. Recipient isolation and redaction preserved. |
| Settings and Global Utilities | 42 | 10 | 10 | 4 | Passed. Versioned fields and per-row import outcomes reviewed. |
| Total | 253 | 80 | 120 | 30 | Passed with scoped downstream decisions. |

Direct relationships are counted once on their referencing side. Typed resource references and derived associations are described separately. The model contains 22 state models and 14 Mermaid diagrams including the context map.

## Cross-domain review

- Access is checked for each resource and operation. A link, team or ownership field grants no unrelated action.
- Customer archival retains authorized historical references from Deals and commercial documents. Duplicate review cannot disclose hidden matches.
- Lead conversion records one successful outcome with a required Contact and optional Company and Deal. Each target has independent authority.
- A Deal requires a Contact or Company. Stage belongs to its Pipeline. Closure and reopening preserve attributed history.
- Issued Quote versions and Order snapshots preserve historical terms. One accepted Quote allows one Order, including after cancellation.
- Calendar and timeline views reference authoritative work records. Notification and audit histories retain separate purposes.
- Reports aggregate currently authorized facts with consistent currency, time and cohort definitions. Exports recheck current authority.
- Custom values retain definition interpretation. Files require validation and parent access. Imports preserve confirmed row outcomes.

## Gate B

Conceptual and logical review passed for the eight domains and all feature dependencies. Structural checks cover identifier uniqueness, reference resolution, matrix coverage, cardinality notation, document links and Git whitespace. Diagram source and association consistency were reviewed. Visual Mermaid rendering, runtime behavior and executable security testing remain unverified.

Phase 04 may evaluate database, ORM, architecture and security mechanisms against these constraints. No technology is selected. OQ-041–043, OQ-069, OQ-089–090 and OQ-113 retain their scoped decisions. Permanent deletion and unresolved tax jurisdiction behavior remain restricted. Phase 04 begins only after Technical Lead and Product Owner review.

## Downstream decisions

| Decision | Impact and owner | Direction |
|---|---|---|
| OQ-041 | Security architecture for session renewal, lockout and reauthentication | Review controls before enabling dependent authentication behavior. |
| OQ-042 | Product, legal and privacy review of retention and anonymization | Preserve archive and restricted access until policy is approved. |
| OQ-043 | Security and privacy review of file validation, limits and retention | Keep files inaccessible until validation and access checks succeed. |
| OQ-069 | Architecture for concurrency and uncertain outcomes | Evaluate atomicity and reconciliation mechanisms in Phase 04. |
| OQ-089 | Commercial coordination mechanism | Preserve unique conversion and immutable snapshots while selecting mechanisms. |
| OQ-090 | Legal and product tax jurisdiction policy | Require explicit applicable tax treatment. Defer jurisdiction inference. |
| OQ-113 | Product classification of known-zero employee counts | Preserve zero as known and leave its size band unresolved. |
