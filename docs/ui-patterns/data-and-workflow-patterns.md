# Data and workflow patterns

These contracts inherit the [system rules](INDEX.md) and [feature mapping](domain-traceability.md). Feature services own authorization, transactions and audit. All new patterns remain Proposed.

## Permissions

### PAT-017 — Action availability

**Classification** Global. **Components** CMP-053, CMP-055, CMP-001. **Status** Proposed.

**Trigger** Present a resource action. **Interaction** Use current capabilities and state. Enable allowed actions, disable explainable temporary restrictions and hide sensitive unavailable actions. Server rechecks every request. **Confirmed outcome** Reflect current authorized state. **Failure and recovery** Remove restricted data and actions when grants change. **Verification** Verify no hidden counts or client-only authorization.

### PAT-018 — Session boundary

**Classification** Shared. **Components** CMP-055, CMP-053, CMP-020. **Status** Proposed.

**Trigger** Session expires or access is revoked. **Interaction** Stop protected requests, isolate or clear session-scoped caches and show safe sign-in guidance. Preserve only policy-safe draft context. **Confirmed outcome** Resume only after fresh authorization. **Failure and recovery** Do not disclose account existence or replay mutations automatically. **Verification** Verify expiry during a form and another user signing in.


## Async

### PAT-019 — Asynchronous mutation

**Classification** Shared. **Components** CMP-057, CMP-052, CMP-053. **Status** Proposed.

**Trigger** Submit a user operation. **Interaction** Guard duplicate submission, show local pending state and retain inputs. Track operation identity when available. Await authoritative outcome. **Confirmed outcome** Refresh affected authorized data and route feedback once. **Failure and recovery** Classify validation, denial, conflict and unknown outcome separately. **Verification** Verify timeout after server commit and safe reconciliation.

### PAT-020 — Conflict and recovery

**Classification** Shared. **Components** CMP-053, CMP-056, CMP-046. **Status** Proposed.

**Trigger** Receive a conflict or uncertain result. **Interaction** Keep local input and last confirmed state. Fetch authorized current status before retry. Offer compare, reload or reapply when supported. **Confirmed outcome** Confirm only the resolved server state. **Failure and recovery** Keep uncertainty visible when reconciliation is unavailable. **Verification** Verify concurrent edits and expired permissions.


## Workflow

### PAT-021 — Board transitions

**Classification** Domain. **Components** CMP-077, CMP-078, CMP-095. **Status** Proposed.

**Trigger** Move a deal or task. **Interaction** Start from a named handle or keyboard action. Show valid destinations and validate current grant and stage rules. Submit the intended transition. **Confirmed outcome** Move to confirmed destination and refresh projections. **Failure and recovery** Return to confirmed location on rejection or reconcile uncertainty. **Verification** Verify invalid drop, keyboard move and probability rules.

### PAT-022 — Schedule and layout changes

**Classification** Domain. **Components** CMP-079, CMP-075, CMP-083. **Status** Proposed.

**Trigger** Change schedule or widget layout. **Interaction** Edit a bounded time or layout proposal using pointer or keyboard. Check timezone, grid constraints and permissions. Save a versioned change. **Confirmed outcome** Persist confirmed layout or event state. **Failure and recovery** Restore confirmed state and explain conflicts. **Verification** Verify DST, Jalali dates and keyboard resizing.


## Files

### PAT-023 — File transfer

**Classification** Shared. **Components** CMP-018, CMP-088, CMP-089. **Status** Proposed.

**Trigger** Select or upload an attachment. **Interaction** Validate visible type and size guidance. Send through authorized transfer. Show real byte progress only when available, then processing status. **Confirmed outcome** Show validated attachment after confirmation. **Failure and recovery** Preserve safe retry or cancellation status and reject unsafe preview. **Verification** Verify invalid type, scanning failure and cancellation.

### PAT-024 — Import and export

**Classification** Domain. **Components** CMP-090, CMP-091, CMP-057. **Status** Proposed.

**Trigger** Prepare an approved import or export. **Interaction** For Contacts import, map allowed columns, validate and preview duplicates. Confirm authorized scope and supported overwrite policy. Export only allowlisted fields. **Confirmed outcome** Show per-row results or authorized download when ready. **Failure and recovery** Retain mapping and report partial results with safe recovery. **Verification** Verify duplicate handling, formula safety and scoped export.


## Motion

### PAT-025 — Interaction motion

