# Interaction patterns

The [system contract](INDEX.md) supplies shared permissions, feedback, motion, locale, accessibility and state rules. Feature owners apply the [traceability map](domain-traceability.md). Component IDs resolve in the [inventory](../component-architecture/inventory.md). All patterns remain Proposed.

## Feedback

### PAT-001 — Feedback routing

**Classification** Global. **Components** CMP-052, CMP-053, CMP-057. **Status** Proposed.

**Trigger** Operation outcome. **Interaction** Classify intent, severity and persistence. Route field errors to fields, confirmed transient outcomes to toast and durable actions to an alert or notification. **Confirmed outcome** Announce once after confirmation. **Failure and recovery** Keep recovery visible and deduplicate by operation. **Verification** Verify passive reads stay silent and invalid fields retain focus.

### PAT-002 — Persistent recovery notices

**Classification** Global. **Components** CMP-053, CMP-055, CMP-056. **Status** Proposed.

**Trigger** Blocking or uncertain outcome. **Interaction** Show a safe persistent message with the available next action. Link authorized job status where relevant. **Confirmed outcome** Clear when resolved or acknowledged under policy. **Failure and recovery** Retain context without sensitive details. **Verification** Verify actionable partial and uncertain results remain discoverable.


## Forms

### PAT-003 — Create and edit forms

**Classification** Shared. **Components** CMP-020, CMP-021, CMP-008. **Status** Proposed.

**Trigger** Open a create or edit task. **Interaction** Initialize approved defaults or current values. Label fields and validate on interaction or submit. Submit once after valid input. **Confirmed outcome** Use confirmed values and mark clean. **Failure and recovery** Retain input, focus summary or first invalid field. **Verification** Verify invalid input, dirty exit and duplicate submit.

### PAT-004 — Dependent and complex forms

**Classification** Domain. **Components** CMP-020, CMP-010, CMP-084. **Status** Proposed.

**Trigger** Edit dependent or multi-section data. **Interaction** Show relevant fields from current choices. Explain dependencies and revalidate affected values. Group sections and use steps only for a justified sequence. **Confirmed outcome** Confirm the authoritative result and preserve valid context. **Failure and recovery** Retain values on failure and identify affected sections. **Verification** Verify monetary totals, conditional fields and backward navigation.


## CRUD

### PAT-005 — Destructive lifecycle actions

**Classification** Shared. **Components** CMP-046, CMP-053, CMP-055. **Status** Proposed.

**Trigger** Archive, delete or cancel where permitted. **Interaction** Check current state, dependencies and action grant. Explain impact and collect required reason. Request explicit confirmation for high impact. **Confirmed outcome** Refresh authorized data after confirmed outcome. **Failure and recovery** Keep record unchanged in presentation until confirmed and reconcile uncertainty. **Verification** Verify restricted deletion, cancellation and repeated confirmation.

### PAT-006 — Entity viewing and actions

**Classification** Shared. **Components** CMP-001, CMP-015, CMP-046. **Status** Proposed.

**Trigger** View, assign, activate or transition an eligible record. **Interaction** Show permitted actions with context. Validate target eligibility and dependencies. Confirm consequential changes before submission. **Confirmed outcome** Refresh the affected record and related projections. **Failure and recovery** Preserve prior state and explain safe refusal. **Verification** Verify independent target grants and audit attribution.


## Application states

### PAT-007 — Data state presentation

**Classification** Global. **Components** CMP-054, CMP-055, CMP-056. **Status** Proposed.

**Trigger** Read data or enter a route. **Interaction** Show a local skeleton on first load. Distinguish empty collection, no matches, denied, unavailable and partial data. **Confirmed outcome** Replace placeholder with authorized data. **Failure and recovery** Offer safe recovery without disclosing record existence. **Verification** Verify empty, no results, denied and unknown values.

### PAT-008 — Background refresh

**Classification** Shared. **Components** CMP-054, CMP-056, CMP-057. **Status** Proposed.

**Trigger** Refresh existing data. **Interaction** Keep last confirmed data when still authorized. Mark refresh or staleness and cancel superseded reads. **Confirmed outcome** Replace only with the latest authorized result. **Failure and recovery** Label stale data and offer retry. Remove data when access is revoked. **Verification** Verify out-of-order results and revoked access.


