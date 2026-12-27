# Technology evaluation

Research baseline dated 2026-12-27. Historical research recommendations informed approved directions in the [technology register](technology-stack.md). Supporting packages and exact versions remain subject to review. Evidence references resolve in [Compatibility and dependencies](compatibility-and-dependencies.md). Each gate evaluates research completeness, with runtime validation deferred to the named future work.

## A — Core application stack

Retain Next.js 16.5.3, React and React DOM 19.3.1, TypeScript 5.9.3 installed under the declared ^5 range, Tailwind 4.3.3 and npm. Node 24 LTS is the proposed development baseline, observed locally as 24.13.0. npm is 11.6.2. Next 16 is Active LTS in the support policy. Keep the lockfile and pin tested runtime versions in future foundations. The installed Next engine minimum is 20.9.0. The installed eslint-config-next 16.5.3 requires ESLint >=9 and TypeScript >=4.8.4 <6.1.0. ESLint 9.39.5 is EOL according to the current support table. Evaluate ESLint 10 only after a compatible Next configuration and plugins are available. TypeScript 7 is outside the installed peer range.

App Router provides Server Components for authorized reads, Server Actions for first-party mutations and Route Handlers for explicit HTTP contracts, downloads and integrations. Each entry point needs current authorization and validation. Client boundaries cover interactive grids, forms and charts. Streaming and Suspense require meaningful loading and error boundaries. Cache Components and Partial Prefetching are explicitly enabled in the repository. Bundled documentation says the latter requires the former and Cache Components requires Node runtime. Keep personalized data outside shared caches unless identity, current scope and invalidation are proven. Review revalidation after mutations and permission changes. The installed Turbopack CSS rule is project configuration and requires a later clean-build check. Avoid new experimental options.

Gate — Passed with scoped deferrals. Framework documentation and installed metadata checked. Phase 05 must define isolation, and foundations must verify builds and supported lint peers. Evidence E001–E005, E012, E038, E094–E095, E105, E134.

## B — Backend, data and security

### Database comparison

| Criterion | PostgreSQL | SQLite |
|---|---|---|
| Integrity | Foreign keys, unique and check constraints, transactional changes | Foreign keys require enforcement per connection, unique and check constraints available |
| Concurrent writes | MVCC, row locks and isolation levels. Serializable transactions may require retries | One writer at a time. WAL permits concurrent readers with a writer and requires checkpoint management |
| Conversion and closure | Unique source constraints with revision checks or locking and bounded retry | Short write transactions and uniqueness can enforce the same outcomes. Busy handling and write contention require care |
| Financial values | Exact numeric type with explicit precision policy | Dynamic affinity can coerce to binary floating point. Exact minor units or controlled text and application arithmetic require explicit design |
| Queries | Joins, aggregation, indexes, query planning and optional text search | Joins, aggregation, indexes and optional FTS extensions. Validate feature availability and query plans |
| Operations | Server process, credentials, backup and restore, native install or Compose | Single local file and simple startup. Backups must account for WAL and file access |
| Deployment | Shared multi-instance database with operational ownership | Suitable for single-host, modest write contention. Shared network filesystem and multiple writers need careful constraints |

Recommend PostgreSQL for concurrent CRM mutations and shared deployment. SQLite can satisfy many logical constraints and is a valid fallback for a single-instance, low-write deployment after contention and exact arithmetic testing. It is not a transparent production substitute. Compare operational cost against the actual deployment envelope before selection. No database was initialized or benchmarked.

| CRM scenario | Required coordination |
|---|---|
| Lead conversion and Quote-to-Order | Unique successful source and atomic outcome, reconcile uncertain retries |
| Stage movement and Quote issuance | Revision check, validate destination or current version, freeze snapshots |
| Role changes and last administrator | Serialize conflicting authority changes and recheck effective recovery authority |
| Bulk and import | Independent authorized rows, persistent outcomes where justified, bounded retries |
| Audit and notification | Preserve attributed outcome with business transaction where required, deduplicate delivery |
| Reminder processing | Claim eligible occurrence, recheck current authority and prevent duplicate effects |
| Duplicate detection | Authorized candidates only, no automatic merge |
| Dashboard | Scoped aggregation with explicit time and currency, query-plan review |

