# Quality and validation

## Future compatibility spikes

All spikes are Not Executed. Evidence below is required before dependent implementation. Risk references identify existing tracking records, with additional security and commercial exposure reviewed in the open-question table. Environment is isolated PostgreSQL and application processes for server work, or representative browsers and local fixtures for UI work. No packages or services were installed or run in Phase 05.

| Spike | Risk | Requirement | Phase | Procedure | Acceptance evidence | Failure alternative |
|---|---|---|---|---|---|---|
| SP-01 PostgreSQL Prisma Better Auth | RISK-002 | INV-002 | 15 | Run adapter migrations and invite-only credential lifecycle on isolated PostgreSQL | Identity links and sessions match policy | Reassess adapter or provider |
| SP-02 Version and peer compatibility | RISK-001 | TDEC-001–007 | 14–15 | Resolve exact versions and inspect peer ranges, licenses and advisories | Supported compatible graph recorded | Pin compatible versions or revisit candidate |
| SP-03 Clean installation | RISK-002 | TDEC-001 | 14–15 | Run locked install on clean Windows and CI environments | Reproducible install without extraneous packages | Repair lock or process isolation after review |
| SP-04 Concurrent lead conversion | RISK-002 | INV-011 | 15 | Race two conversions and interrupt acknowledgement | One conversion and recoverable outcome | Use stronger locking or serializable retry |
| SP-05 Concurrent order conversion | RISK-002 | INV-017–018 | 15 | Race acceptance and conversion against one quote | One order with correct source snapshot | Coordinate source lock and uniqueness |
| SP-06 Last administrator | RISK-005 | INV-003 | 15 | Race role removal and account suspension | At least one eligible recovery administrator | Serialize through organization coordination row |
| SP-07 Exact finance | RISK-002 | BR-071–078 | 15 | Test fractional quantities, discounts and rounding fixtures | Exact round trip and reconciled totals | Revise decimal and allocation policy |
| SP-08 Session expiration and revocation | RISK-005 | OQ-041 | 15 | Test idle, absolute, remembered and reset sessions | Approved lifetimes and revocation enforced | Adjust provider integration before release |
| SP-09 Authorization cache isolation | RISK-005 | INV-003 | 15–16 | Switch accounts and revoke grants during active views | No unauthorized reads or retained client data | Disable persistent caching of scoped data |
| SP-10 Worker recovery | RISK-002 | OQ-069 | 15 | Kill worker during claim and delivery | Lease recovery and idempotent outcome | Revise claim protocol |
| SP-11 SSE reconciliation | RISK-005 | INV-025 | 15–16 | Disconnect, revoke session and reconnect across instances | Recipient isolation and correct unread state | Use authorized polling |
| SP-12 Jalali calendar | RISK-003 | BR-096–097 | 16–18 | Check known leap and month boundary conversions | Matches independently reviewed calendar fixtures | Replace calendar adapter |
| SP-13 Recurrence and timezone | RISK-002 | INV-021–022 | 16–18 | Exercise DST gaps, overlap and month-end edits | Stable original identity and reviewed time behavior | Withhold ambiguous edits pending policy |
| SP-14 Persian PDF | RISK-003 | INV-017 | 17–18 | Render historical bilingual quotes with local fonts | Correct shaping, bidi, totals and pagination | Evaluate another renderer |
| SP-15 RTL primitives | RISK-006 | STD-021 | 08–16 | Check keyboard focus, menus and overlays in both directions | Accessible focus and direction behavior | Wrap or replace primitive |
| SP-16 Accessible drag and drop | RISK-006 | BR-098 | 09–16 | Operate ordering and resizing with keyboard and pointer | Equivalent actions and announced results | Provide explicit move controls |
| SP-17 Dashboard resizing | RISK-006 | INV-023 | 11–16 | Resize at breakpoints and restore invalid layouts | Accessible bounded layouts and recovery | Use fixed responsive grid |
| SP-18 ECharts geography | RISK-006 | INV-024 | 11–16 | Render country flows and unknown locations | Accurate scoped flows and table alternative | Evaluate MapLibre only if needed |
| SP-19 Offline fonts | RISK-003 | TDEC-004 | 14–16 | Build with network disabled and local licensed fonts | No external font fetch and correct scripts | Provide reviewed local font assets |
| SP-20 Glass and motion | RISK-006 | STD-021 | 08–20 | Measure rendering and reduced-motion behavior on representative devices | Usable responsive views with reduced-motion fallback | Reduce effects and use static surfaces |

