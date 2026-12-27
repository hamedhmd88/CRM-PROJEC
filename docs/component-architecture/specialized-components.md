# Specialized component architecture

## Forms

Native controls own input semantics. Field associates label, description and error IDs and sets invalid state. Shared controls accept value, change and blur without requiring React Hook Form. A feature adapter connects controlled inputs to form state. Zod schemas validate at the trust boundary on the server and may provide matching client feedback. The server remains authoritative for permission, uniqueness and business rules.

A feature maps API errors to safe field errors and a summary for non-field errors. Focus the summary or first invalid field after submission. Preserve values after failure. Track dirty state and request confirmation before leaving with unsaved changes. Disable duplicate submission while pending and use server idempotency where the operation requires it. Read-only fields retain their values. Localize error codes at the presentation boundary. Toasts never replace field errors.

## DataTable

The headless TanStack Table candidate supplies row models and state transitions. Shared visual table owns native table markup, caption, column headers, empty and loading states. The toolbar owns reusable search and filter controls. Feature owners supply typed columns, safe cell renderers, filters, row actions and server query contracts. The engine cannot authorize a row action.

TableState contains sort descriptors, filters, page index and size, selected row IDs and optional column visibility, order and width. Keep state controlled for URL and server queries. Local uncontrolled defaults suit bounded in-memory datasets. Stable row IDs survive paging. Define selection scope explicitly and revalidate every bulk action on the server. Use accessible buttons for sort and expose aria-sort. Expandable content has an identified control. Editing needs explicit save, cancel and conflict handling.

Server pagination owns totals and stable sorting. Cancel stale requests and preserve the last confirmed result during refresh with a visible pending state. Search is debounced with an explicit clear action. Serialize safe filters to URL state without sensitive values. Permission-aware menus reflect server-provided capabilities. Format money, dates and numbers through locale services. Use logical positioning for pinned columns. Column resizing has keyboard alternatives. On narrow screens use a labeled responsive list or horizontal scrolling with visible context.

Virtualization is conditional on measured row count and rendering cost. Verify variable heights, focus retention, screen reader position, overscan and keyboard navigation. Provide a paginated alternative when windowing prevents reliable access. Test empty, error, loading, offline and permission states separately.

## Feedback

A feature submits a typed outcome to the unified Feedback Service. It routes transient messages to the toast presenter, field errors to forms, durable information to alerts or Notification Center and destructive confirmation to a dialog. Audit events remain server-owned records. The presenter never emits success before confirmed completion. A single operation owner deduplicates messages using an operation key.

Support success, error, warning, information, neutral, pending, progress, partial success and action required. Bound the queue and preserve important messages outside it. Pause dismissal during interaction and provide explicit dismissal. Use polite announcements for ordinary updates and assertive announcements only when urgent. Avoid repeated announcements on progress ticks. Retry and undo require safe, authorized operations. Render localized messages and solid fallback surfaces. Sonner is a conditional adapter behind the service. Supply Status Toaster is a visual reference only.

## Visualization

ECharts First applies to analytical charts. A chart container owns initialization, resize observation, theme and locale updates, and disposal. Feature owners provide authorized data with units, period, aggregation and missing-value meaning. Render a data table or equivalent summary with keyboard-accessible controls. Provide loading, empty and error states. Use semantic colors with labels and patterns. Do not interpolate absent data as zero.

Native progress semantics and CSS serve simple progress bars. SVG can render labeled rings and sparklines with text equivalents. Goal rings require actual targets. A liquid gauge needs meaningful measured data and a static alternative. Animated metrics retain the confirmed final value and honor reduced motion. KPI cards display period and comparison context. Funnel stages require consistent denominators. Activity timelines use real chronology and localized timestamps. Geographic flows require licensed data, meaningful geographic links and a ranked table. MapLibre and WebGL remain conditional. Detailed chart and dashboard patterns belong to Phase 11.

## Motion

The [Motion System](../design-system/motion-system.md) owns timing, easing and reduced motion roles. CSS handles hover, press, focus, disclosure and simple status transitions. Motion is conditional for layout and shared transitions. GSAP requires a justified advanced timeline and separate review.

| Family | Trigger and owner | Interruption and reduced motion |
|---|---|---|
| Actions and fields | CSS on interaction | Reverse immediately and keep focus visible. Remove movement when reduced |
| Overlay | Primitive on open and close | Restore focus promptly. Use immediate visibility when reduced |
| Feedback | Presenter on confirmed outcome | Replace or dismiss safely. Use static status when reduced |
| Tables and lists | Feature on explicit change | Avoid animating dense rows. Keep actions available |
| Workflow | Feature on drag or keyboard move | Cancel without committing. Provide buttons and static position |
| Charts and metrics | Container on new confirmed data | Cancel stale transitions. Render final values immediately when reduced |
| Skeleton | CSS while waiting | Stop on resolution. Use a static placeholder when reduced |

Avoid continuous decoration, animated blur and layout thrashing. Logical direction follows locale. Keep interaction available during transitions. Verify light, dark and system themes, reduced transparency and device performance. Selective glass is restricted to the approved material levels.

## Commercial and file workflows

The feature owns line items, discounts, taxes, exact decimal calculations and authoritative totals. Money Display receives formatted values and currency. Never calculate authoritative totals in a generic component. File Upload selects files locally and reports actual transfer progress where available. Server validation checks type, size, permissions and storage policy. Do not trust the client MIME type. Keep files private and use safe previews for supported formats. Import Preview shows validated rows and errors before confirmation. Export Control requests only authorized data. Job states, cancellation and retry reflect actual server outcomes.

## Workflow

Kanban and calendar views receive typed items and allowed transitions. Feature services validate moves, stage rules and timezone handling. Drag handles supplement keyboard move controls. Calendar display supports Gregorian and Jalali locale views, with explicit timezone conversion and recurrence validation. Task items expose status, deadline and assignee in text. Pending changes and conflicts remain visible until confirmed.

## Motion role assignment

| Interaction | Existing semantic role | Behavior |
|---|---|---|
| Hover and press | motion.interaction.hover and motion.interaction.press | Immediate focus with reversible CSS feedback |
| Dialog, menu and drawer | motion.overlay.enter and motion.overlay.exit | Restore focus and remove hidden interactive elements |
| Disclosure | motion.layout.expand and motion.layout.collapse | Reverse on interruption |
| Feedback | motion.feedback.appear and motion.feedback.dismiss | Announce confirmed changes once |
| Charts, metrics and progress | motion.data.update | Cancel stale interpolation and show the final value when reduced |
| Navigation | motion.page.transition | Optional transition with immediate content availability |

All roles resolve through the [Motion System](../design-system/motion-system.md). Use immediate state changes for reduced motion. Drag and resize stay operable with keyboard controls. Avoid animating dense rows and background blur.