### ORM and access

Prisma offers generated client types, schema migrations and relation APIs. PostgreSQL numeric mapping and interactive transactions need review for exact values, isolation and retries. Its generated client and runtime adapter introduce generation and deployment steps. Drizzle offers SQL-like typed queries and explicit SQL control with migration tooling through Drizzle Kit. It requires more SQL expertise and disciplined relation and migration review. Native drivers provide direct control and more mapping work. Recommend PostgreSQL with Prisma 7 as the initial candidate, conditional on transaction and query spikes. The Better Auth 1.7.32 manifest permits Prisma 7 and excludes 8. The adapter documentation explicitly notes the 8 limitation in E114 and E154. Drizzle is the fallback where complex SQL and explicit query control dominate. Use reviewed parameterized SQL for justified gaps. Migration portability requires new validation for either ORM.

### Backend boundaries

Use Server Components for authorized server reads, Server Actions for first-party forms and Route Handlers for HTTP contracts, file downloads, webhooks or streaming. Keep domain rules in shared server-side services invoked by all entry points. Defer service boundaries to Phase 05. Express or NestJS would add a separate operational boundary without a demonstrated initial need.

### Authentication and authorization

Better Auth is the preferred candidate. Its documented email/password configuration supports disabling public signup, reset callbacks and session revocation APIs. Its Next.js and Prisma adapters provide integration paths. Auth.js provides Next.js integration and credentials support, with more application-owned credentials lifecycle work. Neither supplies the CRM's approved resource/action scope model automatically.

| Requirement | Better Auth research classification |
|---|---|
| Credentials, password verification, session issuance | Native documented capability. Review defaults and password hashing against OWASP |
| Disable public signup, session lifetime and remembered sessions | Configuration and policy review |
| Password reset delivery and session revocation | Documented APIs plus local mail integration and explicit revocation policy |
| Admin invitations, account suspension, lockout | Admin capability and CRM-specific eligibility, invitation and lockout rules |
| Multiple sessions and individual revocation | Documented session APIs, subject to integration validation |
| MFA | Optional future extension, outside initial required scope |
| Roles, delegation, current data scopes and audit | Custom domain authorization and lifecycle checks |

Use default-deny server authorization with positive grant union per resource/action and independently evaluated Own, Assigned, Team and Organization scopes. Pending grants confer no access. Recheck current permissions on mutation, download, search, aggregation and export. A generic policy engine or PostgreSQL row-level security may add defense in depth after evaluation. Neither replaces domain checks. Test session fixation, cookie flags, CSRF, revocation, rate limits and recovery in the security foundations phase. OQ-041 remains open.

### Financial and security infrastructure

Use exact decimal semantics with Decimal.js or ORM decimal values, canonical currency and explicit rounding policy. Integer minor units are useful for fixed currency amounts but do not alone cover fractional quantities and allocation. Avoid binary floating point for authoritative totals. Preserve line and document discount allocation and tax snapshots. Server validation with Zod is a candidate for typed boundaries. Use maintained password hashing from the authentication solution and OWASP guidance. Rate limits need shared state when multiple instances are deployed. Validate request origin, cookies and CSRF controls. Select transaction and idempotency mechanisms after concurrency testing. OQ-069, OQ-089 and OQ-090 remain open.

Gate — Passed with scoped deferrals. Documented database, ORM and auth paths support conditional recommendations. Phase 05 and backend foundations must validate concurrency, session controls and decimal behavior. Legal review owns tax jurisdiction. Evidence E006–E028, E099–E104, E108–E117, E121, E131–E133.

## C — Frontend state and forms