## DataTable

### PAT-009 — Collection table

**Classification** Shared. **Components** CMP-058, CMP-059, CMP-061, CMP-065. **Status** Proposed.

**Trigger** Browse an authorized collection. **Interaction** Load scoped rows with stable sort and bounded pagination. Apply column and row controls through feature query contracts. **Confirmed outcome** Show current count and page context. **Failure and recovery** Retain valid prior rows during safe refresh and distinguish failure. **Verification** Verify sorting, keyboard headers and narrow viewport.

### PAT-010 — Selection and bulk actions

**Classification** Shared. **Components** CMP-062, CMP-063, CMP-058. **Status** Proposed.

**Trigger** Select rows or request a bulk action. **Interaction** Identify page selection explicitly. Offer all matching only when supported. Review affected scope and action eligibility. **Confirmed outcome** Show confirmed per-item outcomes and clear completed selection. **Failure and recovery** Retain eligible failed items for review and recheck permissions. **Verification** Verify filter changes, partial success and scope changes.


## Search

### PAT-011 — Search interaction

**Classification** Shared. **Components** CMP-041, CMP-008, CMP-059. **Status** Proposed.

**Trigger** Search globally or within a collection. **Interaction** Identify search scope. Debounce only where useful, cancel old requests and reject stale responses. Offer clear and keyboard access. **Confirmed outcome** Show scoped results or no matches. **Failure and recovery** Retain query and show a local recovery action. **Verification** Verify rapid typing, empty query and permission filtering.

### PAT-012 — Filter and URL state

**Classification** Shared. **Components** CMP-060, CMP-017, CMP-036. **Status** Proposed.

**Trigger** Change a filter or sort. **Interaction** Apply allowlisted canonical values and explicit supported combinations. Reset page and selection scope. Serialize safe state and support history. **Confirmed outcome** Restore validated state on refresh and back navigation. **Failure and recovery** Remove invalid parameters safely with a visible reset option. **Verification** Verify URL round trips and no sensitive parameters.


## Overlays

### PAT-013 — Overlay selection

**Classification** Global. **Components** CMP-045, CMP-046, CMP-047, CMP-048. **Status** Proposed.

**Trigger** Open a bounded task or contextual surface. **Interaction** Choose page, dialog, drawer or popover by complexity and interruption. Set initial focus, close rules and restoration. **Confirmed outcome** Return focus to the trigger or a logical successor. **Failure and recovery** Preserve dirty input and show pending status before closing. **Verification** Verify Escape, focus containment and mobile viewport.

### PAT-014 — Contextual actions

**Classification** Shared. **Components** CMP-049, CMP-033, CMP-002. **Status** Proposed.

**Trigger** Open a menu or contextual help. **Interaction** Expose named actions in a keyboard-operable menu. Provide visible alternatives to context menus and essential tooltip content. **Confirmed outcome** Return focus after selection or dismissal. **Failure and recovery** Keep unavailable reasons accessible where safe. **Verification** Verify arrows, Escape and touch alternatives.


## Navigation

### PAT-015 — Application navigation

**Classification** Global. **Components** CMP-034, CMP-035, CMP-042, CMP-044. **Status** Proposed.

**Trigger** Navigate to a permitted route. **Interaction** Show current route and permitted groups. Preserve history and handle dirty exits. Move focus to the new content heading when appropriate. **Confirmed outcome** Show the confirmed route and current navigation state. **Failure and recovery** Retain the previous context on cancelled navigation. **Verification** Verify back, deep links and mobile navigation.

### PAT-016 — Local navigation

**Classification** Shared. **Components** CMP-036, CMP-037, CMP-040. **Status** Proposed.

**Trigger** Switch local content or follow a breadcrumb. **Interaction** Use tabs for related local panels and links for routes. Identify current location and preserve valid history. **Confirmed outcome** Show selected content with correct focus. **Failure and recovery** Keep prior panel when a transition is blocked. **Verification** Verify tab activation and meaningful breadcrumb labels.

## Feedback decision matrix

The [feedback coverage matrix](../product/requirements/feedback-coverage-matrix.md) remains authoritative for individual scenarios. Route once from the operation owner.

