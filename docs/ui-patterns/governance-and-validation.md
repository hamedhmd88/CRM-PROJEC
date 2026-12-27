# Governance and validation

## Authority and lifecycle

PAT identifiers are reserved for reusable interaction contracts. PDEC identifies proposed Pattern Architecture decisions. Existing product, CAD and DSD approvals retain their scope. The Technical Lead reviews feasibility. The Product Owner approves consequential behavior. Lifecycle follows Draft, Proposed, In Review, Approved, Deferred, Rejected and Superseded. Implementation readiness, implementation and verification require separate evidence.

Search the catalog and feature map before proposing a pattern. Record owner, affected features, reusable behavior, dependencies and test evidence. Review breaking changes with consumers. Deprecate with a replacement and migration plan. Update authoritative links and preserve historical IDs.

A pattern exception records reason, affected pattern and feature, business justification, accessibility, security and localization impact, owner, required approval, expiry and review. Use the existing contract until approval. A local exception cannot silently change global policy.

## Proposed decisions

PDEC-001–011 directions are Approved by the Product Owner in the Phase 11 instructions. Evidence comes from the linked dependencies and [pattern catalog](INDEX.md). Technical Lead review is recommended before approval.

### PDEC-001 — Canonical ownership

Repeated behavior needs one owner. The recommendation is central PAT contracts with domain applications. The alternative is independent page rules. Requires cross-owner review. The risk is drift. Dependencies include Design System and CAD-001. Affected domains are All. Relevant phases are 11, 12, 14. Future validation should check duplicate behavior and ownership. Status is Approved at direction level.

### PDEC-002 — Feedback routing

Multiple layers can duplicate messages. The recommendation is one operation owner routes by outcome and persistence. The alternative is direct toast calls. Requires operation identity. The risk is false success and duplicate announcements. Dependencies include STD-021 and feedback matrix. Affected domains are All. Relevant phases are 11, 13, 16, 20. Future validation should test passive reads and partial outcomes. Status is Approved at direction level.

### PDEC-003 — Forms

Forms need consistent recovery. The recommendation is preserve input with field and summary validation. The alternative is toast-only errors. Requires safe draft handling. The risk is lost input. Dependencies include CAD-003 and Zod direction. Affected domains are All. Relevant phases are 13, 16, 18. Future validation should test invalid and concurrent submissions. Status is Approved at direction level.

### PDEC-004 — Business actions

Destructive actions vary in impact. The recommendation is classify impact and confirm according to policy. The alternative is uniform confirmation. More domain-specific guards. The risk is unsafe deletion or financial change. Dependencies include Approved domain rules. Affected domains are Customer, Sales, Commercial, Access. Relevant phases are 13, 16, 18. Future validation should test restricted and irreversible actions. Status is Approved at direction level.

### PDEC-005 — States and recovery

Transport failure can hide a committed action. The recommendation is separate unknown outcomes and reconcile before retry. The alternative is automatic mutation retry. Requires operation status. The risk is duplicate mutation. Dependencies include ADR-004 and OQ-069, OQ-089. Affected domains are All. Relevant phases are 13, 15, 16, 20. Future validation should test lost acknowledgement and conflicts. Status is Approved at direction level.

### PDEC-006 — Collections and URL

Selections and filters can drift. The recommendation is scope selection and serialize safe canonical filters. The alternative is local state only. Requires validated URL contracts. The risk is stale selections or data leakage. Dependencies include CAD-007 conditional and permission policy. Affected domains are Customer, Sales, Audit, Intelligence. Relevant phases are 11, 13, 16, 18. Future validation should test paging, history and grant changes. Status is Approved at direction level.

### PDEC-007 — Overlays and navigation

Context and focus need predictable behavior. The recommendation is select surfaces by task impact and preserve focus. The alternative is uniform modal tasks. Contextual surfaces need dismissal rules. The risk is lost focus and dirty data. Dependencies include CAD-005 and WCAG target. Affected domains are All. Relevant phases are 11, 12, 16, 20. Future validation should test Escape, focus and mobile. Status is Approved at direction level.

### PDEC-008 — Access presentation

Visible controls can become stale. The recommendation is use current capabilities and enforce on server. The alternative is client-only visibility. Requires revocation and cache handling. The risk is disclosure after access change. Dependencies include ADR-003 and RISK-005. Affected domains are All. Relevant phases are 13, 15, 16, 20. Future validation should test session and permission revocation. Status is Approved at direction level.

### PDEC-009 — Workflows and files

Drag and upload previews can imply completion. The recommendation is confirm server outcomes with keyboard alternatives. The alternative is optimistic transitions. More explicit pending states. The risk is false progress and duplicate imports. Dependencies include CAD-007, CAD-011 and approved file policy. Affected domains are Sales, Productivity, Settings, Customer. Relevant phases are 13, 16, 18, 20. Future validation should test rejected moves and partial imports. Status is Approved at direction level.

