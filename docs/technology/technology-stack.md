# Technology directions and adoption policy

The Product Owner approved TDEC-001 through TDEC-007 as directions and TDEC-008 as a deferral. Exact versions and supporting utilities remain subject to review. Existing dependencies remain unchanged. Version policy favors a supported stable release with exact lockfile resolution after compatibility and security review. Phase numbers indicate earliest adoption, subject to approval.

| Responsibility | Direction | Version policy | Adoption scope | Earliest phase | Alternative |
|---|---|---|---|---|---|
| Application | Next.js, React, React DOM, TypeScript, Tailwind, npm | Retain installed baseline. Node 24 LTS approved direction | Existing required | 15–16 | Upgrade supported patches after review |
| Lint | ESLint with eslint-config-next | Retain temporarily. Assess ESLint 10 peer compatibility | Existing required | 14–15 | Compatible supported Next lint configuration |
| Persistence | PostgreSQL and Prisma | Prefer supported Prisma 7 with its PostgreSQL adapter. Prisma 8 is outside the Better Auth 1.7.32 peer range | Direction approved where named; versions pending | 15 | Drizzle with PostgreSQL |
| Authentication | Better Auth | 1.7.32 candidate. Recheck patch and adapter peers at adoption | Direction approved where named; versions pending | 15 | Auth.js with additional credentials lifecycle work |
| Authorization | Domain checks and current grants | Native application logic | Direction approved where named; versions pending | 15 | Optional database row security |
| Arithmetic | Exact decimal through ORM or Decimal.js | Match ORM representation and rounding policy | Supporting capability | 15 | Controlled integer minor units with fractional handling |
| Validation | Zod | 4.6.7 candidate | Direction approved where named; versions pending | 15 | Native validation for simple fields |
| Forms | React Hook Form and Zod resolver | Stable compatible peers | Supporting candidate | 16 | Native form actions |
| HTTP | Native fetch and Next server entry points | Existing framework | Existing required | 15–16 | Axios only for demonstrated gaps |
| Client server state | TanStack Query when interactive caching is needed | Stable React-compatible release | Conditional candidate | 16 | Server reads and local state |
| Client state | React state, context and URL parameters | Existing framework | Existing required | 16 | Zustand if shared state warrants it |
| Localization | next-intl and Intl | 4.17.5 candidate | Direction approved where named; versions pending | 16 | Native Intl with owned messages |
| Theme | CSS variables and next-themes if needed | Stable compatible release | Conditional candidate | 16 | Native preference handling |
| UI primitives | Custom tokens, Radix primitives, Tailwind | Stable compatible release | Supporting capability | 08–16 | Base UI or React Aria |
| Variants and icons | CVA, clsx and Lucide | Stable compatible release | Conditional candidate | 09–16 | Native classes and owned SVG |
| Feedback | Sonner and owned feedback patterns | Stable compatible release | Conditional candidate | 10–16 | React Hot Toast or accessible custom toast |
| Tables | TanStack Table | Stable compatible release | Supporting candidate | 16–18 | Native table for simple lists |
| Virtualization | TanStack Virtual | Stable compatible release | Optional after measurement | 18 | Server pagination |
| Animation | CSS and Motion for React | Motion only where needed | Conditional candidate | 08–19 | GSAP for exceptional timelines |
| Drag and drop | dnd-kit | Stable compatible generation | Supporting candidate | 16–18 | Keyboard buttons and native controls |
| Charts | Apache ECharts | Stable compatible release | Supporting candidate | 11–18 | Recharts for simpler charts |
| Maps | MapLibre GL JS and local Natural Earth data | Stable engine and pinned dataset | Supporting candidate | 11–18 | Static country visualization |
| Dashboard grid | React Grid Layout | Stable compatible release | Supporting candidate | 16–18 | Custom bounded grid |
| Calendar | date-fns-jalali, date-fns and RRule | Stable compatible versions | Conditional candidate | 16–18 | Validated custom calendar grid with FullCalendar for Gregorian views |
| Delivery | Persistent notifications with SSE | Native HTTP after deployment review | Conditional candidate | 15–18 | Bounded polling |
| Jobs | Database-backed worker | Architecture decision pending | Conditional candidate | 15 | Redis Streams after workload evidence |
| Mail | Mailpit local sandbox | Supported release | Supporting candidate | 15 | Equivalent local SMTP capture |
| Files | Private storage abstraction, Sharp where needed | Stable compatible release | Conditional candidate | 15–18 | Local storage or S3-compatible deployment |
| CSV and XLSX | Papa Parse and ExcelJS | Review exact versions and advisories | Supporting candidate | 18 | Reviewed SheetJS distribution |
| PDF | Server HTML to Chromium PDF | Validate Persian shaping and browser binaries | Conditional candidate | 17–18 | React PDF or pdf-lib after shaping review |
| Synthetic data | Faker | Stable release with fixed seed | Proposed development | 15 | Owned deterministic fixtures |
| Tests | Vitest, React Testing Library, Playwright, MSW, axe-core | Compatible stable releases | Proposed development | 14–17 | Native tests for simple units |
| Component workbench | Storybook | Stable React and Next compatible version | Proposed development | 09–16 | Internal playground |
| Operations | Pino, GitHub Actions, Docker Compose | Supported versions | Proposed development | 14–15 | Native local services and structured console |
| Observability | OpenTelemetry | Adopt when tracing is needed | Optional | 15 onward | Redacted structured logs |