**Classification** Global. **Components** CMP-002, CMP-045, CMP-031. **Status** Proposed.

**Trigger** Hover, press, disclose or dismiss. **Interaction** Use existing interaction and overlay roles. CSS handles simple transitions. Focus and actions remain immediate. **Confirmed outcome** Finish in the real interaction state. **Failure and recovery** Reverse from current state or render immediately for reduced motion. **Verification** Verify interruption, focus and reduced motion.

### PAT-026 — Data motion and visualization

**Classification** Shared. **Components** CMP-068, CMP-071, CMP-074, CMP-076. **Status** Proposed.

**Trigger** Present a confirmed metric or chart update. **Interaction** Use ECharts First for analytical charts and native or SVG for simple indicators. Label units, scope and missing values. Provide equivalent data. **Confirmed outcome** Render confirmed values with optional data motion. **Failure and recovery** Show static values and safe error or empty states. **Verification** Verify reconciled totals, resize, RTL labels and reduced motion.


## Inclusive

### PAT-027 — Keyboard and focus

**Classification** Global. **Components** CMP-045, CMP-049, CMP-078. **Status** Proposed.

**Trigger** Interact without a pointer. **Interaction** Use semantic controls, visible focus, meaningful names and predictable tab order. Restore focus after dismissal. Provide keyboard move controls. **Confirmed outcome** Announce meaningful state changes once. **Failure and recovery** Keep focus in a useful location after errors or removal. **Verification** Verify keyboard and manual screen reader scenarios.

### PAT-028 — Locale and responsive adaptation

**Classification** Global. **Components** CMP-017, CMP-058, CMP-043, CMP-068. **Status** Proposed.

**Trigger** Change language, theme or available width. **Interaction** Use logical properties and locale formatting. Preserve safe draft state and canonical values. Adapt tables, overlays and charts to available space. **Confirmed outcome** Render correct direction, theme and localized labels. **Failure and recovery** Retain input and explain unsupported date conversion safely. **Verification** Verify Persian RTL, English LTR, themes and narrow widths.


## Governance

### PAT-029 — Pattern lifecycle

**Classification** Global. **Components** CMP-020, CMP-058. **Status** Proposed.

**Trigger** Propose or revise interaction behavior. **Interaction** Inspect existing catalog and feature mapping. Record owner, evidence, reuse and validation. Review changes with responsible authorities. **Confirmed outcome** Publish approved specification and synchronize references. **Failure and recovery** Keep proposed, rejected and superseded history distinct. **Verification** Verify identifier uniqueness and traceability.

### PAT-030 — Pattern exceptions

**Classification** Exceptional. **Components** CMP-020, CMP-053. **Status** Proposed.

**Trigger** Request a scoped deviation. **Interaction** Record pattern, feature, business reason and accessibility, security and locale impact. Set owner, approval and review date. **Confirmed outcome** Apply only the approved scope and retain a migration plan. **Failure and recovery** Use the existing pattern until approval is recorded. **Verification** Verify expiry and no global behavior drift.

## Permission presentation

Enable only currently authorized actions. Disable an action with an explanation when the reason is safe and the action is temporarily unavailable. Hide sensitive capabilities or records when disclosure would reveal restricted information. Read-only views retain accessible values. Recheck action-specific grants and Data Scope at each protected operation. When grants change, remove restricted cached data and actions, preserve only safe draft content and stop pending follow-up actions. Pending grants confer no access. Server enforcement remains mandatory.

## Async outcome and recovery matrix

| Outcome | Presentation | Recovery |
|---|---|---|
| Validation failure | Field and summary | Correct input |
| Authorization failure | Safe denied state | Recheck access or sign in |
| Business refusal | Persistent safe explanation | Change eligible input or stop |
| Conflict | Preserve local changes and show current version where authorized | Compare or reload before reapplying |
| Transport failure on read | Local error or stale data | Bounded retry for safe reads |
| Transport failure after mutation | Outcome unknown | Reconcile authoritative status before retry |
| Confirmed failure | Safe error with correlation where available | Retry only if supported |
| Partial success | Persistent item summary | Retry eligible failures only |
| Cancellation requested | Show requested or confirmed status accurately | Reconcile if cancellation is uncertain |

Use bounded backoff for safe reconnects and reads. SSE reconnection refreshes authorized state and deduplicates events. Never automatically replay sensitive mutations. Optimistic changes require justified rollback and consistency guarantees. Financial issuance, order confirmation, lead conversion, permission changes and irreversible deletion wait for confirmation. Phase 13 owns exact API outcomes and idempotency mechanisms.

