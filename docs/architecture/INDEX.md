# Software architecture

Phase 05 establishes the approved architecture direction with scoped deferrals. The [Decisions](architecture-decisions.md) distinguish approved directions from conditional mechanisms. Exact implementation and policy decisions retain their validation and approval gates. No runtime implementation or validation is implied.

## Reading order

1. [System and modules](system-and-modules.md) covers topology, dependency rules and domain ownership.
2. [Data and transactions](data-and-transactions.md) covers financial calculations and recovery. The [physical mapping](physical-mapping.md) proposes table representations.
3. [Security](security.md) covers identity, authorization, privacy and trust boundaries.
4. [Interfaces and frontend](interfaces-and-frontend.md) covers application contracts, UI, feedback and localization.
5. [Runtime](runtime.md) covers jobs, delivery, storage and deployment.
6. [Quality and validation](quality-and-validation.md) covers evidence, gates, spikes and handoff.
7. [Decisions](architecture-decisions.md) records consequential proposals.
8. [Coverage](coverage.md) maps feature inventory to architecture through module ownership.
9. [Executable code structure](code-structure.md) maps the current Next implementation, ownership and migration stages.
10. [Feature implementation guide](feature-implementation-guide.md) gives agents the code, CSS, verification and documentation path for future CRM features.

Product behavior belongs to [requirements](../product/requirements/INDEX.md), logical identities to the [domain model](../domain/INDEX.md), and technology directions to the [technology register](../technology/INDEX.md). Risks remain in the [risk register](../project/risk-register.md).

## Approval boundary

The Product Owner approved ADR-001–011 directions and ADR-012 conditional governance. The [decision register](architecture-decisions.md) records the scope. Phase 05 closes with scoped deferrals. Twenty compatibility spikes remain unexecuted and six open questions retain their decision authorities.


## Phase 13 contract baseline

[API contracts](api-contracts.md) owns transport conventions. [Backend specifications](backend-specifications.md) owns execution and security profiles. [API inventory](api-inventory.md) maps proposed operations and feature references. The [OpenAPI example](api-examples.openapi.json) is representative and private. Run `node scripts/validate-api-spec.cjs` to check inventory drift, IDs, routes and example shapes. Product permissions retain their source approval status.