| Context and outcome | Channel and persistence | Action and synchronization |
|---|---|---|
| User action confirmed | Optional short toast | Refresh affected data and announce once |
| Field invalid | Inline error and summary on submit | Keep input and focus invalid fields |
| Blocking business refusal | Persistent inline alert | Explain safe correction and retain state |
| Destructive confirmation | Confirmation dialog before submission | Show impact and require current authorization |
| Pending or processing | Local indicator or job progress | Show real progress or indeterminate status |
| Partial completion | Persistent result summary | Show authorized item outcomes and safe retry |
| Outcome unknown | Persistent recovery notice | Reconcile before any retry |
| Session expired | Safe sign-in guidance | Clear protected data and reauthenticate |
| Permission denied | Safe denied state | Remove restricted data and avoid existence disclosure |
| Network interruption | Local offline or stale notice | Preserve eligible input and retry reads safely |
| Background job finished | Authorized notification or job status | Keep results discoverable when action is needed |
| Routine read or filter | Local loading and result state | No success toast |
| Informational or warning context | Inline or banner when durable | Keep relevant action visible |
| Safe reversible action | Optional toast with bounded undo | Require an authorized server reversal |

Bound toast queues, deduplicate by operation and keep important messages outside the queue. Pause dismissal during interaction. Announce ordinary changes politely and urgent ones only when warranted. Never include raw exceptions or sensitive values. A toast cannot replace field validation or durable recovery.

## Form placement and validation

Use a page for long tasks or navigation-dependent work. A dialog suits a short bounded edit. A drawer preserves surrounding context where space permits. Inline editing suits a single reversible field with explicit save and cancel. Steps require a meaningful sequence and retained values. Required labels and help remain visible. Placeholders provide examples. Validate on submit and after relevant interaction. Cross-field and server checks remain authoritative. React Hook Form and Zod follow the [form component contract](../component-architecture/specialized-components.md). Distinguish read-only from disabled and permission-restricted fields. Changes to dependent fields require a clear explanation before discarding values.

## Destructive action classification

| Class | Interaction |
|---|---|
| Reversible | Confirm only when impact warrants it. Offer undo only with supported reversal |
| Recoverable | Explain archive and restoration constraints. Retain history |
| Irreversible | Require explicit confirmation and current restricted authority |
| Administrative | Explain scope and protected-account guards. Recheck on submit |
| Financial | Show authoritative amounts and consequences. Await confirmed server state |

Apply the entity-specific policies in the [customer](../product/requirements/customer-management.md), [sales](../product/requirements/sales-lifecycle.md) and [commercial](../product/requirements/commercial-management.md) specifications. Permanent deletion remains restricted. The shared action pattern does not grant deletion, suspension or reopening.

## Collection and search state

Selection identifies current-page rows explicitly. All matching records requires a supported server scope and a stable query definition. Reset selection on search or filter changes, reconcile selected IDs after refresh, and remove inaccessible rows on permission change. Paging preserves selection only when the UI clearly describes its scope. Clear confirmed successes after bulk completion and retain eligible failures for review. Sorting has stable tie breakers. URL state contains safe allowlisted query values, page and sort. Preferences own column layout. Local state owns transient menus and selection. Query caches are scoped to the current session. Clear and reset filters have distinct visible effects. Back and forward restore validated state. Global search respects independent resource scopes and never reveals hidden counts.

## Overlay selection matrix

| Surface | Appropriate use | Focus and dismissal |
|---|---|---|
| Page | Complex or long task | Route focus and dirty exit guard |
| Dialog | Short focused task | Modal focus, Escape when safe, restore trigger |
| Alert dialog | High-impact confirmation | Name impact, focus safe action, require explicit confirm |
| Drawer or sheet | Contextual editing or navigation | Modal when blocking, logical edge and restore focus |
| Popover | Small contextual controls | Position within viewport and dismiss predictably |
| Menu or context menu | Named actions | Arrow navigation and visible alternative |
| Tooltip | Supplemental help | Available on focus and hover, never essential alone |
| Command palette | Scoped search and action discovery | Named dialog, keyboard results and safe dismissal |

Avoid nested modal tasks. Dirty exits require a discard decision. A pending operation cannot be presented as cancelled merely because its surface closes. Portals inherit direction and theme. Use Design System layer ownership. Mobile surfaces fit the viewport and preserve access to actions.