## Workflow constraints

A board shows valid stage destinations from current policy. A drag preview is provisional. Use keyboard move controls and cancel without changing the domain record. Stage transitions preserve approved probability reset and historical override rules. Do not persist manual Kanban ordering without approval. Assignment checks source and target eligibility. Calendar events use explicit timezone and Gregorian or Jalali conversion. Widget resizing respects bounds and permissions and persists only confirmed preferences.

## Files and progress

Check displayed type and size guidance locally. Server validation, private storage, scanning and download authorization remain authoritative. Preview only safe supported content. Contacts-first import requires mapping, validation, duplicate review and explicit approved overwrite rules. Export uses current Data Scope and allowlisted fields. Show actual byte progress when available and indeterminate processing otherwise. Cancellation depends on confirmed job state. Preserve row errors and report partial completion. Supply Upload Queue and Format Save inform general interaction research under the [source governance](../component-architecture/supply-audit.md).

## Motion and material

The [Motion System](../design-system/motion-system.md) owns roles. Use motion.interaction.hover and motion.interaction.press for bounded feedback, motion.overlay.enter and motion.overlay.exit for overlays, and motion.layout.expand and motion.layout.collapse for disclosure. motion.feedback.appear and motion.feedback.dismiss govern notices. motion.data.update serves confirmed data changes. CSS handles simple transitions. Motion is conditional for complex layout and GSAP for justified timelines. Reverse or cancel on interruption. Focus and actions remain immediate. Use static values for reduced motion. Avoid animated blur and continuous decoration. Operational data uses solid surfaces. Premium Glass and Expressive Glass remain selective. Supply is a research reference with licensing gates. ECharts First remains the chart direction and accessible data alternatives are required.

## Inclusive behavior

Use WCAG 2.2 AA as the target. Provide names, descriptions, visible focus, logical tab order, keyboard alternatives and non-color status cues. Restore focus after overlays. Use restrained live announcements and test with assistive technology. English uses Geist and Persian uses Vazirmatn under local hosting direction. Format numbers, percentages, currencies and dates with locale-aware services while keeping canonical values. Isolate email, URL, SKU and identifiers. Mirror directional navigation where meaning follows reading order. Preserve logos, geographic maps and non-directional symbols. Chart axes follow data meaning. Locale and theme changes preserve safe drafts and selected context.

Validate widths 320, 390, 600, 768, 820, 1024, 1280, 1440, 1920 and ultrawide. Adapt tables to labeled lists or horizontal scrolling, overlays to the viewport, calendars to agenda views and charts to their containers. Keep keyboard alternatives for drag and resize. Support zoom, reflow, touch targets, forced colors and reduced transparency where relevant. Runtime verification remains pending.

## Governance

The [governance record](governance-and-validation.md) owns review, exceptions, decisions and future acceptance. Feature convenience cannot override a global contract. Record scope and approval before any exception. Keep behavior, source provenance and tests synchronized with the component and Design System owners.

## Motion interaction contracts

Hover and press use the interaction roles and reverse immediately on release. Focus is visible immediately. Selection and toggle communicate the actual control value. Disclosure uses layout roles and retains the expanded state for assistive technology. Overlay entry and exit use overlay roles and restore focus without waiting for animation.

Drag previews follow pointer or keyboard intent and return to confirmed position after rejection. List reorder persists only where approved. Data and progress transitions use confirmed values and motion.data.update. Skeletons remain static under reduced motion. Route transitions use motion.page.transition only when justified. Stagger is bounded by the existing motion primitives and never delays access. Cancel transitions on unmount and avoid layout thrashing. Supply references inform general principles under the [licensing gate](../component-architecture/supply-audit.md).

## Optimistic update governance

A visual drag preview communicates intent. A pending business state records an unconfirmed request. A client cache update changes local presentation only. Confirmed authoritative state requires the owning service response.

Consider an optimistic cache update only for low-risk operations with a restorable prior state, clear failure representation, duplicate control, current server authorization and concurrent reconciliation. Label pending changes and restore or reconcile on failure. Avoid optimistic confirmation for financial issuance, order confirmation, lead conversion, permission changes, irreversible deletion and sensitive administration. Unknown outcomes require authoritative reconciliation before unsafe retry. OQ-069 and OQ-089 retain their existing decision boundaries.
