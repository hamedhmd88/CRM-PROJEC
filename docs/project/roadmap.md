# Engineering roadmap

The roadmap is iterative. Business requirements, domain models, contracts, designs and implementation may inform controlled revisions. Phase 14 expands documentation and agent infrastructure already started in Phase 01.3.

## Phase 00 — Initial Repository Assessment

**Objective** — Establish a read-only baseline.

**Deliverables** — Repository assessment.

**Dependencies** — Initial repository.

**Acceptance gate** — Baseline evidence recorded.

**Status** — Completed.

## Phase 00.1 — Repository Standardization

**Objective** — Standardize repository structure.

**Deliverables** — Source and branch conventions.

**Dependencies** — Initial assessment.

**Acceptance gate** — Conventions verified.

**Status** — Completed.

## Phase 00.2 — Technical Baseline Hardening

**Objective** — Validate engineering baseline.

**Deliverables** — Technical checks and Git checkpoint.

**Dependencies** — Repository standardization.

**Acceptance gate** — Baseline checks and checkpoint.

**Status** — Completed.

## Phase 01 — Product Discovery & Feature Catalog

**Objective** — Define the product planning scope.

**Deliverables** — Approved decisions and catalogs.

**Dependencies** — Repository baseline.

**Acceptance gate** — Product scope review.

**Status** — In Progress.

## Phase 01.1 — Product Discovery Decisions

**Objective** — Record product decisions.

**Deliverables** — Approved decision scope.

**Dependencies** — Technical baseline.

**Acceptance gate** — Decisions reviewed.

**Status** — Completed.

## Phase 01.2 — Master Feature Catalog

**Objective** — Catalog approved features.

**Deliverables** — Module and feature identifiers.

**Dependencies** — Discovery decisions.

**Acceptance gate** — Catalog approved.

**Status** — Completed.

## Phase 01.3 — Product Documentation & Knowledge Foundation

**Objective** — Establish authoritative product documentation.

**Deliverables** — Linked product and project documents.

**Dependencies** — Approved catalog.

**Acceptance gate** — Documentation validation and owner review.

**Status** — Completed. Documentation prepared and structurally validated. The technical lead accepted the reported structural validation.

## Phase 01.4 — Product Documentation Review & Git Checkpoint

**Objective** — Review documentation consistency and prepare a local checkpoint.

**Deliverables** — Validated product documentation and checkpoint preparation.

**Dependencies** — Phase 01.3 documentation.

**Acceptance gate** — Structural checks, scope review and controlled Git checkpoint.

**Status** — Completed. Documentation checkpoint prepared.

## Phase 02 — Product Requirements & Business Logic

**Objective** — Specify business behavior.

**Deliverables** — Requirements and business rules.

**Dependencies** — Product catalog.

**Acceptance gate** — Rules reviewed.

**Status** — Completed at requirements-baseline level with scoped downstream deferrals.

## Phase 02.1 — Product Requirements Framework

**Objective** — Establish requirements conventions.

**Deliverables** — Framework, templates and initial traceability inventory.

**Dependencies** — Approved product catalog.

**Acceptance gate** — Structural validation and final review.

**Status** — Completed. Framework structurally accepted. Product decisions remain subject to review.

## Phase 02.2 — Organization & Access Control

**Objective** — Specify organization and access behavior.

**Deliverables** — MOD-01, MOD-14, MOD-15 and MOD-16 requirements.

**Dependencies** — Framework.

**Acceptance gate** — Review access rules and data scopes.

**Status** — In Review. Product Owner policies integrated. Five features are Specified and 34 remain Partially Specified pending detailed review.

## Phase 02.3 — Customer Management

**Objective** — Specify customer record behavior.

**Deliverables** — MOD-03 and MOD-04 requirements.

**Dependencies** — Access control.

**Acceptance gate** — Review ownership, relationships and lifecycle rules.

**Status** — In Review. Approved customer policies integrated. Six features are Specified and 20 remain Partially Specified. Retention, attachment controls, size boundaries, note editing and duplicate matching remain open.

## Phase 02.4 — Sales Lifecycle

**Objective** — Specify lead and deal workflows.

