# CRM technical research

Phase 04 is closed at the approved technology direction level with scoped compatibility deferrals. No dependencies, application code, database or deployment changes are included.

## Reading order

1. [Technical requirements](technical-requirements.md) maps reusable capabilities to all product modules.
2. [Technology evaluation](technology-evaluation.md) reviews Domains A through K and their quality gates.
3. [Technology directions](technology-stack.md) owns proposed selections and approval priorities.
4. [Compatibility and dependencies](compatibility-and-dependencies.md) owns observed versions, evidence and limitations.
5. [Architecture handoff](architecture-handoff.md) owns future validation and Phase 05 inputs.

## Baseline and scope

The initial local HEAD was b3d82f57492073ce1663de9e5d7efe69de2c97db on main, with a clean working tree and locally known origin/main ahead/behind of 2/0. The repository contained 48 documentation files, 22 modules, 253 features and eight business domains. The logical model contained 80 entities, 120 direct relationships, 30 invariants, 22 state models and 14 diagrams. Requirements contained 255 FR, 20 NFR, 110 BR, 546 AC, 188 permission definitions and 781 feedback scenarios.

PD-029 integrates the supplied approval of OQ-113. A known zero count is Non-employer. The approved answer updates the customer rules, company requirements, logical model and traceability. OQ-041–043, OQ-069 and OQ-089–090 remain open. No new product questions were identified.

## Research gate

| Domain | Result | Scoped follow-up |
|---|---|---|
| A Core | Passed with scoped deferrals | Supported lint peers and clean builds in foundations |
| B Backend and security | Passed with scoped deferrals | Database, ORM, session and finance spikes in Phases 05 and 15 |
| C Frontend | Passed with scoped deferrals | Form and hydration verification in Phase 16 |
| D Design system | Passed with scoped deferrals | Accessible primitives and feedback in Phases 08–16 |
| E Motion | Passed with scoped deferrals | Reduced motion and keyboard behavior in Phases 08–19 |
| F Visualization | Passed with scoped deferrals | Responsive charts, map and grid behavior in Phases 11 and 16 |
| G Calendar and locale | Passed with scoped deferrals | Jalali, timezone and PDF fixtures in Phases 16–18 |
| H Delivery | Passed with scoped deferrals | Durable recovery and deployment boundaries in Phases 05 and 15 |
| I Files and data | Passed with scoped deferrals | File security and historical PDF validation in Phases 15–18 |
| J Quality | Passed with scoped deferrals | Real database, browser and CI tests in foundations |
| K Infrastructure | Passed with scoped deferrals | Clean install, restore and deployment review in Phases 14–15 |

The research gate passes at the documentation level. Published capabilities and selected package metadata support conditional recommendations. Exact peers and licenses for remaining candidates, security controls and runtime behavior require verification before adoption. The local registry could not be resolved. The evidence register records 183 distinct retrieved URLs, including official documentation, release pages, package manifests and advisory excerpts. Some entries are tool-rewritten summaries. This is a page count, not a count of independent publishers. No benchmarks, executable security tests or runtime compatibility tests were performed.

The [risk register](../project/risk-register.md) retains all six risks and records mitigation directions. Phase 05 may proceed after the technology closure gate. Exact package adoption remains deferred.

## Technology closure gate

Passed with scoped deferrals. TDEC-001–007 directions and TDEC-008 deferral are integrated in the stack register. The six open questions and product scope are unchanged. Exact versions, clean installation, runtime compatibility and supporting utilities remain unverified. Documentation and whitespace checks passed; no application or dependency changes were made.

Phase 05 architecture is recorded in the [architecture index](../architecture/INDEX.md). Runtime compatibility remains unverified.
