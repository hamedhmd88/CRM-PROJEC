# Current project state

## Code structure migration checkpoint

The current App Router, backend, UI and token inventory and staged migration are recorded in [executable code structure](../architecture/code-structure.md). The first low-risk slice adds explicit client public entries for auth, workspace and the synthetic foundations preview and points six route imports at them. Existing feature implementations, URLs, security checks, API contracts and visual output are unchanged by this slice. Contacts and shell have separate uncommitted work, so dependency cleanup remains a later stage.

Agent-executed checks for this slice: TypeScript, ESLint, 36 unit tests, documentation/API/permission checks and the production build passed. The sandboxed build first failed when Turbopack could not create a Windows junction; the same build passed with elevated filesystem permission. The browser suite could not start because another Next development server already held this repository's development lock. No browser screenshot, keyboard, contrast or assistive-technology result is claimed for this slice; the structural import change makes no visual decision. Product Owner approval remains required for later visual changes.

## Current direction

Phase 15 and Phase 15.1 are complete at the backend foundation scope. Phase 15.2 records the owner-verified persistence evidence and closure. Phase 16 and Phase 16.1 are complete following Product Owner visual acceptance. Phase 17 Contacts is in progress. See [Contacts evidence](../development/contacts-phase-17.md) for implemented scope, limitations and verification. Earlier checkpoints below retain their historical evidence.

## Snapshot

Product Discovery is checkpointed through Phase 01.4. Phase 02.1 is structurally accepted. Phase 02.2 Product Owner policies are integrated. Phase 02.3 approved customer policies are integrated. Phase 02.4 sales policies are integrated. Phase 02.5 commercial policies are integrated under PD-026. Phase 02.6–02.9 domain proposals are integrated into the consolidated review.

The observed branch is main. The Phase 01.4 checkpoint is 2a0c04a259178f37c75065fde669d9d9631af82c. The configured upstream is origin/main. Requirements through Phase 02.9 were checkpointed locally. Phase 02.10–02.12 recorded the consolidated assessment.

## Technical baseline