Use server reads and native fetch for HTTP. Fetch supports AbortSignal, while timeouts require an explicit signal policy. Normalize errors and distinguish authentication expiry from denied access. Axios can centralize interceptors but adds a client and does not inherit Next fetch caching behavior. TanStack Query is a conditional option for interactive server state, pagination and invalidation. Scope query keys to the current user context, clear them on logout and avoid cross-user hydration. Retry reads selectively. Reconcile uncertain mutations before retrying.

Keep dialogs, drawers and transient interaction in React state. Context suits small stable cross-cutting values. URL parameters own shareable filters, sort and pagination. User preferences belong to the server. Zustand is deferred until cross-feature client state demonstrates a need. Native search parameters suffice initially, with nuqs conditional on complexity.

React Hook Form with Zod is the proposed complex-form combination. Native form actions remain useful for simple submissions. Support nested line arrays, conditional fields, dirty state, accessible labels, localized errors, server error mapping and duplicate submission protection. Server validation is authoritative. next-intl handles messages and locale-aware formatting. next-themes can manage theme preference and initial rendering. Error boundaries handle rendering failures while action outcomes use the feedback policy.

Gate — Passed with scoped deferrals. Hydration, form arrays and mutation recovery require future integration checks. Evidence E030–E034, E027, E029, E134, E122, E158, E162.

## D — Design system and interaction

Prefer a custom token-based system with accessible headless primitives. Fully custom controls maximize control and require costly keyboard and focus work. A turnkey styled library accelerates delivery but can constrain the visual identity. shadcn/ui provides source-owned components that the project maintains. Radix provides unstyled primitives with keyboard and focus behavior. Base UI is a credible alternative. React Aria offers broader interaction and internationalization primitives when justified. Native HTML remains the first choice for simple controls.

Use CSS custom properties with Tailwind theme tokens for semantic colors, spacing and light, dark and system themes. Consider CVA for variants, clsx for class composition and tailwind-merge only where conflicting utility classes require resolution. Tailwind Variants overlaps with CVA. Lucide provides consistent icons with text labels for meaningful actions. Check RTL, focus restoration, contrast and overlay direction in the actual components.

Sonner is the proposed toast transport and visual integration point. React Hot Toast is an alternative. Neither owns the full feedback system. Map all 781 scenarios through STD-021 to inline errors, alerts, confirmations, persistent banners, loading, accessible announcements and notification center as appropriate. Partial success and uncertain operations need persistent recovery guidance. Deduplicate and localize messages, respect reduced motion, and validate screen-reader behavior. Avoid replacing durable notices with toasts.

TanStack Table is a headless candidate for typed columns, server-side sorting, filters, selection and resizing. TanStack Virtual is optional for measured large lists. Virtualization needs accessible focus and row semantics. Server pagination remains the default. Storybook is justified for the durable component system and visual states. A lightweight internal playground has lower initial cost but weaker isolation and tooling.

Gate — Passed with scoped deferrals. Primitive selection, RTL overlays and feedback announcements need component review in design system foundations. Evidence E034–E045, E048, E050, E160, E161.

## E — Motion and visual experience

Use CSS transitions for simple hover, focus and opacity changes. Motion for React is the proposed optional animation layer for entrance, exit, layout and spring interactions. GSAP is a credible alternative for complex timelines, with commercial use governed by its current standard license. View Transitions require browser support checks. SVG suits bounded illustrations and charts. Canvas and WebGL suit measured rendering needs. Three.js is deferred because initial CRM workflows do not require a 3D scene.

Use dnd-kit for accessible drag interaction where needed, with keyboard alternatives and server validation. Avoid overlapping layout engines for the same interaction. Keep blur, translucent layers, grain and glass effects selective. Large backdrop filters and layout-triggering animations can burden mobile devices. Prefer transform and opacity where appropriate and test reduced-motion modes. No performance measurements were taken.

