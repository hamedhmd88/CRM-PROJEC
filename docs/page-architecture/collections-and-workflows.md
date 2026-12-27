# Collections and workflow compositions

## Advanced DataTable

The shared table composition owns visual regions. A conditional TanStack Table adapter owns row models and state transitions. Feature owners supply typed columns, cell renderers, permitted actions and server query contracts. The server owns filtering, authorization, totals and stable ordering. User preferences own supported column layout. URL state owns safe shareable filters, sort and page. Local state owns transient selection and menus.

| Family | Composition |
|---|---|
| Standard CRUD | Scoped rows, search, filters, pagination and permitted row actions |
| Advanced | Optional column order, visibility, resize and multi-sort with keyboard controls |
| Financial | Exact formatted values, currency and version context, authorized financial fields |
| Editable | Explicit save and cancel, validation and revision conflict handling |
| Audit | Read-only redacted events, stable time ordering and scoped export |
| Analytics | Metric units, period, aggregation and chart-equivalent data |
| Compact dashboard | Bounded rows with a route to the authorized full view |
| Responsive list | Labeled key fields and actions in reading order |

Toolbar, header, body, footer, pagination and selection regions are independently composed. Loading, empty, error and refresh remain local. Use semantic tables, captions, header associations and sort announcements. A grid interaction requires a separate keyboard model. Keep focus stable after updates. Sticky and pinned regions must leave content readable at zoom. Virtualization needs measured benefit, stable IDs and an accessible paginated alternative. TanStack Virtual remains conditional.

Select current page explicitly. All matching requires a supported server scope. Reset selection on filter or search changes, reconcile after refresh and remove revoked records. Bulk results preserve per-item outcomes. Export rechecks scope. Column preferences never grant access to restricted fields.

## Cell contracts

Text wraps or offers accessible full content. Entity references require independent access. Status uses text and icon with semantic color. Avatars have identity fallback. Dates and times use locale and timezone. Currency uses exact formatted values and canonical currency codes. Numbers, percentages and progress show units. Owner and assignee retain distinct meanings. Booleans have labels. Tags wrap. Actions have accessible names. Missing and restricted values use separate safe labels.

## Pipeline

The selector and filters scope stage columns. Cards show authorized identity, owner, expected close, probability and currency. Stage summaries use compatible units. A drag handle previews intent. Keyboard move and cancel remain available. Validate destination and current grant before confirmation. Restore confirmed state on rejection and reconcile uncertain results. Won and Lost use their own guarded flows. Do not persist manual ordering without approval. Allow bounded horizontal scrolling and preserve stage labels.

## Calendar and activity

Date navigation, Today, view selection and filters share a timezone context. Day, week, month and agenda show authorized events. Display all-day, overlapping and recurring events distinctly. Edit through a bounded dialog or page according to complexity. Preserve canonical dates and explicit timezone conversion. Jalali display requires boundary and leap-date validation. FullCalendar and calendar adapters remain conditional. Use an owned agenda and validated calendar grid as fallback when calendar compatibility is unresolved.

Activity timelines group by localized event time with actor attribution. Related records require independent access. Load incrementally. Preserve chronology and distinguish business activity from security audit.

## Commercial documents

TPL-008 separates operational editing from printable snapshots. Show customer, document identity, version, status, validity, related records, lines, quantity, unit, unit price, discounts, taxes, subtotal, total and currency. Use exact arithmetic and approved discount order. Preserve one currency per document and immutable issued versions. Convert only an eligible accepted version once. Cancellation preserves history and its reason. Tax jurisdiction and commercial coordination remain under their existing open decisions.

Future PDF validation covers local Geist and Vazirmatn fonts, Persian shaping, BiDi values, pagination, long rows, repeated headers and historical totals. Screen layout and print layout have independent acceptance. No document renderer is implemented.

## Reports and analytics

Report catalog, detail and personal configuration use TPL-009. Select approved datasets, metrics, grouping, filters and comparison periods. Validate field compatibility, bound requests and show freshness. Provide preview, authorized export and saved preferences where approved. Shared custom reports and arbitrary query execution remain outside current scope. Each chart has a data alternative and independent error state.

## Authentication and administration

TPL-010 covers login, invitation and recovery with safe generic messages. Public registration remains outside scope. Use a neutral identity area and a bounded form. Decorative effects cannot delay focus or obscure input.

TPL-011 and TPL-012 cover preferences, organization settings, users, roles, permissions, teams and audit. Section forms retain dirty state and explicit save or reset. Permission matrices distinguish current grants, proposed changes and pending decisions. Protect the last effective recovery authority under concurrent changes. Recheck scope and delegation on submit. Audit remains read-only. Pending grants confer no access.

## Phase 11 finalization review

Server-scoped queries own filtering, ordering, pagination and totals. Client sorting and filtering are limited to explicitly bounded complete datasets. Label page selection and all-matching selection separately. Bind all-matching selection to a server scope and revalidate on execution. Column preferences are per user, allowlisted and rechecked after grant changes. Row and bulk actions use current action grants and confirmation rules. Partial results retain item outcomes. Mobile lists preserve essential labels and access to full details.

Loading preserves authorized confirmed content where safe. Stale reads cannot replace newer state. Permission changes remove protected data immediately. Dashboard revision conflicts preserve drafts and uncertain saves reconcile before retry. Use the existing feedback matrix for required and optional Toasts. Place errors beside the field or affected region when recovery requires context. Select page, dialog, drawer or inline editing under PAT-013 and restore focus on dismissal.

Financial documents retain exact amounts, currency and immutable issued versions. Persian calendar display preserves canonical dates, timezone and Jalali boundary checks. Charts retain equivalent data tables and keyboard navigation. These contracts remain subject to implementation and accessibility verification.