## Testing architecture

Use Vitest for pure policies, exact arithmetic and service orchestration. Use real PostgreSQL for constraints, transactions, migrations, authorization and concurrency. SQLite cannot establish PostgreSQL behavior. Use isolated databases or schemas per parallel worker, deterministic synthetic fixtures, bounded cleanup and separate development, demo and stress seed profiles. Exercise provider flows with a local mail sandbox. Use Testing Library for accessible component behavior and Playwright for full browser workflows, RTL, themes, locale, upload, download and recovery. MSW is a test-only boundary candidate. Evaluate axe-core, Storybook, Lighthouse and k6 against concrete needs. ESLint and architecture tests enforce imports and server boundaries. Prettier and CI automation remain supporting proposals.

CI should run static checks, unit tests, isolated database integration and browser smoke suites, with failure traces stripped of sensitive data. Schedule concurrency, restore, visual, PDF and performance suites where environments permit. Measure query plans, request latency, memory, bundle sizes, worker backlog and rendering under representative workloads before setting targets. Test cache isolation and negative access for every entry point. Test offline builds and repeatable installs. Keep synthetic production-like fixtures distinct from mocked dependencies.

## Open decisions

| Question | Recommendation | Remaining authority and validation | Blocking scope and phase |
|---|---|---|---|
| OQ-041 | Provider sessions with current eligibility and revocation | Security and Product Owner review renewal, lockout and privileged reauthentication; validate lifecycle | Session security, Phase 15 |
| OQ-042 | Keep permanent deletion disabled | Privacy and Product Owner approve retention and anonymization policy | Deletion and privacy remediation, later policy review |
| OQ-043 | Private storage with layered validation and quarantine | Security and Product Owner decide categories, limits and scanning, validate hostile files | Attachments, Phases 15–18 |
| OQ-069 | Unique operations, version checks and reconciliation | Technical Lead and Product Owner review recovery behavior, race and crash tests | Conversion and bulk recovery, Phase 15 |
| OQ-089 | Coordinated quote and order writes with unique source | Technical Lead and Product Owner review commercial outcomes, concurrency tests | Commercial conversion, Phases 15–18 |
| OQ-090 | Explicit effective-dated configuration after jurisdiction review | Legal and Product Owner approve jurisdiction and rates, validate fixtures | Tax applicability, commercial implementation |

## Architecture review gates

These are documentation reviews. Scoped deferrals retain the responsible phase and evidence in the spike and open-decision tables.

| Gate | Result | Evidence and scoped follow-up |
|---|---|---|
| B1 System and modules | Passed | System boundaries, eight owners, dependency direction and conceptual tree |
| B2 Data and integrity | Passed with scoped deferrals | Physical mapping, invariants, finance and transaction design. OQ-069, OQ-089 and OQ-090 require review and Phase 15–18 validation |
| B3 Security | Passed with scoped deferrals | Identity, scoped grants, trust boundaries and privacy. OQ-041–043 require security and policy review before affected operations in Phases 15–18 |
| B4 Frontend and interfaces | Passed with scoped deferrals | Service contracts, state, forms and localization. Phase 16 validates hydration, RTL and calendars |
| B5 Runtime | Passed with scoped deferrals | Durable work, SSE, storage and topology. Phase 15 validates recovery; deployment and PDF require later evidence |
| B6 Quality and traceability | Passed with scoped deferrals | Coverage and future validation plan. Partial specifications remain open for product review |

