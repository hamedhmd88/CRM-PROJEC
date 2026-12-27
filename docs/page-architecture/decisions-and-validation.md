# Decisions and validation

## Decision status

PTDEC-001–012 directions are approved by the Product Owner with the conditions recorded below. Detailed specifications and runtime behavior retain their separate statuses. Approved product requirements, architecture directions, DSD, CAD and PDEC remain authoritative. Conceptual wireframes and sizes are design inputs. No implemented or verified runtime behavior is claimed.

## Quality gates

| Category | Gate A | Gate B | Evidence |
|---|---|---|---|
| Structural validation | Passed | Passed | ID and coverage checks |
| Documentation validation | Passed | Passed | Cross-references, status and scope review |
| Source inspection | Passed with scoped deferrals | Passed with scoped deferrals | Existing documentation and available public source text |
| Static visual inspection | Not Executed | Not Executed | Rendered comparison remains Phase 12 |
| Interactive inspection | Not Executed | Not Executed | Prototype interaction remains Phase 12 |
| Runtime validation | Not Applicable | Not Applicable | Documentation-only work |
| Accessibility testing | Passed with scoped deferrals | Passed with scoped deferrals | Contract review only, manual testing remains |
| Security testing | Not Executed | Not Executed | Authorization contracts reviewed, enforcement untested |
| Performance testing | Not Executed | Not Executed | Rendering and load measurements remain |
| Independent review | Not Executed | Not Executed | Technical Lead and Product Owner review pending |

Gate A passed with scoped deferrals for execution evidence. Gate B passed with scoped deferrals for design and implementation evidence. Neither gate certifies production readiness.

## Scoped deferrals

| Missing evidence | Impact | Owner and validation | Design or implementation |
|---|---|---|---|
| Rendered theme and locale comparisons | Visual fit and overflow unverified | Phase 12 compare 12 combinations | Blocks final design acceptance |
| Keyboard and screen reader behavior | Interaction accessibility unverified | Phase 12 prototype review and Phase 16/18 manual tests | Design review and implementation gate |
| Metric source quality and history | Attribution and denominator errors possible | Phase 17 validate source contracts and cohort fixtures | Blocks data-backed implementation |
| Geographic dataset license and boundary behavior | Map adoption risk | Phase 17/18 review license and coverage | Blocks map implementation |
| Grid persistence and conflicts | Layout loss possible | Phase 18 test revision, retry and permission revocation | Blocks dashboard implementation |
| Chart rendering cost and security | Performance and data exposure unverified | Phase 18/20 profile and test authorization, export and sanitization | Blocks release verification |
| Supply rendered comparisons | Visual suitability remains provisional | Phase 12 inspect licensed reference behavior | Blocks final design acceptance |
| Independent review | Implementation remains unverified | Technical Lead review of specifications | Blocks independent verification |

## Approved directions

### PTDEC-001 — Template ownership

**Status** Approved direction. Conditions remain in force.

**Recommended** Shared shell and bounded template slots. **Alternatives** Per-route layouts; universal page component.

**Trade-off** Reuse with explicit feature ownership. **Risk** Slot growth.

**Dependencies** Page Inventory, CAD, PDEC. **Affected phases** 12, 16, 18.

### PTDEC-002 — Shell navigation

**Status** Approved direction. Conditions remain in force.

**Recommended** Persistent desktop navigation and modal mobile navigation. **Alternatives** Always collapsed; fully separate mobile shell.

**Trade-off** Stable regions and focus return. **Risk** Overlay focus and navigation loss.

**Dependencies** PAT-017, Design System. **Affected phases** 12, 16.

### PTDEC-003 — Page actions

**Status** Approved direction. Conditions remain in force.

**Recommended** Primary action in page header with secondary toolbar actions. **Alternatives** All actions in toolbar; contextual menus only.

**Trade-off** Predictable action placement. **Risk** Header crowding in translation.

**Dependencies** PAT-001, PAT-002, PAGE inventory. **Affected phases** 12, 16, 18.

### PTDEC-004 — Collection presentation

**Status** Approved direction. Conditions remain in force.

**Recommended** Server-scoped table with explicit selection and bulk confirmation. **Alternatives** Client-only table; cards for every list.

**Trade-off** Bounded data and visible selection scope. **Risk** Selection drift and costly queries.

**Dependencies** Data Scope, PAT-006, table service. **Affected phases** 12, 17, 18.

### PTDEC-005 — Record and form composition

**Status** Approved direction. Conditions remain in force.

**Recommended** Stable detail regions and shared create/edit form sections. **Alternatives** Separate forms per route; modal-only editing.

**Trade-off** Preserves context and validation ownership. **Risk** Long forms and concurrent edits.

**Dependencies** PAT-019, PAT-020, record revision. **Affected phases** 12, 17, 18.

### PTDEC-006 — Workflow views

**Status** Approved direction. Conditions remain in force.

**Recommended** Bounded board and calendar with list or agenda alternatives. **Alternatives** Board-only workflow; calendar-only activity.

**Trade-off** Accessible navigation and recovery. **Risk** Cross-view state mismatch.

**Dependencies** PAT-027, PAT-028, workflow services. **Affected phases** 12, 18.

### PTDEC-007 — Visualization ownership

**Status** Approved direction. Conditions remain in force.

**Recommended** Shared chart host with scoped metric contracts and table alternatives. **Alternatives** Independent charts; table-only reporting.

