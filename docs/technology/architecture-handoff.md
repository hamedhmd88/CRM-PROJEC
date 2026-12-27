# Phase 05 architecture handoff

Phase 04 closes the research baseline with approved technology directions and scoped compatibility deferrals. Phase 05 owns technical architecture proposals. Product constraints remain in the [requirements](../product/requirements/INDEX.md) and [domain model](../domain/INDEX.md). Proposed choices and approval gates are in [Technology stack](technology-stack.md).

## Architecture inputs

- Preserve the cohesive Next.js application and the eight logical domains. Define service ownership, server and client boundaries, and API contracts in Phase 05.
- Authorize every resource and action at the server boundary. Separate authentication, session state, role grants and record scopes. Define delegation and recovery authority.
- Map logical entities and invariants to a physical model under the approved database and ORM direction. Include uniqueness, transaction boundaries, historical snapshots and exact monetary arithmetic.
- Define error and feedback contracts under STD-021. Distinguish field errors, confirmations, persistent recovery, partial success and transient notices.
- Decide cache ownership, invalidation and user isolation. Avoid shared caches of sensitive data without a proven scope and invalidation design.
- Define durable notification state, bounded event recovery, job ownership and idempotency. Evaluate database-backed jobs and an outbox under OQ-069 and OQ-089.
- Define private file storage, scanning, download authorization, orphan handling and retention. OQ-042 and OQ-043 require privacy and security decisions.
- Specify localization, calendar conversion, timezone and recurrence semantics. Validate Persian PDF shaping and historical document snapshots.
- Plan isolated tests, security regression, accessibility, structured logs, backup and restore, and deployment portability.

## Required future compatibility spikes

| Spike | Acceptance evidence | Responsible phase |
|---|---|---|
| Database and ORM | Concurrent conversion, last administrator protection, revision conflict and exact decimal round trips | Phase 05 design then Phase 15 verification |
| Authentication | Invite-only flow, password reset revocation, session renewal, CSRF, account suspension and current grant checks | Phase 15 |
| Finance | Fractional quantities, discount allocation, rounding and line/document reconciliation against fixtures | Phase 15 |
| Calendar | Jalali month boundaries, leap dates, DST ambiguity, recurrence exceptions and month-end handling | Phases 16–18 |
| Persian PDF | Embedded local fonts, bidi mixed text, pagination, totals and immutable historical output | Phases 17–18 |
| UI and motion | Keyboard drag, focus return, RTL overlays, reduced motion and responsive layout | Phases 08–16 |
| Visualizations | Accessible table alternatives, resizing, Persian labels and WebGL fallback | Phases 11 and 16 |
| Delivery | Reconnect after interruption, deduplication, worker restart and current recipient access | Phase 15 |
| Reproducibility | Clean locked install, Windows file locks, offline fonts, isolated test database and restore drill | Phases 14–15 |
| Performance | Representative Development, Demo and Stress data with measured query plans, latency and resource use | Phase 20 |

## Later phase dependencies

| Phase | Input from research |
|---|---|
| 05 Software Architecture | Approved direction, boundaries and unresolved trade-offs |
| 06 AI Engineering and Skills | Stable conventions and source ownership for future tooling |
| 07–08 Visual research and design system | Tokens, typography, directionality and motion constraints |
| 09–11 Components, patterns and visualization | Accessible primitives, feedback channels, grids and chart candidates |
| 12 Figma | Approved design system and visual research |
| 13 API contracts | Domain commands, query scopes and error contracts |
| 14 Documentation and agent bootstrap | Approved conventions and reproducible tooling |
| 15 Backend foundations | Approved persistence, security and job choices |
| 16 Frontend foundations | Localization, forms, client boundaries and theme |
| 17 Vertical slice | End-to-end verification of chosen integration |
| 18 Feature development | Feature-specific adoption as needed |
| 19 Visual polish | Measured motion and reduced-motion behavior |
| 20 Engineering audit | Security, performance, accessibility and recovery evidence |
| 21 Final release | Release validation and operational readiness |

## Decision dependencies

The approved directions settle the technology categories. Technical Lead review must verify exact versions, supported lint peers and proposed architecture mechanisms before foundations. Product Owner review is required for material scope or policy changes. Tax jurisdiction remains open under OQ-090. No new legal policy is implied by a library selection. The architecture baseline records alternatives and remaining proposals for review. Implementation requires the relevant approvals.

## Phase 05 outcome

The [architecture baseline](../architecture/INDEX.md) resolves structural ownership and records proposed technical mechanisms. Future spikes remain unexecuted. Use its quality plan and ADRs for Phase 06 context. Product and legal policy decisions remain open.