Final Gate B passes with scoped deferrals at the architecture documentation level. Product behavior and pending grants remain unchanged. Runtime compatibility, executable security, performance and visual tests were Not Executed. Review approvals before implementation.

## Phase 06 handoff

Use domain owners and public contracts as agent boundaries. Keep server secrets, Prisma and policies out of client code. Consult product requirements, logical model, technology register and ADRs before proposing changes. Require current authorization for all sensitive operations. Apply naming and import rules from the system architecture. Validate documentation links and scope at each checkpoint. Phase 06 may plan agent workflows and skills after review. Do not install skills or rewrite AGENTS.md as part of this phase.

Phases 07–08 use visual and motion constraints. Phases 09–11 use primitive, pattern and chart boundaries. Phase 12 receives design-system decisions for Figma. Phase 13 specifies detailed API contracts. Phase 14 owns documentation bootstrap. Phase 15 establishes backend and security foundations. Phase 16 establishes frontend foundations. Phase 17 validates a vertical slice. Phase 18 implements remaining features. Phase 19 validates visual polish. Phase 20 audits quality and performance. Phase 21 validates release readiness.


## Phase 13 specification evidence

`node scripts/validate-api-spec.cjs` checked the generated inventory, unique operation IDs and method paths, all 253 feature links, 22 module owners and FR, AC, BR, ENT and INV source references. It checked the representative OpenAPI examples and negative patch inputs with a local subset validator. Full OpenAPI meta-schema validation and runtime API tests remain Phase 15 work.

`node scripts/check-governance.cjs` checked local Markdown links and nine skill structures. ESLint, TypeScript and the existing Next build passed. The build covers the starter application. PostgreSQL, provider, authorization, concurrency, browser and worker tests require implementation and remain unexecuted for the proposed contracts.

## Phase 15 verification evidence — historical

Prisma validation, client generation, fresh PostgreSQL 17.12 migration, repeatable seed and local bootstrap passed. Six unit tests and ten PostgreSQL integration tests passed, including live Mailpit delivery, single-use recovery, session revocation, protected accounts and concurrent idempotent commands. TypeScript, ESLint, Next type generation, production build, documentation and skill checks passed. HTTP smoke checks returned 200 for the starter page, 401 for an unauthenticated session, 404 for signup and 403 for an untrusted origin. Sensitive responses used no-store. npm audit reported zero vulnerabilities after transitive dependency overrides.

Docker was unavailable in the execution environment. Compose startup and container health checks remain unverified. PostgreSQL and Mailpit were exercised through isolated local processes. Phase 15 remains partially complete pending Compose validation and the scoped policy decisions.

## Phase 15.1 evidence — historical

Docker Compose configuration and both container health checks passed with the existing engine. Read-only development inspection confirmed PostgreSQL 17.12, an up-to-date migration, the expected schema, and seed counts. A Prisma schema diff reported no difference. Development persistence across restart was deferred with two idle connections.

Unit tests cover environment setup, target validation, authorization and recovery policy. PostgreSQL integration tests exercise concurrent recovery changes, rollback, idempotency, session behavior and Mailpit delivery. The built HTTP smoke covers login, session projection, denied and invalid requests, administrative commands, recovery and revocation. A fresh isolated installation passed npm ci and Prisma generation. Bootstrap and duplicate rejection were verified on an isolated database. Seed counts remained stable across two runs.

The [testing strategy](testing-strategy.md) defines risk-based gates. Record actual test counts with each handoff. Browser, accessibility, visual and performance verification remain planned. Docker restart persistence requires owner coordination or explicit acceptance of the deferred evidence.

