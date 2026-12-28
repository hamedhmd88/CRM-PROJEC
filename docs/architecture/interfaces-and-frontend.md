# Application interfaces and frontend

## Application boundaries

Route Handlers expose explicit HTTP resources, streaming, downloads and integrations. Server Actions serve first-party interactive mutations. Server Components call authorized services directly. All entry points validate inputs, authenticate, evaluate current permission and scope, invoke one owning operation and map safe results. Services own transactions and audit intent. Queries select minimal DTOs. Domain policy is independent of HTTP. Avoid a separate backend framework.

Use GET for reads, POST for commands or creation, PATCH for permitted changes and DELETE only for approved deletion. Use explicit transition operations for lifecycle changes. Version public HTTP contracts when compatibility requires it. Use opaque IDs, allowlisted filters and sort keys, bounded page sizes and stable cursors. Attach a correlation ID. Bind idempotency keys to actor, command and payload. Upload and download through authorized handlers. Asynchronous operations return an operation identity and status location.

Success responses carry data and optional pagination or operation metadata. Errors use a Problem Details inspired envelope with status, stable code, safe message key, field errors and correlation ID. Use 400 for malformed input, 401 for missing authentication, 403 or policy-safe 404 for denied access, 409 for conflicts, 429 for rate limits and 5xx for unexpected failures. Partial results identify each item outcome. Lost acknowledgements produce an uncertain operation reference and reconciliation path. Never expose raw exceptions or stack traces. Review OpenAPI for externally consumed contracts in Phase 13. Shared schemas can generate descriptions when useful.

## State ownership

| State | Owner |
|---|---|
| Persistent records | PostgreSQL and authorized services |
| Interactive server state | TanStack Query when needed |
| Forms | React Hook Form and Zod adapters |
| Search, sort and pagination | URL when shareable |
| Local interaction | React state |
| Small shared client concerns | Context |
| Preferences | Server persistence with client synchronization |
| Complex client-only state | Evaluate a store only with evidence |

App Router composes public authentication routes and the protected shell. Server Components are the default. Client boundaries contain browser APIs, forms, charts and interaction. Provide loading, error and Suspense boundaries around request-time work. The shell can be static while authenticated content resolves at request time. Server authorization remains mandatory even when a route is hidden.

Prefer native Fetch with a narrow typed wrapper for status, cancellation, correlation and safe error mapping. Axios is conditional on a specific unmet requirement. Query keys include resource, normalized parameters and session scope. Construct server query clients per request if hydration is needed. Avoid separate Next persistent caches for the same personalized data. Invalidate affected queries after confirmed mutations. Optimistic changes suit reversible low-risk interactions with rollback. Reconcile uncertain outcomes using operation IDs. Cancel requests and clear caches on logout, account change or revoked access. Refresh grants and remove now inaccessible views.

## UI ownership

Native HTML provides semantics. Radix provides accessible interaction primitives where needed. Select shadcn/ui source deliberately and own its maintenance. Project primitives own variants, semantic tokens and focus behavior. Shared composition may use primitives. Feature components own business interactions. Layouts and templates own recurring spatial structure. Shared UI never imports features or server logic.

Tailwind and CSS custom properties expose semantic design tokens. Theme providers coordinate light, dark and system preferences. Evaluate next-themes with hydration tests. Define visual values in Phase 08. Premium visual direction includes selective frosted surfaces, restrained grain, semantic color and smooth motion. Maintain contrast and provide reduced-motion alternatives. Use CSS transitions first and Motion for complex layout or entrance behavior. GSAP and WebGL require specific evidence. Avoid library styling scattered through features.

## Forms and tables

Use React Hook Form for interactive forms and Zod for client feedback and independent server validation. Separate form, transport and persistence models. Support conditional fields, nested arrays, financial lines, async validation with cancellation and localized field errors. Preserve dirty state and warn before leaving unsaved changes. Disable duplicate submissions while pending and use server idempotency for consequential actions. Label controls and move focus to relevant errors.

TanStack Table is the proposed basis for reusable table behavior. Feature owners define typed columns, filters, actions and resource DTOs. Use server sorting, filtering and pagination for large data. Support local mode for bounded data. Persist column visibility, order and width when required. Selection and bulk actions retain explicit IDs and recheck permission. Provide accessible headers, keyboard controls, responsive alternatives and RTL support. Virtualize only after measurement. Avoid a universal component contract before feature needs are known.

## Feedback

Normalize validation, domain, authentication, authorization, conflict, infrastructure, partial and uncertain results. A project-owned feedback service maps stable codes to localized messages. Use inline errors for fields, banners for persistent issues, confirmation dialogs for consequential actions, skeletons for loading, and toasts for transient confirmed outcomes. Sonner remains conditional. Deduplicate feedback across local and global handlers. Progress and action-required states remain visible. Offer retry or undo only where safe. Notifications and audit records retain separate durable responsibilities. Announce status accessibly and respect reduced motion.