Gate — Passed with scoped deferrals. Phase 08 and frontend foundations must verify accessibility and device behavior. Evidence E046–E049, E123–E125.

## F — Dashboard and geographic intelligence

Recharts is a React-oriented SVG choice for common line, area, bar, donut, scatter and radar charts. Apache ECharts covers advanced heatmaps, Sankey, treemap, gauge and other dense visualizations with a larger configuration surface. D3 provides low-level composition with greater implementation ownership. Propose ECharts for advanced dashboard coverage and avoid a second chart engine initially. Lazy-load client visualization and provide accessible tables and summaries. Test resizing, theme tokens, Persian labels and reduced motion.

MapLibre GL JS provides WebGL map rendering. Natural Earth country data is public domain according to its terms. A locally bundled country-level dataset can support initial aggregate views without paid tiles. GeoJSON has a defined interchange format. Validate country identifiers and boundaries, and use only meaningful authorized origin/destination relationships. Curves and animated flows require custom rendering and a static alternative. Unknown geography remains unknown. Review attribution and dataset version before distribution.

React Grid Layout is the proposed dashboard layout candidate for responsive persisted placements and resizing. Gridstack overlaps with that role and adds an imperative integration surface. Validate serialized layout versions, minimum dimensions and mobile fallback. Provide keyboard configuration controls. dnd-kit can support Kanban stage movement. The server validates transitions and revisions. Roll back or reconcile uncertain results. Do not persist transient drag coordinates.

Gate — Passed with scoped deferrals. Visual accessibility, WebGL fallback, layout keyboard behavior and bundle size require later spikes. Evidence E050–E056, E057, E063, E159.

## G — Calendar and internationalization

Use next-intl for messages and locale routing where needed. Native Intl handles number, currency and date formatting with explicit locale and timezone. Formatting a Jalali date does not calculate Jalali month grids or recurrence. date-fns handles Gregorian operations. date-fns-jalali is a candidate for Jalali arithmetic. Verify month navigation, selection, leap boundaries, locale week starts and conversion against independent fixtures. Preserve canonical dates and instants. Use IANA timezones and explicit policies for ambiguous or nonexistent wall times.

FullCalendar offers views, interaction and recurrence integration. Standard plugins use MIT terms while premium plugins have separate commercial conditions. The reviewed documentation does not establish a native Jalali grid. Treat Jalali grid support as unverified. A custom accessible grid using validated Jalali arithmetic is the fallback. RRule represents recurrence patterns, with business rules for month-end adjustment and occurrence exceptions requiring validation. Temporal is a future option subject to runtime and polyfill support.

Geist and Inter cover Latin typography. Vazirmatn is a Persian candidate with its own repository license. Use locally hosted licensed font assets with next/font/local in a later phase. Inspect glyph coverage, weight, mixed direction and layout shift. CSS logical properties and direction-aware primitives support RTL. Isolate email addresses, URLs and identifiers.

Gate — Passed with scoped deferrals. Jalali arithmetic, grid interaction, timezone boundaries and Persian PDF shaping require independent fixtures. Evidence E032, E057–E067, E120, E136, E163, E166–E168.

## H — Real-time delivery and background work

SSE supports server-to-client updates over HTTP. WebSocket is bidirectional and adds connection and deployment complexity. Start with persistent notifications and bounded polling where real-time transport cannot be sustained. Prefer SSE for one-way delivery after verifying proxy timeouts and multi-instance behavior. Reconnect from durable state and deduplicate by event identity. Revalidate recipient access. Mark-read state belongs to the database.

A database-backed worker is the proposed starting point for reminders and imports. Use bounded leases or equivalent claims, retry limits, idempotent outcomes and recovery after restart. PostgreSQL NOTIFY can signal changes but is not a durable queue. Redis Streams adds a service and consumer coordination. Defer Redis until measured workload or deployment requirements justify it. Evaluate a transactional outbox for OQ-069 and OQ-089. Single-process development can share a host while retaining explicit worker lifecycle. Serverless request lifetimes cannot guarantee durable background execution. Mailpit is a local email sandbox for invitations and recovery.