## Navigation conventions

Keep module organization and route decisions with the existing page inventory. Navigation links identify routes and current location. Local tabs identify panels and follow the relevant keyboard pattern. Sidebar collapse preserves accessible names. Quick Create opens only authorized tasks. Language and theme changes preserve safe state. Browser history and deep links restore permitted context. Focus moves to meaningful content after navigation and returns to a logical trigger after contextual dismissal.

## Cross-pattern consistency review

| Potential conflict | Resolution |
|---|---|
| Create and edit | PAT-003 shares validation and dirty state. Edit retains the current revision |
| Delete and archive | PAT-005 applies entity policy and distinguishes recovery from permanent deletion |
| Confirm and cancel | PAT-013 preserves dirty input and distinguishes closing a surface from cancelling work |
| Dialog and drawer | Select by task scope and focus needs under PAT-013 |
| Field error and toast | PAT-003 keeps field errors inline. PAT-001 prevents duplicate announcements |
| Initial load and refresh | PAT-007 uses initial placeholders. PAT-008 retains authorized confirmed data |
| Empty and no matches | PAT-007 distinguishes collection state from query state |
| Selection and bulk | PAT-010 identifies page or matching scope and rechecks eligibility |
| Search and filter | PAT-011 owns requests. PAT-012 owns safe URL state and page reset |
| Denied and not found | PAT-017 follows disclosure policy and avoids revealing restricted existence |
| Retry and unknown outcome | PAT-020 reconciles before retrying an uncertain mutation |
| Optimistic and confirmed | PAT-019 requires authoritative confirmation for sensitive transitions |
| Notification and toast | PAT-001 distinguishes durable recipient records from transient feedback |
| Progress and job | PAT-023 and PAT-024 show measured transfer and actual processing state |
| Motion and focus | PAT-025 keeps focus and interaction immediate |
| Direction and icons | PAT-028 mirrors directional meaning only |

The shared contracts resolve presentation conflicts. Domain rules retain authority over permitted operations. Exceptions require the review in PAT-030.

## Collection interaction details

Initialize from authorized server data and validated URL state. Use stable row identities and a deterministic tie breaker. Server pagination owns totals and page limits. Client pagination is suitable for bounded loaded collections. Reset to the first page when search, filters or page size changes. Apply multi-sort only where users can inspect and remove each sort key.

Column visibility, ordering and resizing belong to user preferences when supported. Keep required identity columns visible. Provide keyboard controls for reordering and resizing. Sticky headers and optional pinned columns must preserve readable content at narrow widths. Row actions check current capabilities. Expansion retains focus and identifies the expanded row. Inline edits require explicit save or cancel and revision conflict handling. Virtualization needs measured benefit and a reliable keyboard alternative.

Select visible rows using a labeled page control. Show an indeterminate state for mixed selection. All matching selection requires a server-supported query snapshot or equivalent scope contract. Clear selection when scope changes. On permission change remove inaccessible selection immediately. After a bulk result clear successes and retain eligible failures. Never treat a displayed count as authority.

## Form interaction details

Create forms use approved defaults and distinguish unknown values from zero. Edit forms initialize from the authorized current revision. Label required and optional inputs explicitly. Use help text for formats and constraints. Validate on submit and after relevant interaction. Cross-field errors identify all affected controls. Server validation can reject a locally valid value. Duplicate detection shows only authorized matches and requires the approved resolution path.

A dirty form retains input after recoverable failure. Cancel or navigation asks before discarding changes. Reset restores the stated initial values after confirmation when needed. Pending submission prevents duplicate activation. On confirmed success update the authorized view and mark the form clean. Disabled, read-only and restricted fields have distinct behavior. Conditional fields revalidate when dependencies change. Avoid silently deleting hidden values. Sensitive values follow the owning security policy.

## Search and URL details

Global search spans independently authorized resources. Local search remains within the current collection. Use explicit submission or bounded debounce according to cost. Minimum query requirements come from the owning search contract. Cancel superseded reads and reject late responses. Offer clear and reset controls with distinct semantics. Advanced filters support only approved operators. Expose active filters and their AND or OR grouping. Recent searches and saved views require approved scope and retention. Serialize canonical safe values, validate on entry and restore browser history. Exclude credentials and sensitive free text from URLs.