## Localization and time

Use next-intl for locale routing and message namespaces by domain and shared UI. Use Intl for numbers, currencies, dates and pluralization where appropriate. Store canonical machine values. Render Persian and English with appropriate typography, dir attributes, logical CSS, bidi isolation and directional icons. Test overlays, charts, focus order and mixed identifiers in both directions. Localize error codes at presentation boundaries.

Store instants with timezone-aware timestamps, civil dates as dates and recurrence patterns with an IANA zone and original local start. Organization and user timezone preferences are distinct from display and reporting calendars. A calendar adapter owns validated Gregorian and genuine Jalali conversion. Test leap years and month boundaries before selection. Preserve original recurrence identity and support current, future and whole-series edits. Adjust end-of-month occurrences without rewriting the original pattern. Resolve ambiguous or nonexistent local times through explicit reviewed policy.

## Error and feedback flow

```mermaid
flowchart LR
  Operation --> Normalize[Normalize safe result]
  Normalize --> Field[Field errors]
  Normalize --> Persistent[Persistent recovery]
  Normalize --> Toast[Confirmed transient feedback]
```

## Cache Components and prefetching

The current Next configuration enables Cache Components and Partial Prefetching. Keep static shells free of personal information. Read session data at request time behind Suspense. Use persistent caching only for demonstrably public data with explicit revalidation. Avoid caching authorization decisions across requests. Organization data requires current access checks and a documented invalidation policy. Limit prefetch of sensitive routes and test navigation, logout and account switching. Reports and dashboards are scoped to current authority and should initially bypass shared persistent caches. Query cancellation, cache clearing and server authorization remain independent controls.

## Intelligence and visualization

Define versioned metric contracts with source owner, authorized cohort, observation time, currency and comparison period. Preserve unknown values separately from zero. Aggregate on the server after scope filtering. Separate currencies until an approved conversion policy exists. Forecasts use approved probability inputs and preserve historical attribution. Saved reports store allowlisted dimensions, measures and filters. Never accept arbitrary SQL.

ECharts adapters receive scoped chart DTOs and apply theme, locale, tooltip and reduced-motion settings. Resize on container changes and provide accessible tables. Country-level flows require meaningful origin and destination facts from a reviewed local geographic dataset. Keep unknown geography visible. Use MapLibre only if a validated requirement exceeds ECharts capabilities.

Maintain a widget registry with permission requirements and bounded configurations. Persist versioned per-user layouts and recover invalid positions to a safe layout. Provide keyboard move and resize controls. React Grid Layout remains conditional on accessibility and responsive validation.

## Feedback traceability

The existing [feedback matrix](../product/requirements/feedback-coverage-matrix.md) retains 781 scenarios. Feature handlers map their result codes to the scenario and channel defined there. A shared feedback service deduplicates messages and preserves recovery actions. Field errors stay next to inputs, partial results retain item details, and uncertain outcomes link to operation status.

## Approved interface boundaries

Use a typed Fetch boundary for HTTP response parsing, cancellation, safe errors and correlation. Server-only reads call authorized services. Interactive TanStack Query caches are scoped to the current session and cleared on logout or account changes. Feature forms submit to the owning operation and map safe field errors. Page templates own layout slots. Shared primitives and templates cannot import feature business logic. Final tokens, interaction patterns and designs remain future deliverables.

## Component architecture handoff

The [hybrid UI architecture](../component-architecture/architecture.md) specifies component ownership and rendering boundaries. Feature services retain authorization and data ownership. Proposed component decisions require Product Owner review.

## Interaction contract handoff

The [pattern system](../ui-patterns/INDEX.md) identifies safe outcome, conflict, permission and recovery requirements. Phase 13 owns exact API contracts. Authorization and audit remain server responsibilities.

## Page and visualization handoff

The [Page Architecture](../page-architecture/INDEX.md) specifies composition and data needs. Phase 13 owns exact API contracts for scoped queries, metric metadata, layout revisions and recovery. Server services retain authorization and calculation ownership.

## Phase 15 frontend handoff

The future client can use the restricted auth endpoints with JSON and same-origin credentials. Sign-in returns a success flag and an HttpOnly cookie. Retrieve GET /api/v1/session for the user projection, effective permission keys and absolute expiry. A 401 clears local account state and requires sign-in. Clear user-specific query data on sign-out, account switching or permission changes. UI visibility is advisory and server checks remain authoritative.

Problem responses carry code, status, requestId and optional fieldErrors with path and code. Map these stable values to English or Persian messages. A 403 indicates an authorization failure. A 409 requires an authorized refresh or reconciliation. Sensitive commands require an Idempotency-Key and expectedVersion. Reuse the same key and payload when reconciling an uncertain outcome. Avoid automatic retries with new keys. Disable duplicate submissions while a request is pending. Session warnings and the reset page remain frontend work.