**Deliverables** — MOD-05, MOD-06 and MOD-07 requirements.

**Dependencies** — Customer management.

**Acceptance gate** — Review qualification and transition rules.

**Status** — In Review. Product Owner policies OQ-047 through OQ-068 integrated. 25 features are Specified and 14 remain Partially Specified. Technical and policy details remain open. Local checkpoint created for requirements through Phase 02.4.

## Phase 02.5 — Commercial Business Logic

**Objective** — Specify commercial behavior.

**Deliverables** — MOD-08, MOD-09 and MOD-10 requirements.

**Dependencies** — Sales lifecycle.

**Acceptance gate** — Review pricing and document lifecycle rules.

**Status** — In Review. Commercial specifications cover 35 features. Seven are Specified and 28 remain Partially Specified. Approved commercial policies are integrated under PD-026. Detailed requirements retain their individual review status.

## Phase 02.6 — Productivity & Collaboration

**Objective** — Specify tasks and scheduling.

**Deliverables** — MOD-11 and MOD-12 requirements.

**Dependencies** — Access and CRM record rules.

**Acceptance gate** — Review scheduling and collaboration rules.

**Status** — In Review. Domain documentation and its quality gate are prepared. Product Owner approval remains pending.

## Phase 02.7 — Dashboard & Sales Intelligence

**Objective** — Specify intelligence and reporting.

**Deliverables** — MOD-02 and MOD-13 requirements.

**Dependencies** — Sales and commercial rules.

**Acceptance gate** — Review metrics, aggregation and scope.

**Status** — In Review. Domain documentation and its quality gate are prepared. Product Owner approval remains pending.

## Phase 02.8 — Notifications & Auditability

**Objective** — Specify notification and audit behavior.

**Deliverables** — MOD-17 and MOD-18 requirements.

**Dependencies** — Access and workflow rules.

**Acceptance gate** — Review delivery, redaction and audit rules.

**Status** — In Review. Domain documentation and its quality gate are prepared. Product Owner approval remains pending.

## Phase 02.9 — Settings & Global Utilities

**Objective** — Specify shared settings and utilities.

**Deliverables** — MOD-19, MOD-20, MOD-21 and MOD-22 requirements.

**Dependencies** — Access and domain rules.

**Acceptance gate** — Review preferences and permission-aware utilities.

**Status** — In Review. Domain documentation and its quality gate are prepared. Product Owner approval remains pending.

## Phase 02.10 — Cross-cutting Business Rules

**Objective** — Consolidate shared rules.

**Deliverables** — Referenced shared requirements and rules.

**Dependencies** — Domain specifications.

**Acceptance gate** — Review applicability and consistency.

**Status** — Completed. Shared policy applicability consolidated in the requirements framework with scoped technical deferrals.

## Phase 02.11 — Requirements Consolidation

**Objective** — Validate complete coverage.

**Deliverables** — Coverage and dependency review.

**Dependencies** — Domain and shared specifications.

**Acceptance gate** — Review all 253 features and open questions.

**Status** — Completed with blockers. Eight domains reviewed. Sales decisions OQ-070–072 remain open.

## Phase 02.12 — Requirements Review & Git Checkpoint

**Objective** — Prepare requirements approval.

**Deliverables** — Review evidence and checkpoint preparation.

**Dependencies** — Consolidated requirements.

**Acceptance gate** — Product Owner approval gate.

**Status** — Completed. Gate A passed with scoped downstream deferrals under PD-028.

## Phase 03 — Domain & Database Modeling

**Objective** — Model domain relationships.

**Deliverables** — Domain and database models.

**Dependencies** — Business rules.

**Acceptance gate** — Integrity and scope reviewed.

**Status** — Completed at the conceptual and logical levels. Gate B passed with scoped downstream decisions. See the [domain index](../domain/INDEX.md).

## Phase 04 — Technical Research & Stack Selection

**Objective** — Evaluate technical candidates.

**Deliverables** — Evidence-based stack decisions.

**Dependencies** — Domain needs.

**Acceptance gate** — Compatibility and trade-offs reviewed.

**Status** — Completed at the approved direction level with scoped compatibility deferrals. See the [technology index](../technology/INDEX.md).

