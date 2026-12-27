# Proposed technology stack

All new selections are proposed and require review. Existing dependencies remain unchanged. Version policy favors a supported stable release with exact lockfile resolution after compatibility and security review. Phase numbers indicate earliest adoption, subject to approval.

| Responsibility | Direction | Version policy | Scope | Earliest phase | Alternative |
|---|---|---|---|---|---|
| Application | Next.js, React, React DOM, TypeScript, Tailwind, npm | Retain installed baseline. Node 24 LTS proposed | Existing required | 15–16 | Upgrade supported patches after review |
| Lint | ESLint with eslint-config-next | Retain temporarily. Assess ESLint 10 peer compatibility | Existing required | 14–15 | Compatible supported Next lint configuration |
| Persistence | PostgreSQL and Prisma | Prefer supported Prisma 7 with its PostgreSQL adapter. Prisma 8 is outside the Better Auth 1.7.32 peer range | Proposed required | 15 | Drizzle with PostgreSQL |
| Authentication | Better Auth | 1.7.32 candidate. Recheck patch and adapter peers at adoption | Proposed required | 15 | Auth.js with additional credentials lifecycle work |
| Authorization | Domain checks and current grants | Native application logic | Proposed required | 15 | Optional database row security |
| Arithmetic | Exact decimal through ORM or Decimal.js | Match ORM representation and rounding policy | Proposed required capability | 15 | Controlled integer minor units with fractional handling |
| Validation | Zod | 4.6.7 candidate | Proposed required | 15 | Native validation for simple fields |
| Forms | React Hook Form and Zod resolver | Stable compatible peers | Proposed feature-specific | 16 | Native form actions |
| HTTP | Native fetch and Next server entry points | Existing framework | Existing required | 15–16 | Axios only for demonstrated gaps |
| Client server state | TanStack Query when interactive caching is needed | Stable React-compatible release | Proposed conditional | 16 | Server reads and local state |
| Client state | React state, context and URL parameters | Existing framework | Existing required | 16 | Zustand if shared state warrants it |
| Localization | next-intl and Intl | 4.17.5 candidate | Proposed required | 16 | Native Intl with owned messages |
| Theme | CSS variables and next-themes if needed | Stable compatible release | Proposed conditional | 16 | Native preference handling |
| UI primitives | Custom tokens, Radix primitives, Tailwind | Stable compatible release | Proposed required capability | 08–16 | Base UI or React Aria |
| Variants and icons | CVA, clsx and Lucide | Stable compatible release | Proposed conditional | 09–16 | Native classes and owned SVG |
| Feedback | Sonner and owned feedback patterns | Stable compatible release | Proposed conditional | 10–16 | React Hot Toast or accessible custom toast |
| Tables | TanStack Table | Stable compatible release | Proposed feature-specific | 16–18 | Native table for simple lists |
| Virtualization | TanStack Virtual | Stable compatible release | Optional after measurement | 18 | Server pagination |
| Animation | CSS and Motion for React | Motion only where needed | Proposed conditional | 08–19 | GSAP for exceptional timelines |
| Drag and drop | dnd-kit | Stable compatible generation | Proposed feature-specific | 16–18 | Keyboard buttons and native controls |
| Charts | Apache ECharts | Stable compatible release | Proposed feature-specific | 11–18 | Recharts for simpler charts |
| Maps | MapLibre GL JS and local Natural Earth data | Stable engine and pinned dataset | Proposed feature-specific | 11–18 | Static country visualization |
| Dashboard grid | React Grid Layout | Stable compatible release | Proposed feature-specific | 16–18 | Custom bounded grid |
| Calendar | date-fns-jalali, date-fns and RRule | Stable compatible versions | Proposed conditional | 16–18 | Validated custom calendar grid with FullCalendar for Gregorian views |
| Delivery | Persistent notifications with SSE | Native HTTP after deployment review | Proposed conditional | 15–18 | Bounded polling |
| Jobs | Database-backed worker | Architecture decision pending | Proposed conditional | 15 | Redis Streams after workload evidence |
| Mail | Mailpit local sandbox | Supported release | Proposed development | 15 | Equivalent local SMTP capture |
| Files | Private storage abstraction, Sharp where needed | Stable compatible release | Proposed conditional | 15–18 | Local storage or S3-compatible deployment |
| CSV and XLSX | Papa Parse and ExcelJS | Review exact versions and advisories | Proposed feature-specific | 18 | Reviewed SheetJS distribution |
| PDF | Server HTML to Chromium PDF | Validate Persian shaping and browser binaries | Proposed conditional | 17–18 | React PDF or pdf-lib after shaping review |
| Synthetic data | Faker | Stable release with fixed seed | Proposed development | 15 | Owned deterministic fixtures |
| Tests | Vitest, React Testing Library, Playwright, MSW, axe-core | Compatible stable releases | Proposed development | 14–17 | Native tests for simple units |
| Component workbench | Storybook | Stable React and Next compatible version | Proposed development | 09–16 | Internal playground |
| Operations | Pino, GitHub Actions, Docker Compose | Supported versions | Proposed development | 14–15 | Native local services and structured console |
| Observability | OpenTelemetry | Adopt when tracing is needed | Optional | 15 onward | Redacted structured logs |