Gate — Passed with scoped deferrals. Phase 05 must select coordination and test restart, ordering and reconnection. Evidence E006, E068–E072, E094, E098.

## I — Files, import, export and synthetic data

Papa Parse is a CSV candidate with streaming support. ExcelJS is a candidate for XLSX read/write and streaming workflows. SheetJS offers broad spreadsheet support but distribution channels and current security advisories require explicit review. Validate mappings, preview and source revision, limit rows and decompressed sizes, reject unsafe content and authorize each row. Preserve confirmed outcomes on partial success. Protect exported spreadsheet cells from formula interpretation. Use UTF-8 and canonical values for interchange.

For historical PDFs, prefer a server-side HTML-to-PDF spike using Chromium with local fonts. Browser rendering can shape Persian text, but correct bidi, pagination, tables, embedding and deterministic output require fixtures. React PDF and pdf-lib offer document composition or low-level editing. Unicode support alone does not establish Persian shaping. Browser-based client generation is less suitable for authoritative historical output.

Store private file metadata and authorize downloads against current parent access. Local filesystem storage suits a single developer with path containment and orphan handling. An S3-compatible object store is a deployment candidate for multiple instances. Validate signatures and media types, reject active content, and evaluate scanning and size limits under OQ-043. Sharp can process approved image formats with resource limits. Retention and deletion remain under OQ-042.

Faker is a candidate for deterministic synthetic values. Seeded generation also needs fixed reference time, stable ordering, relational constraints and scenario versions. Preserve Development, Demo and Stress profiles. No scripts or files were generated.

Gate — Passed with scoped deferrals. File security, PDF shaping and library advisories need review in backend and frontend foundations. Evidence E073–E083, E078, E099, E119, E131, E151, E164, E165.

## J — Testing and engineering quality

Vitest is proposed for pure domain rules, financial arithmetic and unit tests. React Testing Library tests user-facing component behavior. MSW can intercept requests in isolated tests and development stories. It must not replace the real backend in integration tests. Next documentation flags async Server Components as a limitation for unit testing. Use Playwright for real App Router, Server Actions, streaming, permissions, localization and recovery flows. Test transactions and concurrency against an isolated real database with deterministic fixtures.

axe-core can detect a subset of accessibility problems. Add keyboard and manual screen-reader review. Storybook supports isolated states and future visual regression. Lighthouse provides browser audits and k6 can exercise later load scenarios. Establish repeatable CI with failure traces and bounded parallelism. ESLint is retained subject to lifecycle remediation. Prettier is optional for formatting. Husky, lint-staged and Commitlint can support local conventions but CI remains authoritative.

Gate — Passed with scoped deferrals. Browser binaries, real database isolation and security tests belong to foundations and Phase 20. Evidence E083–E090, E106–E107, E118, E126–E130.

## K — Infrastructure and deployment

Retain npm and the committed lockfile. npm ci is the reproducible installation path after resolving file locks. Local native PostgreSQL is an option. Docker Compose can provide PostgreSQL and Mailpit consistently without mandatory paid services. Windows development must account for file locks, bind mounts, shell differences and native binaries. Keep environment validation explicit and secrets outside source control.

Pino is a candidate for structured logs with redaction. OpenTelemetry can add tracing after a deployment need is established. Operational diagnostics remain separate from business audit records. GitHub Actions can run lint, type checks, tests and isolated services. Dependabot and dependency audits support review of updates and advisories. Self-hosted Node deployment remains viable. Vercel is optional and its function limits must be considered for long-lived connections and workers. Plan backups, restore drills and database ownership.

Gate — Passed with scoped deferrals. Phase 05 chooses deployment topology and foundations validate clean install, backups and Windows workflow. Evidence E090–E099, E130–E132.