## Phase 05 — Software Architecture

**Objective** — Define system boundaries.

**Deliverables** — Architecture specifications and decisions.

**Dependencies** — Stack and domain.

**Acceptance gate** — Architecture reviewed.

**Status** — Completed at the architecture baseline level with scoped deferrals. See the [architecture index](../architecture/INDEX.md).

## Phase 06 — AI Engineering & Skills Strategy

**Objective** — Plan agent workflows.

**Deliverables** — Skills and context strategy.

**Dependencies** — Engineering direction.

**Acceptance gate** — Workflow reviewed.

**Status** — Completed at the strategy documentation level with scoped operational deferrals. See the [AI engineering index](../ai-engineering/INDEX.md).

## Phase 07 — Visual Research & Art Direction

**Objective** — Explore visual direction.

**Deliverables** — Visual research and direction.

**Dependencies** — Product vision.

**Acceptance gate** — Art direction reviewed.

**Status** — Ready for visual research and direction review.

## Phase 08 — Design System & Motion System

**Objective** — Define shared visual rules.

**Deliverables** — Tokens and motion specifications.

**Dependencies** — Art direction.

**Acceptance gate** — Design system reviewed.

**Status** — Completed at specification level.

## Phase 09 — Component Architecture

**Objective** — Plan reusable components.

**Deliverables** — Component architecture.

**Dependencies** — Design system.

**Acceptance gate** — Component boundaries reviewed.

**Status** — Completed at specification level with scoped deferrals. CAD-001–012 directions approved.

## Phase 10 — UI/UX Pattern System

**Objective** — Specify interaction patterns.

**Deliverables** — [Pattern specifications](../ui-patterns/INDEX.md).

**Dependencies** — Component architecture.

**Acceptance gate** — Accessibility and interaction review.

**Status** — Completed at specification level with scoped deferrals. PDEC-001–011 directions approved.

## Phase 11 — Page Templates & Data Visualization

**Objective** — Define page and visualization patterns.

**Deliverables** — Templates and chart guidance.

**Dependencies** — UI patterns.

**Acceptance gate** — Documentation Gate A passed with scoped deferrals. PTDEC-001–012 directions approved.

**Status** — Finalized at specification level.

## Phase 12 — Figma Design

**Objective** — Establish a visual foundation for implementation.

**Deliverables** — R4.2.1 native foundation reported successful by the Product Owner. Full component, pattern, product-screen and prototype coverage remains deferred.

**Dependencies** — Templates and patterns.

**Acceptance gate** — Partial baseline accepted by the Product Owner. Original complete-design gates remain deferred.

**Status** — Accepted partial baseline. Selective Figma work may support later implementation.

## Phase 13 — API Contracts & Backend Specifications

**Objective** — Specify backend interfaces.

**Deliverables** — API contracts and backend specifications.

**Dependencies** — Domain and architecture.

**Acceptance gate** — Contracts reviewed.

**Status** — Specification baseline prepared. Proposed contracts and scoped decisions remain subject to review before dependent implementation.

## Phase 14 — Documentation & Agent Bootstrap

**Objective** — Complete engineering knowledge infrastructure.

**Deliverables** — Documentation and agent workflows.

**Dependencies** — Prior specifications.

**Acceptance gate** — Knowledge workflow reviewed.

**Status** — Planned.

## Phase 15 — Backend Foundations

**Objective** — Implement backend foundations.

**Deliverables** — Database, security and API foundations.

**Dependencies** — Contracts and architecture.

**Acceptance gate** — Foundation validation.

**Status** — Complete at foundation scope. Phase 15.1 verified runtime and hardening, and Phase 15.2 recorded owner-verified persistence.

## Phase 16 — Frontend Foundations

**Objective** — Implement frontend foundations.

**Deliverables** — App shell, localization and shared UI.

**Dependencies** — Design and backend contracts.

**Acceptance gate** — Frontend validation.

**Status** — Foundation implementation verified with representative tests. Product Owner visual acceptance remains pending.

## Phase 17 — Full-Stack Vertical Slice

**Objective** — Validate an end-to-end workflow.

**Deliverables** — Integrated vertical slice.

**Dependencies** — Backend and frontend foundations.