## Decisions requiring review

| Decision | Recommendation | Alternatives and trade-off | Blocking status |
|---|---|---|---|
| TDEC-001 Core and runtime | Retain Next 16, React 19, TS 5, Node 24 LTS | Major upgrades require peer and build checks. ESLint 9 EOL needs a supported compatible path | Approve before foundations |
| TDEC-002 Data access | PostgreSQL with Prisma 7 subject to transaction review | Drizzle offers explicit SQL control. SQLite lowers local setup cost with single-writer constraints | Approve before persistence |
| TDEC-003 Identity and authorization | Better Auth plus domain authorization | Auth.js requires more credentials lifecycle work. Policy engines add complexity | Approve before security foundations |
| TDEC-004 UI and interaction | Owned tokens and Radix primitives, selective Motion and dnd-kit | Base UI and React Aria are credible alternatives. More custom behavior increases accessibility ownership | Approve before design system foundations |
| TDEC-005 Localization and visual data | next-intl, validated Jalali arithmetic, ECharts and MapLibre | Recharts and custom grids may reduce surface for simpler views. Persian rendering needs independent fixtures | Approve direction before visual foundations |
| TDEC-006 Jobs and files | Database worker and private storage abstraction | Redis and object storage add operational cost. Use local services where appropriate | Architecture review before background and file implementation |
| TDEC-007 Test and delivery | Vitest, Testing Library, Playwright and local Compose | Dedicated hosted services add dependencies. Native local development remains supported | Approve before engineering foundations |
| TDEC-008 Distributed queue | Deferred until measured workload or deployment constraints justify it | Redis Streams adds a service and consumer coordination. Database-backed jobs are the initial candidate | Revisit after operational evidence |

These identifiers track proposed technical decisions. They are separate from approved product decisions and future ADRs. No package installation or deployment change is authorized by this document.

## Decision matrix

| Choice | Fit | Main cost | Decision |
|---|---|---|---|
| PostgreSQL | Concurrent mutations, exact numeric and analytical queries | Service operations and backup ownership | Preferred |
| SQLite | Embedded local operation and transactional constraints | Single writer and exact arithmetic design | Fallback for constrained deployment |
| Prisma | Generated types, relation APIs and migration workflow | Generation, adapters and SQL escape hatches | Preferred conditionally |
| Drizzle | SQL-oriented queries and explicit control | More SQL and migration ownership | ORM fallback |
| Better Auth | Documented credentials and session lifecycle | CRM invitations, eligibility and grants remain custom | Preferred conditionally |
| Auth.js | Established Next integration | Credentials persistence and lifecycle require more ownership | Alternative |
| Headless UI | Custom visual system with interaction primitives | Component ownership and RTL verification | Preferred |
| Turnkey UI | Faster initial composition | Visual constraints and dependency ownership | Defer |