## Approved direction register

| ID | Status | Direction and limits |
|---|---|---|
| TDEC-001 | Approved direction | Next.js, React, TypeScript, Tailwind, npm, Node 24 LTS baseline, Turbopack subject to compatibility; supported ESLint migration |
| TDEC-002 | Approved direction | PostgreSQL and Prisma 7 compatibility baseline; verify exact versions. SQLite conditional alternative only |
| TDEC-003 | Approved direction | Better Auth authentication and independent CRM authorization. Preserve session policies and ineffective pending grants |
| TDEC-004 | Approved direction | Radix primitives, selective shadcn/ui source, owned components and tokens, Tailwind and native HTML. Atomic Design is not required |
| TDEC-005 | Approved direction | next-intl and Intl, ECharts First for country maps. MapLibre conditional. Genuine Jalali correctness requires a spike |
| TDEC-006 | Approved direction | SSE, persistent notifications, database worker, private local storage with adapter. Chromium PDF conditional on Persian validation. Job coordination remains proposed |
| TDEC-007 | Approved direction | Vitest, React Testing Library, Playwright, Docker Compose and Mailpit. Supporting utilities remain proposals |
| TDEC-008 | Approved deferral | No mandatory Redis, distributed queue, Kafka, RabbitMQ, microservices or Kubernetes. Revisit with operational evidence |

## Additional approved direction

TanStack Query is the candidate for interactive client server state, React Hook Form for forms and Zod for validation. Server Components call authorized services directly where appropriate. Avoid duplicate caches. Use native CSS for simple motion and Motion for advanced component or layout animation. GSAP and advanced WebGL remain conditional on demonstrated needs. Exact versions require compatibility review before adoption.

## Historical decision matrix

| Choice | Fit | Main cost | Decision |
|---|---|---|---|
| PostgreSQL | Concurrent mutations, exact numeric and analytical queries | Service operations and backup ownership | Preferred |
| SQLite | Embedded local operation and transactional constraints | Single writer and exact arithmetic design | Fallback for constrained deployment |
| Prisma | Generated types, relation APIs and migration workflow | Generation, adapters and SQL escape hatches | Approved direction, versions pending |
| Drizzle | SQL-oriented queries and explicit control | More SQL and migration ownership | ORM fallback |
| Better Auth | Documented credentials and session lifecycle | CRM invitations, eligibility and grants remain custom | Preferred conditionally |
| Auth.js | Established Next integration | Credentials persistence and lifecycle require more ownership | Alternative |
| Headless UI | Custom visual system with interaction primitives | Component ownership and RTL verification | Preferred |
| Turnkey UI | Faster initial composition | Visual constraints and dependency ownership | Defer |