**Acceptance gate** — Acceptance tests pass.

**Status** — Planned.

## Phase 18 — Feature Development

**Objective** — Deliver approved feature slices.

**Deliverables** — Implemented product workflows.

**Dependencies** — Validated vertical slice.

**Acceptance gate** — Feature acceptance.

**Status** — Planned.

## Phase 19 — Animation & Visual Polish

**Objective** — Refine motion and visual quality.

**Deliverables** — Polished interactions.

**Dependencies** — Implemented UI.

**Acceptance gate** — Reduced-motion and visual review.

**Status** — Planned.

## Phase 20 — Testing & Engineering Audit

**Objective** — Verify quality across the product.

**Deliverables** — Quality and security evidence.

**Dependencies** — Implemented features.

**Acceptance gate** — Audit gates reviewed.

**Status** — Planned.

## Phase 21 — Final CRM Release

**Objective** — Validate release readiness.

**Deliverables** — Final release validation.

**Dependencies** — Engineering audit.

**Acceptance gate** — Release acceptance.

**Status** — Planned.

## Phase 07 review gate

The [visual direction index](../visual-direction/INDEX.md) records research and direction. Gate A passed with scoped deferrals. Gate B passed at documentation level with scoped deferrals. Product Owner approval was subsequently recorded. Runtime rendering, font delivery, chart accessibility and performance remain unverified. Phase 14 retains mandatory supplemental skill research.

## Phase 07 approval

VDEC-001–007 are approved at direction level. Phase 08 specifies foundations and performs focused supplemental visual research. Phase 12 must validate rendered screen comparisons. Component contracts remain Phase 09 work.

## Phase 08 specification handoff

The [Design System index](../design-system/INDEX.md) records foundations for review. Phase 09 may specify component contracts after consequential Design System decisions are reviewed. Phase 12 must validate rendered comparisons. Phase 14 retains supplemental skill research. Phase 16 owns frontend implementation validation.

## Phase 08 approval and Phase 09 scope

DSD-001–007 directions are approved. Phase 09 specifies component architecture and evaluates Supply under its license restrictions. Supply research remains relevant to Phases 10, 11, 12, 14, 16, 18, 19 and 20. No component implementation or later phase is authorized by this approval.

## Phase 09 specification handoff

The [component architecture](../component-architecture/INDEX.md) records the specification and Gate B. Phase 10 remains planned. Phase 11 owns chart and page patterns, Phase 12 rendered design validation, Phase 14 agent bootstrap, Phase 16 foundations, Phase 18 features, Phase 19 motion and Phase 20 audit.

## Phase 12.1 execution checkpoint

Decision integration is complete. Figma execution is partially complete and blocked by the Starter MCP call limit. Resume the remaining studies and review in the existing file when access returns. Phase 12.2 awaits explicit visual approval. Phase 13 remains unstarted.

## Phase 12.1R redesign preparation

Phase 12.1 visual execution was rejected. Prepare a revised visual brief and reference review in the existing Figma file's governance. Bulk redesign awaits the Product Owner reference package and execution authorization. Phase 12.2 remains on hold until explicit visual approval. Phase 13 remains unstarted.

## Phase 12.1R execution checkpoint

Reference inspection and proposed visual reconciliation are complete. Figma foundation creation is blocked by the MCP limit. Resume the initial foundation batch in the existing file when access returns. Gate A and Gate B remain open. Phase 12.2 and Phase 13 remain unstarted.

## Phase 12.1R.1 runtime checkpoint

The local plugin capability test is ready for manual Figma Desktop validation. Review the runtime report, especially variable modes, font loading and repeat-run behavior, before authorizing foundation generation. Phase 12.2 and Phase 13 remain unstarted.

## Phase 12.1R.2 visual review checkpoint

The local generator is prepared for four ordered Figma Desktop commands.
Review the produced sections against the approved references, accessibility,
RTL and responsive criteria before closing Quality Gate B. The next step is
Product Owner execution and screenshot review. Phase 13 remains unstarted.

## R3 recovery gate

Run the existing local plugin in the authorized CRM file, review the exported evidence against the sole VR-03 reference in the current gate, and resolve defects before visual approval. Optional responsive batches remain available after review. Phase 13 remains unstarted.