Final Phase 15.1 runs passed 21 unit tests, 12 PostgreSQL integration tests with Mailpit enabled, and both HTTP smoke modes. Production cookie flags were checked using an HTTPS configured origin over local HTTP transport. TLS termination and browser cookie enforcement remain unverified. A rapid smoke rerun initially received HTTP 429 from the shared provider rate-limit bucket; the test passed after the window expired without changing security controls.

A parallel typecheck and build initially encountered missing generated .next/dev/types files. Sequential type generation and the local gate passed afterward. Run build and typecheck sequentially when sharing the same .next directory. The production cookie smoke passed separately. The test database contained zero provider accounts, sessions, role assignments and audit events after fixture cleanup.

## Phase 15.2 persistence evidence

The owner reported a PostgreSQL restart with the named volume preserved. Read-only counts before and after were Role 7, Permission 188 and CrmUser 3. PostgreSQL and Mailpit were reported healthy and ports remained bound to 127.0.0.1. No intervening migration or seed was reported. This is owner-verified evidence for the observed counts only. The agent did not repeat the restart. Full content integrity, backup and disaster recovery were not verified.

The local persistence gate is closed. Phase 15 and Phase 15.1 are complete at foundation scope. Phase 16 is ready to start. Earlier validation sections retain their original checkpoint evidence.

## Phase 16 verification

The production build, TypeScript, ESLint, documentation checks and 29 unit and component tests passed. Seven Playwright preview tests passed in Edge. The tests cover English and Persian in both themes, system appearance, keyboard dialog behavior, local sign-in validation and a mocked rejected response. Axe reported no violations in the four preview combinations. The responsive check covered 320, 390, 600, 768, 820, 1024, 1280, 1440, 1920 and 2560 pixels.

One real browser test passed against the built application and a validated isolated PostgreSQL target. It verified protected access, sign-in, session display, theme and language changes, mobile navigation, sign-out and production preview exclusion. The existing PostgreSQL integration suite passed 12 tests with Mailpit. The HTTP smoke suite passed including real recovery and session revocation. Browser recovery itself remains untested.

Screenshots are in [Phase 16 review](../../design/reviews/phase-16/). The four locale and theme previews use synthetic data. Workspace screenshots use a temporary isolated test identity. The mobile screenshot covers the preview. The owner has not yet accepted the visual result. Automated checks provide partial accessibility evidence and do not replace manual assistive technology testing.

The production static JavaScript output contained 25 chunks totaling about 2145 KiB uncompressed, with the largest about 260 KiB. This is the aggregate build output and does not measure a single route transfer. Chart loading is deferred. Production workload and device measurements remain pending.

The initial Windows sandbox build failed to create a junction. The build succeeded with local execution permission. Browser execution also required local browser access. The initial local HTTP auth test configuration was corrected to use the existing isolated test runtime convention. No production security controls were changed.


## Phase 16.1 visual evidence

The development preview and protected workspace were reviewed in Edge. Screenshots are recorded in design/reviews/phase-16.1. Product Owner visual approval remains pending. Automated checks supplement manual accessibility review.


## Phase 16.1 verification results

Unit tests passed 29, browser tests passed 9 and the isolated authentication browser test passed 1, including Mailpit password recovery. TypeScript, ESLint, documentation checks and the production build passed. The isolated migration status had no pending migrations. PostgreSQL integration passed 12 tests with SMTP enabled. HTTP smoke passed the authentication, authorization, idempotency, recovery and revocation checks.

The local Docker CLI was unavailable in the current shell. PostgreSQL and Mailpit ports were reachable from the host execution context and the integration and smoke tests verified service behavior. No services or volumes were reset.

The screenshot set compares the prior preview and workspace with the refined interface. Review covered both themes and locales, mobile and tablet layouts, menus, filters, feedback and chart tooltips. A mobile canvas overflow and a conflict between toast styling and Sonner hit areas were corrected during visual review. Product Owner visual acceptance and manual assistive technology review remain pending.
