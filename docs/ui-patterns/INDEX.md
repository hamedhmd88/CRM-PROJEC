# UI/UX Pattern System

Phase 10 specifies reusable interaction contracts. PDEC-001–011 directions are approved. Pattern specifications retain their documented verification status. The [approved product scope](../product/product-scope.md), [business requirements](../product/requirements/INDEX.md), [architecture](../architecture/INDEX.md), [Design System](../design-system/INDEX.md) and [component architecture](../component-architecture/INDEX.md) remain authoritative.

- [Interaction patterns](interaction-patterns.md) cover feedback, forms, actions, states, collections, search, overlays and navigation.
- [Data and workflow patterns](data-and-workflow-patterns.md) cover permissions, asynchronous recovery, workflows, files, motion, inclusion and governance.
- [Domain traceability](domain-traceability.md) connects features to patterns and existing rules.
- [High-risk workflows](high-risk-workflows.md) specify guarded interaction sequences.
- [Governance and validation](governance-and-validation.md) records decisions, tests, exceptions, research and handoffs.

## Architecture and discovery

Tokens define visual roles. Components own rendering and local interaction. Compositions combine components. Patterns define user intent, state, feedback and recovery across components and services. Feature workflows apply domain rules. Page templates and Figma designs consume these contracts in later phases. Application code implements approved behavior after authorization.

Global patterns govern the whole application. Shared patterns serve multiple features. Domain patterns express business-specific interactions. Feature compositions use these patterns within their owner. Exceptional patterns require scoped approval. Before proposing a pattern, inspect this index, the catalog, feature traceability and component inventory. Reuse an existing contract when it covers the same behavior. Propose a new one only for a distinct repeatable interaction or meaningful domain boundary.

## Specification contract

Each PAT entry names its family, classification, component references, trigger, sequence, confirmed outcome, failure or recovery and verification focus. The family owner maintains the contract. Global and shared owners belong to Frontend Foundations and Shared UI respectively. Domain owners maintain business adaptations. Feature owners supply current grants and scoped data. The [feature map](domain-traceability.md) supplies FR, BR, AC, INV, OQ and permission references where available. The [feedback matrix](../product/requirements/feedback-coverage-matrix.md) owns scenario routing. The [component contracts](../component-architecture/contracts.md) own props and token mapping.

All patterns inherit current server authorization, safe error messages, localized labels, keyboard access, focus restoration, responsive behavior and reduced motion. Use semantic Design System tokens and the approved Motion System. Operational data stays solid. Premium Glass is selective for navigation, cards and overlays. Expressive Glass is limited to justified visual highlights. Provide solid fallbacks. Feature services own audit events and data synchronization. Future API contracts must expose safe outcomes, validation, current capabilities and reconciliation where needed. Phase 13 owns exact transport and schemas.

## Interaction states

A mutation may move from idle to editing, validation, confirmation and submitting or processing. Authoritative responses lead to confirmed success, partial success, recoverable failure, terminal failure or conflict. A lost acknowledgement leads to outcome unknown. Reconcile before retry. Cancel before submission returns to the previous state. Cancelling a request does not guarantee server cancellation. Preserve valid input on recoverable failure and recheck permissions before applying results.

Reads use initial loading, ready, empty, refreshing, stale, denied and error states as appropriate. Do not apply a universal state machine to all controls. Ignore superseded responses and clear data after access changes. Focus follows the active interaction immediately. Motion never delays a required action.

## Shared contracts

Use localized message keys and safe parameters. Do not expose raw exceptions, credentials or hidden record existence. Only the operation owner emits outcome feedback. Keep field errors near fields and durable problems in persistent surfaces. Server services determine authorization, state transitions and audit. Client visibility is advisory. Feature queries invalidate or refresh only affected authorized data. No pattern grants a permission or creates a business capability.

## Phase 10 finalization

PDEC-001–011 directions are approved with the documented conditions. The 30 existing PAT identifiers remain stable. The family review retained distinct reusable interactions and refined feedback, optimistic updates, permission classification and future acceptance coverage. Page compositions belong to Phase 11.

## R3 recovery

The local generator maps the pattern inventory to compact review boards. Contextual behavior and routing continue to follow the approved pattern contracts. Review native specimens and interaction states before acceptance. See the [design handoff](../figma-design/design-traceability-and-handoff.md).


## R4 visual foundation gate

Preserve approved pattern behavior and routing. Apply the [Design System](../design-system/INDEX.md) after visual approval. Full pattern design remains deferred.

## R4.2 foundation handoff

Feedback, overlays and navigation specimens illustrate existing interaction contracts. Full pattern implementation remains deferred until the foundation review gate.

## Phase 16 implementation

The application implements representative form, dialog, menu, feedback, loading and collection patterns through shared components. Server authorization remains authoritative. Broader feature workflows and advanced patterns remain deferred to their owning slices.


## Phase 16.1 patterns

Use compact search and a filter trigger with an accessible drawer, applied chips and reset. Keep validation near fields and use transient feedback for appropriate outcomes. Preserve server ownership of permissions, query scope and URL state in future domain integrations. Review logical placement and focus restoration in both languages.