### PDEC-010 — Motion and inclusion

Motion and direction affect comprehension. The recommendation is use existing roles with reduced motion and logical layout. The alternative is independent locale styling. Requires two-locale visual review. The risk is focus loss and rtl defects. Dependencies include DSD-005, DSD-007 and CAD-011. Affected domains are All. Relevant phases are 12, 16, 19, 20. Future validation should test themes, RTL and reduced motion. Status is Approved at direction level.

### PDEC-011 — Governance and quality

Patterns can diverge without evidence. The recommendation is review exceptions and use risk-based acceptance. The alternative is ad hoc verification. Requires maintained traceability. The risk is unsupported verification claims. Dependencies include CAD-012 and AI operating model. Affected domains are All. Relevant phases are 14, 16, 18, 20. Future validation should review traceability and recorded test evidence. Status is Approved at direction level.


## Targeted evidence

Research date 2026-12-27. The existing [external research](../component-architecture/external-research.md) and [Supply audit](../component-architecture/supply-audit.md) remain authoritative for Phase 09. The following public documentation was consulted for interaction guidance. Source implementation, visual behavior and runtime compatibility were not inspected. The Table selection page was retrieved through its versioned documentation after the latest link failed. Recheck the selected version before implementation.

| Official source | Pattern | Documentation evidence | Limitation and future validation |
|---|---|---|---|
| [WCAG 2.2](https://www.w3.org/WAI/WCAG22/quickref/) | PAT-027, PAT-028 | Target criteria for keyboard, focus and reflow | Manual conformance review remains necessary |
| [APG dialog](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/) | PAT-013, PAT-027 | Modal focus and dismissal guidance | Validate actual assistive technology behavior |
| [APG tabs](https://www.w3.org/WAI/ARIA/apg/patterns/tabs/) | PAT-016 | Tab and panel keyboard conventions | Choose activation based on content latency |
| [Radix dialog](https://www.radix-ui.com/primitives/docs/components/dialog) | PAT-013 | Documented dialog focus primitives | Integration and RTL remain untested |
| [shadcn button](https://ui.shadcn.com/docs/components/radix/button) | PAT-006 | Selective source example based on Radix | Review provenance and CRM styling before use |
| [React state](https://react.dev/learn/choosing-the-state-structure) | PAT-003, PAT-019 | State structure and avoiding redundant state | Confirm feature ownership in implementation |
| [Next loading](https://nextjs.org/docs/app/api-reference/file-conventions/loading) | PAT-007, PAT-008 | Route loading boundaries | Local refresh requires feature state |
| [Query cancellation](https://tanstack.com/query/latest/docs/framework/react/guides/query-cancellation) | PAT-008, PAT-011 | Cancellation signal guidance | Transport cancellation does not prove mutation rollback |
| [Table selection](https://tanstack.com/table/v8/docs/guide/row-selection) | PAT-009, PAT-010 | Selection state and row IDs | Server-wide matching scope requires owned contracts |
| [React Hook Form](https://react-hook-form.com/docs/useform) | PAT-003, PAT-004 | Form state and validation interface | Server validation remains authoritative |
| [Zod](https://zod.dev/) | PAT-003, PAT-004 | Schema parsing and validation | Business permissions require server checks |
| [Motion](https://motion.dev/docs/react-use-reduced-motion) | PAT-025, PAT-026 | Reduced motion preference hook | Validate CSS and chart behavior separately |
| [ECharts](https://echarts.apache.org/handbook/en/best-practices/aria/) | PAT-026 | Accessibility options for chart descriptions | Provide equivalent data and manual testing |
| [next-intl](https://next-intl.dev/docs/routing/navigation) | PAT-015, PAT-028 | Locale-aware navigation guidance | Verify project routing and state preservation |
| [CSS logical properties](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_logical_properties_and_values) | PAT-028 | Logical direction properties | Review mixed-direction content |
| [Supply](https://supply.madebyoversight.com/terms) | PAT-001, PAT-023, PAT-025 | Public terms and restricted source governance | No source access or visual runtime review |

## Future acceptance contracts

These are proposed verification scenarios linked to existing acceptance criteria. Additional checks extend the interaction review and do not change approved business rules. No application tests were executed.

| Scenario | Related acceptance | Future evidence |
|---|---|---|
| Happy path | AC-087, AC-088 · F-03-01 | Scoped list loads and counts match authorized records |
| Validation | AC-091, AC-092 · F-03-03 | Invalid input remains in fields with accessible summary |
| Permission denial | AC-047, AC-048 · F-15-04 | Revoked grant prevents update and removes protected state |
| Network failure | AC-091, AC-092 · F-03-03 | Preserve input and show local recovery |
| Conflict | AC-173, AC-174 · F-06-03 | Retain draft and compare authorized current revision |
| Unknown outcome | AC-159, AC-160 · F-05-08 | Reconcile conversion before retry |
| Partial success | AC-195, AC-196 · F-06-14 | Show per-item outcomes and retain eligible failures |
| Cancellation | AC-203, AC-204 · F-07-04 | Cancel a keyboard move without changing the stage |
| Keyboard | AC-221, AC-222 · F-07-13 | Move using controls and retain meaningful focus |
| Persian RTL | AC-345, AC-346 · F-12-02 | Verify Jalali dates and mixed-direction labels |
| English LTR | AC-504, AC-505 · F-21-01 | Search results retain scope and keyboard access |
| Themes | AC-466, AC-467 · F-19-03 | Check light, dark and system presentation |
| Mobile | AC-386, AC-387 · F-02-10 | Resize or use keyboard alternatives within bounds |
| Reduced motion | AC-372, AC-373 · F-02-03 | Show final confirmed values without animation |
| Session expiry | AC-009, AC-010 · F-01-05 | Clear protected cache and avoid automatic replay |
| File safety | AC-522, AC-523 · F-22-01 | Reject unsafe content and retain mapping |
| Concurrent administration | AC-047, AC-048 · F-15-04 | Preserve effective recovery authority under concurrent edits |

Use Vitest for pure state and formatting where compatible. Use Testing Library for component interactions and Playwright for browser boundaries. Use axe alongside manual keyboard and screen reader checks. Visual regression covers widths, themes, locales and reduced motion. Security tests cover current grants, cache isolation, redaction and file validation. Measure performance with representative datasets before setting budgets. Record commands, environment and evidence when tests eventually run.

## Anti-patterns

| Avoid | Authoritative contract |
|---|---|
| Toast on every response | PAT-001 |
| Inconsistent delete confirmations | PAT-005 |
| Toast-only field errors | PAT-003 |
| Full-page loading for local work | PAT-007 |
| Success before confirmation | PAT-019 |
| Empty states revealing hidden records | PAT-017 |
| Independent tables per page | PAT-009 |
| Lost search state | PAT-012 |
| Stale page after filtering | PAT-012 |
| Old responses overwriting newer ones | PAT-008 |
| Closing pending dialogs as cancelled | PAT-013 |
| Lost focus after dismissal | PAT-027 |
| Blocking animation | PAT-025 |
| Glass over dense data | PAT-026 |
| Mirroring every icon | PAT-028 |
| Client-only permission checks | PAT-017 |
| Optimistic financial issuance | PAT-019 |
| Fake progress | PAT-023 |
| External styles bypassing CRM tokens | PAT-029 |
| New patterns without catalog review | PAT-030 |

## Handoff

Phase 11 consumes the catalog, state contracts, action placement, tables, search, overlays, dashboard behavior and responsive requirements. Page templates remain open. Phase 12 validates rendered variants, themes, materials, motion, locales and prototypes under Supply licensing constraints. Phase 13 specifies safe outcomes, validation, conflicts, pagination, permissions, partial results and job reconciliation without treating transport details as approved here.

Phase 14 routes agents to the catalog and owner documents, preserves external provenance and requires evidence-based review. Evaluate future skill capabilities through existing governance. Phases 15–18 implement backend guards, component foundations and feature workflows after approval and compatibility spikes. Phases 19–20 verify motion, visual consistency, accessibility, localization, security and performance. Phase 11 has not started.

## Quality Gate B

Separate author-led review passes were performed after specification. Independent human or separate-agent review remains unavailable. Gate B passed with scoped deferrals at documentation level.

| Category | Result | Evidence |
|---|---|---|
| B1 Research | Passed with scoped deferrals | Official documentation and prior evidence linked. Source and runtime review remain pending |
| B2 Architecture | Passed | PAT ownership, lifecycle and shared contracts recorded |
| B3 Domain coverage | Passed | 15 families and 30 patterns specified |
| B4 Business integrity | Passed with scoped deferrals | Existing BR, permission and invariant references retained. Open policy decisions remain open |
| B5 Feedback and recovery | Passed | Existing 781 scenarios preserved. Routing, partial and unknown outcomes distinguished |
| B6 Component integration | Passed | CAD, tokens, motion, materials and external source restrictions retained |
| B7 Inclusive interaction | Passed with scoped deferrals | Keyboard, locale, theme and width requirements specified. Browser and assistive technology validation remains pending |
| B8 Traceability | Passed | 253 unique features across 22 modules mapped within eight domains |
| B9 Readiness | Passed with scoped deferrals | High-risk workflows, future acceptance and phase handoffs recorded. Implementation and independent review remain pending |
| B10 Repository integrity | Passed | Local links, identifiers, changed scope and whitespace checked |

## Validation boundaries

Structural and documentation checks were executed. Public documentation was reviewed without accessing restricted source. Source inspection of external components, rendered visual inspection, runtime compatibility, security testing, performance testing and independent review were not executed. Application testing is inapplicable to the proposed unimplemented patterns. Future validation remains required before implementation and release.

## Phase 10 finalization

The Product Owner approved PDEC-001–011 directions in the Phase 11 instructions. Approval preserves all conditions and existing business policies. PDEC-002 follows the explicit scenario-level Toast rules in PAT-001 and the feedback matrix. PDEC-009 permits only guarded low-risk optimistic cache updates and requires reconciliation of uncertain outcomes. Approval does not establish implementation, security or accessibility verification.

Gate A passed with scoped documentation deferrals. The author reviewed the 781 feedback records, 17 proposed acceptance scenarios, permission traceability and all 15 pattern families. Independent review remains pending. Runtime validation remains unexecuted.

## Pattern granularity review

The 30 existing identifiers remain stable. The family distribution follows the distinct responsibilities below. No new pattern was justified by a page or component count. Feature-specific applications retain domain rules in their owner documents.

| Family | Existing patterns | Reason to retain |
|---|---|---|
| Feedback | PAT-001, PAT-002 | Routing and persistent recovery have distinct lifetimes |
| Forms | PAT-003, PAT-004 | Ordinary forms and dependent commercial fields differ in validation |
| CRUD | PAT-005, PAT-006 | Impact classification differs from ordinary actions |
| Application states | PAT-007, PAT-008 | Initial state and background refresh require different preservation |
| DataTable | PAT-009, PAT-010 | Rendering and selection scope require separate contracts |
| Search | PAT-011, PAT-012 | Request handling and URL restoration have independent ownership |
| Overlays | PAT-013, PAT-014 | Surface choice and contextual actions have different focus behavior |
| Navigation | PAT-015, PAT-016 | Shell navigation and local panels have distinct history semantics |
| Permissions | PAT-017, PAT-018 | Action availability and session boundaries have different security effects |
| Async | PAT-019, PAT-020 | Mutation lifecycle and conflict reconciliation require separate outcomes |
| Workflow | PAT-021, PAT-022 | Board transitions and schedule or layout changes have distinct guards |
| Files | PAT-023, PAT-024 | Transfer and import/export have different validation and recovery |
| Motion | PAT-025, PAT-026 | Interaction feedback and data transitions require separate truthfulness checks |
| Inclusive | PAT-027, PAT-028 | Keyboard focus and locale adaptation require different validation |
| Governance | PAT-029, PAT-030 | Lifecycle and exceptions require separate approvals |

## Verification coverage refinement

The 17 existing proposed acceptance scenarios remain linked to the existing AC records. The following review lenses extend future verification without creating duplicate acceptance criteria. No executable tests have run.

| Lens | Existing scenario or contract | Additional future evidence |
|---|---|---|
| Validation and duplicate submission | PAT-003, AC-091, AC-092 | Retained inputs and one accepted submission |
| Permission changes | PAT-017, AC-047, AC-048 | Revoke while editing and while pending |
| Conflict and stale responses | PAT-008, PAT-020, AC-173, AC-174 | Older reads cannot overwrite newer results |
| Unknown outcome | PAT-019, PAT-020, AC-159, AC-160 | Lost acknowledgement reconciles before retry |
| Partial completion | PAT-010, AC-195, AC-196 | Retry only eligible failed items |
| Focus restoration | PAT-013, PAT-027 | Dismiss nested surface and restore logical focus |
| Keyboard movement | PAT-021, AC-221, AC-222 | Move and cancel without pointer |
| RTL and dates | PAT-028, AC-345, AC-346 | Persian labels and Jalali boundary fixtures |
| Themes and reduced motion | PAT-025, PAT-026, AC-466, AC-467 | Theme change and static final values |
| Responsive reflow | PAT-028, AC-386, AC-387 | Mobile, zoom and long labels |
| File safety | PAT-023, PAT-024 | Reject unsafe files and retain mapping |
| Session isolation | PAT-018, PAT-020 | Clear protected state on account change |

The six unresolved product questions retain their existing owners and target phases in [open questions](../product/requirements/open-questions.md). The [compatibility quality plan](../architecture/quality-and-validation.md) retains all 20 unexecuted spikes. Security-critical checks remain blocking for dependent implementation.

## Page composition handoff

The [Page Architecture](../page-architecture/INDEX.md) consumes approved PDEC directions. Page proposals retain the feedback routing, authorization and recovery contracts. New PTDEC decisions await Product Owner approval.