Repository inspection confirms Next.js 16.5.3, React and React DOM 19.3.1, Tailwind CSS 4.3.3 and ESLint 9.39.5 in package.json. TypeScript is declared as ^5; the previous report recorded 5.9.3. Source resides in src/app, the alias maps @/* to ./src/*, and strict mode is enabled. The source remains the initial starter page, layout and global styles.

## Validation evidence

Phase 00.2 reported successful lint, TypeScript, production build and HTTP 200 smoke testing. Clean npm ci was unverified due to a Windows SWC lock. Browser-level visual validation remains unverified. Phase 02.5 validation concerns documentation integrity and scope only. Application checks were not rerun.

## Product and documentation state

Gate A passed with scoped downstream deferrals. PD-028 integrates OQ-044–046 and OQ-070–072. The [requirements index](../product/requirements/INDEX.md) records 112 Specified and 141 Partially Specified features. No detailed feature has full approval, implementation or verification evidence. The 1,340 requirement-family records retain their individual statuses.

The [Open Questions register](../product/requirements/open-questions.md) retains 107 Approved and six Open records. PD-029 integrates OQ-113. Security, privacy, legal and architecture deferrals remain scoped. Permanent deletion remains disabled until retention policy is approved. The [risk register](risk-register.md) retains open risks and their mitigation evidence.

Phase 03 conceptual and logical modeling passed Gate B with scoped downstream decisions. The [domain index](../domain/INDEX.md) records 80 logical entities, 120 direct relationships, 30 invariants, 22 state models and 14 diagrams. All 253 features have model dependency references. Phase 04 research is complete with scoped deferrals. The [technology index](../technology/INDEX.md) records approved technology directions and Phase 05 handoff. Phase 04 is closed at the approved direction level. TDEC-001–007 are approved directions and TDEC-008 is an approved deferral. Phase 05 is closed at the approved architecture direction level with scoped deferrals. The [architecture index](../architecture/INDEX.md) records module boundaries, data, security, runtime, interface and validation requirements. Gate B passes at documentation level. Phase 06 has a documented AI engineering strategy ready for review. Phase 07 is ready for visual research planning. Exact versions and runtime compatibility remain unverified. The release roadmap and approved feature scope remain unchanged. No application checks were rerun.

## Checkpoints

The initial local HEAD was 8c7ecee407eb9aac32602b3c4b677b71e085a39d. The Part A checkpoint records the final product policy integration. The configured upstream remains origin/main. No push was performed.

## Phase 06 evidence

The [AI engineering strategy](../ai-engineering/INDEX.md) records public research, proposed workflows and a Phase 14 bootstrap plan. No external skills, tools or dependencies were installed. Twenty agent validation scenarios and twenty compatibility spikes remain unexecuted. Architecture and product policy deferrals remain open. No application checks were run.

## Phase 07 review

All twelve AER proposals were reviewed. Approved principles are integrated in the [AI engineering index](../ai-engineering/INDEX.md). Supplemental skill research is mandatory in Phase 14 and eight custom capabilities remain proposed for evaluation. No skills were installed.

The [visual direction index](../visual-direction/INDEX.md) records fourteen research domains, eight business domains and twenty-two modules. Gate B passed at documentation level with scoped deferrals. The hybrid direction and seven visual decisions were subsequently approved in the Phase 08 instructions. Visual inspection was limited to the public evidence in the catalog. No application, accessibility conformance, performance or compatibility tests were executed. Existing open questions, risks and unexecuted spikes remain open or unexecuted as applicable.

## Phase 07 closure

The Product Owner approved VDEC-001–007 in the Phase 08 instructions. Phase 07 is closed at the direction level. Selective glass includes navigation and dashboard cards as well as overlays. Supplemental research is mandatory in Phases 08 and 12. The six open questions, sixteen risks and twenty unexecuted spikes remain tracked. Phase 14 retains mandatory supplemental skill research.

## Phase 08 specification baseline

Phase 07 is closed at the approved direction level. Phase 08 documents a proposed Design System and Motion System baseline in the [Design System index](../design-system/INDEX.md). VDEC-001–007 are approved directions. DSD-001–007 directions are approved in the Phase 09 request. Supplemental research extends the reference catalog. No application, Figma, fonts, dependencies or skills were created or installed. Runtime and accessibility validation remain unexecuted. Phase 09 was subsequently specified as recorded below.

## Phase 08 finalization

The Product Owner approved DSD-001–007 directions. Phase 08 is closed at specification level. Three material application levels are documented. Supply is a permanent priority reference with licensing restrictions. Runtime, dependency adoption and accessibility verification remain pending.

## Phase 09 specification checkpoint

The [component architecture index](../component-architecture/INDEX.md) records the hybrid UI specification, 99 review units and mapping of 253 features. CAD-001–012 were Proposed at that checkpoint. Gate B passed with scoped documentation deferrals. Runtime, visual, security and performance validation remain unexecuted. RISK-017 tracks third-party UI source rights. Phase 10 remains planned.

## Phase 09 finalization

CAD-001–012 directions are approved. Phase 09 is closed at specification level with Gate A passed with scoped deferrals. Selective shadcn source candidates and revised Supply research directions remain conditional. No source or dependencies were adopted.

## Phase 10 specification checkpoint

Phase 09 is closed with CAD-001–012 directions approved and scoped validation deferrals. The [UI/UX Pattern System](../ui-patterns/INDEX.md) specifies 30 proposed patterns across 15 families, covering 253 features in 22 modules and eight domains. PDEC-001–011 await Product Owner approval. Gate B passed with scoped documentation deferrals. Runtime, visual, security, accessibility and performance verification remain unexecuted. RISK-018 is open. Phase 11 remains planned.

## Phase 10 finalization

PDEC-001–011 directions are approved with the explicit feedback and optimistic update conditions. Gate A passed with scoped documentation deferrals. The 30 PAT identifiers and 17 proposed acceptance scenarios remain stable. Permission references now distinguish explicit, contextual, scoped, pending and role-inapplicable cases. No implementation or verification status changed.

## Phase 11 specification checkpoint

The [Page Architecture index](../page-architecture/INDEX.md) records 13 templates, 13 visualization contracts, 7 widgets and 12 approved PTDEC directions. The 36-page inventory and 253-feature mapping are reconciled. Gate B passed with scoped design and runtime deferrals. Phase 11 specification was completed and PTDEC directions were subsequently approved. No Figma design, implementation or runtime verification has started. The six open product questions and 20 unexecuted compatibility spikes remain tracked.

## Phase 12.0 readiness checkpoint

PTDEC-001–012 directions are approved. Phase 11 is finalized at specification level with scoped validation deferrals. The [Figma readiness index](../figma-design/INDEX.md) records the read-only capability assessment, design plan and open FDR proposals. The integration authenticated with a Full seat, Starter tier and Admin role. File access and write capability remain unverified. No Figma assets or application functionality were created. Phase 12.0 documentation was complete with a scoped execution blocker. Phase 13 has not started.

## Phase 12.1 partial execution

Approved Figma decisions were integrated. One design file was created with local foundations and three of five intended studies. Five screenshots were retrieved. The Starter MCP call limit blocked further operations. Phase 12.1 remains blocked with partial results. QG-12-B awaits Product Owner approval. Phase 12.2 and Phase 13 have not started. See the [actual design evidence](../figma-design/design-traceability-and-handoff.md#phase-121-actual-exploration-evidence).

## Phase 12.1R redesign preparation

The Product Owner rejected the Phase 12.1 visual direction. Existing Figma studies are preserved as historical explorations. Engineering decisions remain in force. Redesign preparation is documented in the [Figma governance](../figma-design/design-execution-and-governance.md). Await the approved reference package and next execution prompt. No Figma edits or application changes were made. Phase 12.2 and Phase 13 remain unstarted.

## Phase 12.1R reference integration checkpoint

The approved reference package was visually reviewed and all 22 image hashes matched. Figma returned the Starter MCP call limit at library discovery. New foundations and previews are blocked. Existing historical designs remain intact. Proposed token and material changes await review. See the [execution checkpoint](../figma-design/design-execution-and-governance.md#phase-121r-approved-reference-integration).

## Phase 12.1R.1 local capability test

The registered local [CRM Design Generator](../../design/CRM%20Design%20Generator/README.md) has a TypeScript source and self-contained JavaScript build. Local validation passed with a simulated API. Figma Desktop validation awaits the Product Owner's run and screenshots or logs. No new Figma content was created by this preparation. The approved token registry remains unchanged.

## Phase 12.1R.2 generator checkpoint

The Product Owner confirmed the previous local capability test in Figma
Desktop, including the Starter single-mode limitation. The existing plugin
now prepares foundations, representative components, shell/dashboard and
responsive previews in four commands. Local build and simulation checks
passed. The updated output awaits actual Figma execution and visual approval.
The application token registry, full component catalog and dashboard module
remain unchanged. Phase 13 has not started.

## R3 master design recovery

R2 was visually rejected by the Product Owner. R3 source, local browser evidence and a single-action Figma generator are prepared. The native Figma output, font availability, prototype behavior and final visual approval remain unverified. New visual values are proposals. Phase 13 remains unstarted. See the [handoff](../figma-design/design-traceability-and-handoff.md).


# Project current state

## Current visual reconstruction

The Product Owner rejected previous generated visual foundations and selected VR-03 as the sole visual authority. The 21 alternatives were archived and removed from the active reference directory. The proposed R4 Design System, browser previews and local Figma generator are prepared. Native cleanup and execution remain pending. The application token registry, product requirements and technical architecture remain unchanged.

See [Design System](../design-system/INDEX.md), [Figma handoff](../figma-design/INDEX.md) and [reference manifest](../../design/references/REFERENCE-MANIFEST.md). Product Owner visual approval is pending. Full component and product screen generation remains deferred.

## Earlier checkpoints

Earlier phases and decisions remain recorded in their respective domain documents and Git history. Prior Figma visual outputs remain historical until reviewed cleanup.


## R4 current checkpoint

The sole reference is VR-03. The active reference directory contains one image. The other 21 were archived and removed after checksum verification. The local generator, proposed Design System and browser previews are prepared. Native cleanup, generation, prototype playback and Product Owner approval remain pending. The approved application token registry is unchanged. See [Figma handoff](../figma-design/INDEX.md).

## R4.1 runtime hotfix

The existing local plugin was rebuilt with the confirmation fix, stage diagnostics and scoped partial recovery. Local TypeScript, bundle and simulated API tests pass. Native Figma retry and Product Owner review remain pending. No visual reset or application implementation was started.

## R4.2 checkpoint

The local plugin and proposed foundation scenes are prepared. TypeScript, build, strict simulation and static quality checks passed. Browser previews are approximations. Native R4.2 execution and Product Owner approval remain pending. Phase 12 remains in progress. Phase 13 has not started.

## R4.2.1 confirmation hotfix

The Product Owner supplied native R4.2 logs showing successful historical inventory and a destination confirmation rejection before generation. The local R4.2.1 build now validates input with actionable messages and supports retry. Local tests cover the UI message handler and recovery. Native retry and Product Owner approval remain pending. Phase 12 remains in progress.


## Consolidated readiness checkpoint

The Product Owner reports successful native R4.2.1 generation and accepts a partial foundation. Earlier pending statements above describe historical checkpoints. Figma is supporting evidence, with full component and screen coverage deferred. VR-03 remains the sole visual authority. Frontend foundations will implement the executable design system and validate actual browser output. No application features were implemented in this consolidation.

| Area | Readiness and next work |
| --- | --- |
| API contracts and validation | Requirements and architecture exist. Phase 13 must define executable request, response, error, pagination, authorization and idempotency contracts with Zod validation. |
| Database and Prisma | Domain and database models are documented. Phase 15 establishes PostgreSQL, Prisma, migrations, constraints, transaction conventions and isolated seeds. No schema or migration is implemented here. |
| Authentication and authorization | Approved directions support foundation work. OQ-041 needs security and Product Owner review for session lifecycle. Enforce eligibility, tenant scope and permissions at trusted boundaries. |
| Commercial and recovery | OQ-069 and OQ-089 require coordinated recovery and concurrency decisions and tests for affected commands. OQ-090 requires legal and Product Owner jurisdiction and rate approval before tax-dependent features. |
| Privacy and files | OQ-042 keeps permanent deletion disabled pending retention and anonymization policy. OQ-043 needs file categories, limits and scanning decisions before attachment workflows. |
| Frontend | Phase 16 implements tokens, themes, localization, shared primitives, shell, feedback, tables and visualization foundations. Browser and accessibility validation remain outstanding. |
| Testing and operations | Static baseline and plugin simulations are available. Vitest, PostgreSQL integration, Playwright, mail sandbox and deployment checks need implementation and compatibility validation in their respective phases. |

Resolve decisions at their affected boundary. Session policy and trusted access enforcement matter for authentication foundations. File, privacy, commercial and tax decisions can remain deferred until their dependent workflows. Review [quality and validation](../architecture/quality-and-validation.md) and [risks](risk-register.md) before enabling sensitive operations.


## Phase 13 contract baseline

API conventions, backend execution profiles, a proposed operation inventory and representative OpenAPI examples are recorded in [architecture](../architecture/INDEX.md). The inventory maps 253 features to 206 proposed or internal operations, including 192 HTTP proposals and 14 provider, disabled or internal policies. Feature mapping includes shared projections and UI interactions. Permission grants retain their source status. The executable application remains the starter baseline.

Phase 15 can begin local infrastructure and foundation work after reviewing the scoped security and recovery gates. Provider adapter behavior, strict resource DTOs, concurrency and clean dependency compatibility remain implementation checks. File, privacy and tax policies remain scoped to their dependent features. No production API, schema or authentication was implemented.

## Phase 15 backend foundation — historical checkpoint

The repository contains a scoped backend foundation with PostgreSQL migrations, restricted Better Auth routes, authorization and audited administrative commands. Real PostgreSQL and SMTP tests were performed using isolated local processes because Docker Desktop was unavailable in the execution environment. Compose service startup and health checks remain unverified. Invitation activation and remembered sessions remain disabled. OQ-041 and OQ-069 retain their open policy status. See [local backend development](../development/backend-local.md) and [backend specifications](../architecture/backend-specifications.md). Phase 16 has not started.

## Phase 15.1 runtime and hardening — historical checkpoint

The owner reported successful Docker setup, migration, seed and Prisma Studio inspection. Agent verification independently confirmed both Compose containers healthy, loopback ports, the named PostgreSQL volume, migration status and read-only development counts. The development database contained one organization, three synthetic CRM users, seven roles, 188 permissions, one team and three memberships, with zero role grants, delegation grants and provider accounts. Two idle connections were observed, so the development database was not restarted. Persistence across restart remains unverified.

Environment setup now preserves existing files and handles concurrent creation. Test targets are validated against the distinct local development target. Recovery authority is evaluated under the organization lock using active credential-backed users and effective grants and delegations. Testing and documentation governance are linked from AGENTS.md. See the [testing strategy](../architecture/testing-strategy.md), [command reference](../development/commands.md) and [documentation governance](documentation-governance.md).

The isolated clean npm ci and Prisma generation succeeded. PostgreSQL integration and built HTTP smoke use the test database and real local Mailpit. Phase 15 remains subject to the documented persistence check and unresolved security policies. Phase 16 has not started.

## Phase 15.2 closure

Phase 15 and Phase 15.1 are complete at backend foundation scope. Phase 15.2 records the owner-verified PostgreSQL restart evidence. The owner observed Role 7, Permission 188 and CrmUser 3 both before and after restarting PostgreSQL with the named volume preserved. PostgreSQL and Mailpit were reported healthy and ports remained loopback-only. No intervening migration or seed was reported. This evidence covers the observed counts only and was not independently executed by the agent.

Phase 16 Frontend Foundations is ready to start. Implementation has not begun. Scoped security and feature policies remain open as recorded in the [risk register](risk-register.md) and [open questions](../product/requirements/open-questions.md).

## Phase 16 frontend foundation

The approved image is registered in the [reference manifest](../../design/references/REFERENCE-MANIFEST.md). The application uses the [executable token registry](../design-system/implementation.md). The protected shell, authentication forms, preferences, shared controls, table and chart foundations are implemented. The backend remains authoritative for access.

Representative verification passed 29 unit and component tests, 7 browser preview tests, one real isolated browser authentication journey, 12 PostgreSQL integration tests with Mailpit, the HTTP smoke suite, TypeScript, lint and the production build. Browser scans covered four locale and theme combinations and ten viewport widths. See [quality evidence](../architecture/quality-and-validation.md).

Visual acceptance remains with the Product Owner. Full module workflows, production analytics, browser recovery journeys, manual assistive technology review and deployment TLS verification remain pending. Phase 17 has not begun. Start it after the owner accepts the visual foundation and reviews the remaining gates.


## Phase 16.1 visual refinement

The shared shell, materials, tokens, preview widgets, filters, feedback and chart host were refined. The real workspace uses session and profile data only. Browser evidence is in design/reviews/phase-16.1. The reference hierarchy is recorded in the reference manifest. Product Owner visual approval remains pending. Phase 17 has not started.

## Phase 16.1 acceptance and Phase 17

The Product Owner reports personal review and acceptance of the Phase 16.1 visual implementation. Phase 16 and Phase 16.1 are complete. No independent external visual approval is claimed. Phase 17 is in progress. See the [Contacts evidence](../development/contacts-phase-17.md) for the current gate status.

## Phase 17.1 permission governance

The structured permission catalog and local bootstrap hardening are implemented. The proposed administrator profile requires explicit Product Owner approval before a permanent account can be created. No permanent administrator was created during verification. Phase 17 remains subject to functional and visual review. Phase 18 has not started.

## Authentication visual review

The Product Owner rejected the previous sign-in and password-recovery visual design. A focused redesign of sign-in, recovery and reset is in progress. The new implementation has an authentication-specific layout, direct language and light/dark switches, bilingual field messages and reduced-motion support. Visual acceptance requires Product Owner review of rendered desktop and mobile screens in both locales and themes. The rest of the CRM interface retains its existing status.

The Product Owner also rejected the initial redesign's gradient button, letter logo, particle background and generic illustration. A second design pass now uses a solid action color, a three-node mark and a Contacts-shaped preview without business data. This pass awaits browser evidence and Product Owner review.

The current authentication pass adds a lightweight connected particle field, a glass form and preview, keyboard-operable preview controls and localized login feedback. Browser verification covers sign-in, recovery and preview controls. Screenshots are in `design/reviews/auth-refresh/`; visual approval and broader application of the proposed glass material remain pending. See [glass and authentication review](../development/glass-and-auth.md).

The latest sign-in revision replaces the workspace preview with an illustrative world network, centers the animated CRM mark and keeps the form on the left in English and on the right in Persian. Local fonts, field icons and conditional password visibility are implemented. Product Owner visual approval remains pending.

The subsequent revision strengthens the glass backgrounds, expands the map locations and adds moving route packets. Authentication headings now use Fraunces and Noto Naskh Arabic. Recovery has a shorter layout and a matching arrow button. Browser evidence is recorded in `design/reviews/auth-refresh/` and awaits Product Owner review.

The latest review rejects the colored glass gradients and separate display fonts. The current implementation uses neutral light and dark surfaces, one font per locale and a compact logo beside the heading. The map has no enclosing panel, and the flag appears when its traveling point reaches a destination. New browser evidence is in `design/reviews/auth-refresh/`. Visual approval remains pending.

## Code ownership and agent portability pass

The structural pass separated reusable UI into per-component folders under `src/components/ui`, moved component-owned CSS beside its code, and placed auth layout, art, feedback and styles and the stage-specific preview filter with their features. Shared transport schemas remain in `src/shared/contracts`. The shell now reads its Contacts navigation label from the shared bilingual catalog. ESLint enforces the shared, shell and feature import boundaries. `CLAUDE.md` and `GEMINI.md` route their tools to `AGENTS.md`; canonical skills remain in `.agents/skills`, with Claude discovery entries in `.claude/skills`. The architecture and debugging skills are project-owned additions. Existing Lucide, Zod and React Hook Form remain the package choices; Motion and GSAP are conditional on a validated interaction need. This pass introduces no new permissions, API or database changes. Visual parity and Product Owner review remain separate gates. See [code structure](../architecture/code-structure.md) and [skills strategy](../ai-engineering/skills-strategy.md).

Agent-executed evidence: `npm run check:local` passed 36 unit tests, TypeScript, lint and documentation checks (13 canonical skills, 818 local links, 206 API operations and 188 permissions). `npm run build` passed after Windows junction creation was allowed. The synthetic browser suite passed all 9 tests, including English/Persian, dark/light, responsive overflow, keyboard, forms, filters and chart interactions. A fresh English dark screenshot was visually inspected against the earlier preview and the Phase 16 reference; the preview content differs by implementation phase, while palette, density and shell treatment remain aligned. The screenshot is a local synthetic artifact in `test-results/architecture-en-dark.png`. Manual screen reader and Product Owner visual acceptance are still open. The first sandboxed Edge launch closed before tests; the permitted browser run passed without changing application code.

## CSS ownership and future feature workflow

The structural pass now uses one owned stylesheet per styled reusable UI component instead of repeated interface/refinement/glass phase files. `src/styles/tokens.css` owns shared semantic values, `src/styles/base.css` owns global defaults, shell/templates own layout CSS and features own domain CSS. `src/app/globals.css` imports them in dependency order. `npm run check:styles` checks file ownership and import order. The [feature implementation guide](../architecture/feature-implementation-guide.md) records the route, feature, server, CSS, test and documentation path for future agents. A responsive sidebar regression found during screenshot comparison was corrected by placing layout media rules after base rules and adding a browser assertion for sidebar and mobile toggle visibility. Visual acceptance remains with the Product Owner.

Verification for this CSS pass: `npm run check:local` passed 36 unit tests, TypeScript, lint, 835 local documentation links, 206 API operations, 188 permission records and the new 17-UI/4-feature style check. `npm run test:browser` passed all 9 preview tests, including the new mobile shell assertions. `npm run build` compiled the Next 16.5.3 production app. Fresh screenshots in four locale/theme combinations and at mobile width were compared with local pre-change captures; the desktop layouts remain visually aligned and the mobile sidebar is hidden. The mobile pre-change capture included an intermittent development overlay, so exact pixel parity there is not a useful acceptance measure. No database or authenticated browser test was run for this CSS-only pass.