**Trade-off** Consistent labels and lifecycle. **Risk** Renderer cost and misleading encodings.

**Dependencies** ECharts direction, metric service, Design System. **Affected phases** 12, 16, 17, 18.

### PTDEC-008 — Metric integrity

**Status** Approved direction. Conditions remain in force.

**Recommended** Explicit cohort, unit, currency, cutoff and attribution metadata. **Alternatives** Implicit chart defaults; preformatted values only.

**Trade-off** Auditable comparisons and unknown handling. **Risk** Source history may be incomplete.

**Dependencies** OQ-099–102, approved metric definitions. **Affected phases** 12, 17, 18, 20.

### PTDEC-009 — Geographic intelligence

**Status** Approved direction. Conditions remain in force.

**Recommended** Country aggregation and attributed country flows with ranked tables. **Alternatives** Street-level maps; globe-first presentation.

**Trade-off** Meaningful scope with limited location exposure. **Risk** Boundary and dataset licensing uncertainty.

**Dependencies** OQ-101, source attribution, RISK-016. **Affected phases** 12, 17, 18, 20.

### PTDEC-010 — Dashboard persistence

**Status** Approved direction. Conditions remain in force.

**Recommended** Per-user versioned layout with draft and explicit save. **Alternatives** Local-only preferences; automatic unversioned save.

**Trade-off** Recoverable conflicts and stable cross-device settings. **Risk** Concurrent edits and revoked widgets.

**Dependencies** OQ-100, BR-101, grid evaluation. **Affected phases** 12, 17, 18.

### PTDEC-011 — Responsive material

**Status** Approved direction. Conditions remain in force.

**Recommended** Stable logical reflow with selective glass and solid data surfaces. **Alternatives** Fixed desktop grid; glass on all surfaces.

**Trade-off** Readability and consistent motion. **Risk** RTL overflow and contrast failure.

**Dependencies** DSD-001–007, CAD, PAT, reduced motion. **Affected phases** 12, 16, 19, 20.

### PTDEC-012 — Design evidence

**Status** Approved direction. Conditions remain in force.

**Recommended** Supply as priority reference with licensed comparisons and documented deviations. **Alternatives** Single-source replication; independent styling without reference review.

**Trade-off** Traceable visual choices and licensing boundaries. **Risk** Visual fit remains unverified.

**Dependencies** Supply terms, VREF, Phase 12 review. **Affected phases** 12, 14, 16, 18, 19, 20.

## Gate B review by domain

| Category | Result | Evidence |
|---|---|---|
| B1 Research and evidence | Passed with scoped deferrals | Public documentation reviewed. Supply rendered comparison remains Phase 12. |
| B2 Template architecture | Passed | 13 bounded contracts and shell ownership documented. |
| B3 Coverage | Passed | All 20 domains mapped in the index. |
| B4 DataTable | Passed | Server scope, selection, editing, export and accessibility specified. |
| B5 Visualization and metric integrity | Passed with scoped deferrals | 13 VIZ entries and metric semantics reviewed. Source fixtures remain Phase 17. |
| B6 Geographic intelligence | Passed with scoped deferrals | Country attribution and unknown handling specified. Dataset license and coverage remain open. |
| B7 Dashboard | Passed with scoped deferrals | 7 widget contracts, persistence and conflicts specified. Runtime tests remain Phase 18. |
| B8 Design and patterns | Passed | Existing tokens, material levels, component and pattern ownership retained. |
| B9 Inclusive and responsive | Passed with scoped deferrals | Reflow and focus contracts specified. Rendered and assistive testing remain open. |
| B10 Traceability | Passed | 36 page identities and 253 feature rows reconciled. |
| B11 Figma readiness | Passed with scoped deferrals | Handoff ready for review. Proposed decisions require approval and rendered acceptance remains Phase 12. |
| B12 Repository integrity | Passed | Documentation-only changes and references reviewed. Git evidence recorded at checkpoint. |

## Gate A evidence

PDEC-001–011 directions were integrated with scoped conditions. The 30 pattern identities and 15 families remain stable. Feedback routing retains 781 scenarios. The feature map distinguishes permission context, pending grants and applicability. Seventeen high-risk acceptance scenarios remain proposed, with additional verification lenses. Existing risks and six open questions remain open. Twenty compatibility spikes remain unexecuted. RISK-018 remains open. See [pattern governance](../ui-patterns/governance-and-validation.md) and [feedback coverage](../product/requirements/feedback-coverage-matrix.md).

## Review boundary

Structural and documentation results cover the authored records. Source inspection covers repository documentation and public source documentation. Accessibility review covers specification obligations only. Static visual inspection, interactive inspection, runtime, security, performance and independent review were not executed. Missing evidence is tracked in the scoped deferrals above. The Technical Lead can review the finalized specification. PTDEC directions have Product Owner approval.

## Phase 11 finalization gate

Gate A passed with scoped deferrals. All 12 PTDEC directions have Product Owner approval. The review retained 13 templates, 13 visualizations, 23 encoding evaluations and 7 widgets. The 36-page inventory now links component, pattern, visual and prototype contexts. The widget candidate review distinguishes variants and shared encodings from unsupported capabilities. Forecast remains a weighted pipeline estimate under the existing proposed detailed metric specification. Source history, accessibility, runtime, security and performance validation remain deferred to the responsible phases. No pending grant or unresolved product question was approved. All 20 compatibility spikes remain unexecuted. RISK-019 remains open.