## R4 foundation gate

Run the local inventory and verified backup workflow, review the proposed Design System in Figma Desktop, then obtain Product Owner approval. Full component library and UI/UX patterns follow approval, followed by authentication, application shell, dashboard and product screens. Phase 13 remains unstarted.

## R4.2 review gate

Run the existing Figma plugin and validate native output. After Product Owner approval, the next design phase is Complete Component Library & UI/UX Patterns. Phase 13 remains unstarted.


## Consolidated implementation sequence

Official phase identifiers remain unchanged. The following sequence supersedes the earlier requirement to finish Figma before coding.

| Stage | Phase and scope | Gate |
| --- | --- | --- |
| 1 | Repository consolidation, design governance and agent bootstrap | Reviewed local checkpoint |
| 2 | Phase 13 API contracts and backend specifications | Resolve decisions needed for executable contracts |
| 3 | Phase 15 backend foundations | PostgreSQL, Prisma, sessions, authorization, errors, audit, seeds and tests validated |
| 4 | Phase 16 frontend foundations | Tokens, themes, localization, primitives, feedback, forms, shell, tables and charts reviewed in browser |
| 5 | Phase 17 first full-stack vertical slice | Authentication and protected application experience validated end to end |
| 6 | Phase 18 feature development | Domain slices meet permission, integrity and quality gates |
| 7 | Phases 19–21 refinement, audit and release | Visual, motion, security, performance and release evidence reviewed |

Phase 12 is an accepted partial visual baseline based on the Product Owner's R4.2.1 observation. Complete Figma components, patterns and product screens remain deferred. Phase 14 agent infrastructure is established incrementally through project skills and documentation. Phase 13 specifications are prepared. Selective Figma updates can support later work.

## Phase 13 handoff

The API specification baseline is prepared. Phase 15 begins infrastructure and trusted access foundations. Phase 14 backend skill integration is incremental. Resolve OQ-041 and OQ-069 for dependent security and recovery behavior. Defer feature-specific policies under the [decision gates](../architecture/backend-specifications.md).

## Phase 15 checkpoint

The backend foundation is partially complete. PostgreSQL, provider sessions, administrative authorization and local SMTP were verified with isolated processes. Docker Compose validation remains blocked in this environment. Invitation activation and broader OQ-041 and OQ-069 decisions remain scoped gates. Phase 16 has not started.

## Phase 15.1 checkpoint — historical

Compose health, real PostgreSQL and Mailpit, isolated clean installation, backend security regression tests and built HTTP smoke have been verified. The development database restart was deferred with active connections. Complete the [persistence procedure](../development/backend-local.md) during an agreed maintenance window or obtain owner acceptance of the deferred check. At that checkpoint Phase 15 remained partially complete until that gate was resolved. Phase 16 has not started.

## Phase 15.2 closure

Phase 15 and Phase 15.1 are complete at foundation scope. The owner verified unchanged Role, Permission and CrmUser counts after a PostgreSQL restart with the named volume preserved. See the [local procedure](../development/backend-local.md) and [verification evidence](../architecture/quality-and-validation.md). At that checkpoint Phase 16 Frontend Foundations was ready to start. Scoped policy and future feature work remain deferred.

## Phase 16 review checkpoint

The representative frontend foundation is implemented and tested. The [current state](current-state.md) records evidence and limitations. Product Owner visual acceptance remains pending. Phase 17 has not begun. Full vertical slices remain subject to the existing scope and security gates.


## Phase 16.1 review gate

The frontend refinement is ready for Product Owner visual review after recorded validation. Preserve existing backend and domain gates. Phase 17 remains planned.

## Phase 17 Contacts

The Product Owner accepted the Phase 16.1 visual implementation. Phase 16 and Phase 16.1 are complete. Phase 17 is in progress. The [Contacts implementation evidence](../development/contacts-phase-17.md) records remaining feature and quality gates. Phase 18 has not started.

## Phase 17.1

Permission governance and local administrator provisioning support the Contacts review. Owner approval of the local profile and the remaining Phase 17 functional and visual gates are pending. Phase 18 remains unstarted.