## Feedback routing attributes

| Operation and outcome | Severity | User initiated | Persistence and action | Retry and state | Audit |
|---|---|---|---|---|---|
| Save confirmed | Success | Yes | Optional toast, no action required | Refresh confirmed record | Owning service |
| Field invalid | Error | Yes | Inline until corrected | Retain input and resubmit after correction | No business success |
| Policy refusal | Warning or error | Yes | Persistent explanation when blocking | Preserve state, retry only after eligibility changes | Policy-owned |
| Read refresh | Neutral | No | Local loading or stale state | Safe bounded read retry | No mutation |
| Mutation uncertain | Warning | Yes | Persistent status and reconciliation action | Keep last confirmed state, prevent unsafe retry | Reconcile operation |
| Bulk partial | Warning | Yes | Persistent item summary | Retry eligible failures only | Per-item outcomes |
| Session expired | Warning | Either | Sign-in guidance | Clear protected state, reauthenticate | Security policy |
| Access denied | Error | Either | Safe denied state | Remove restricted data | Security policy |
| Job complete | Information or error | Either | Authorized durable status when action is needed | Refresh job state | Job owner |
| Network interruption | Warning | Either | Local persistent status while blocked | Preserve safe input and distinguish unknown mutation | Operation owner |
| Reversible action | Success | Yes | Optional bounded undo | Recheck authority before reversal | Reversal policy |

The [feedback coverage matrix](../product/requirements/feedback-coverage-matrix.md) remains the source for scenario-specific channels. A message remains discoverable when a user must act later. Read-only refresh does not create business audit events.

## Phase 10 feedback clarification

STD-021 and the [feedback coverage matrix](../product/requirements/feedback-coverage-matrix.md) govern routing. The operation owner emits one outcome. A required Toast is required only where the authoritative scenario explicitly names Toast. An optional Toast is permitted after confirmed user action where the scenario permits it. Persistent and field feedback remain available independently. Passive reads, filters and background refresh produce no success Toast.

| Operation | Default channel and conditions |
|---|---|
| Create and edit | Field errors and summary on failure. Confirmed change uses the scenario channel, including required or optional Toast where specified |
| Delete, archive and restore | Confirm impact when required. Report confirmed outcome through the scenario channel. Keep blocking refusal persistent |
| Bulk and assignment | Show scope before submission. Keep partial results and failed items discoverable. Toast may summarize confirmed completion |
| Ownership transfer | Confirm eligible destination and authority. Persist a refusal or unresolved outcome |
| Login and logout | Route to confirmed session state. Show safe inline errors and expiry guidance |
| Invitation and password recovery | Use generic safe status and inline validation. Keep required recovery guidance visible |
| User and permission administration | Confirm sensitive changes, show safe persistent refusals and refresh current grants after success |
| Settings and dashboard layout | Show dirty and pending states. Acknowledge confirmed save through the applicable scenario channel |
| Pipeline transition | Show provisional move and confirmed stage. Restore on refusal and retain conflicts |
| File upload | Show real progress or indeterminate processing. Keep failed items and safe retry visible |
| Import and export | Show job status, authorized results and partial errors. Preserve mapping and discoverable downloads where authorized |
| Financial operations | Confirm exact values and version. Await authoritative issuance or cancellation |
| Copy | Acknowledge a successful clipboard action locally where useful. Show a safe fallback on failure |
| Background job | Use authorized persistent status or Notification Center when the scenario requires discovery |
| Network interruption | Show local stale or offline state. Reconcile uncertain mutations before retry |
| Session expiration | Clear protected state and offer safe sign-in guidance |
| Partial or unknown outcome | Use persistent item summary or reconciliation guidance. Never claim complete success |

The table supplies routing guidance. Feature scenarios retain their exact channels and approved conditions. Use inline validation, persistent alerts, confirmation dialogs, status updates, progress and Notification Center where appropriate. Toasts never replace critical recovery. The [Design System](../design-system/interface-and-visualization-foundations.md) owns semantic colors, typography, spacing, icons, material, motion and accessible announcements. Respect both themes and directions. Supply Status Toaster and Notification Stack remain governed visual references.
