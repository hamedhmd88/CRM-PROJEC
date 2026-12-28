# Testing strategy

## Ownership and execution

The owning domain defines acceptance criteria and identifies risks before implementation. Add tests alongside changes and run the relevant checks during development. The quality handoff records executed evidence and limitations. The [local workflow](../development/backend-local.md) owns environment commands and the [command reference](../development/commands.md) owns script behavior.

| Category | Scope and owner | Tool and timing |
| --- | --- | --- |
| Unit | Pure domain rules, schemas, policies, scripts | Vitest on each relevant change |
| Database integration | Services, constraints, migrations, audit, concurrency | Vitest with real isolated PostgreSQL before backend handoff |
| API and security | Route transport, identity, authorization, error and cache contracts | Vitest route tests and HTTP smoke against the built app before sensitive changes ship |
| Infrastructure | Compose configuration, health, SMTP, persistence | Docker and Mailpit at setup and infrastructure changes |
| Components and hooks | Shared UI, forms, state, navigation and feedback | React Testing Library and jsdom for representative shared controls |
| End-to-end | Critical authenticated journeys and cross-layer contracts | Playwright with isolated real authentication and local browser previews |
| Accessibility | Keyboard, focus, names, errors, contrast, reflow and reduced motion | Automated axe checks plus manual keyboard and assistive technology review |
| Visual and responsive | Shared patterns, shell, themes, locales and layouts | Playwright screenshots of synthetic previews and isolated authenticated workspace |
| Performance | API latency, queries, pooling, contention, memory, rendering, bundles and interaction | Measure representative workloads during relevant slices; evaluate Lighthouse and k6 for release verification |

Vitest, Zod, React Testing Library, jsdom, Playwright and axe are in use. MSW is optional for browser network isolation. Lighthouse and k6 remain deferred until measured workloads justify them.

## Organization and fixtures

Use tests/unit for deterministic pure behavior and isolated script tests. Use tests/integration for real PostgreSQL, provider and route behavior. Name suites for observable behavior and files *.test.ts. Keep fixtures close to their owning suite until reuse warrants a helper. Mock external boundaries in unit tests only. Never mock PostgreSQL as evidence of database integrity.

TEST_DATABASE_URL must identify an approved local database distinct from DATABASE_URL. The test runner validates the protocol, host, query options and database names. Test migrations create the isolated database if absent. Fixtures use unique synthetic identities and clean only explicitly tracked records. Failed setup may leave isolated fixtures for review. SMTP tests require CRM_TEST_SMTP=1 and local Mailpit. Never run cleanup on development data.

## Frontend verification

Use accessible queries and realistic user interactions for primitives, forms, dialogs, drawers, menus, popovers, tooltips, tabs, navigation, tables, filtering, sorting, pagination, selection, bulk actions, drag and drop, feedback, loading, empty, error and permission states. Verify keyboard interaction, focus restoration, Escape, disabled and pending states, validation, duplicate submission and recovery as applicable. Follow the owning [UI patterns](../ui-patterns/INDEX.md) and component contracts.

Check English LTR and Persian RTL, mixed text, localized digits and Gregorian/Jalali presentation, theme light/dark/system, directional icons, charts and reduced motion. Consider widths 320, 390, 600, 768, 820, 1024, 1280, 1440, 1920 and ultrawide. Use representative combinations for ordinary changes and the full relevant matrix for critical shell and authentication flows. Automated accessibility checks require manual keyboard, screen reader and contrast review for WCAG 2.2 AA.

The [Phase 16 reference](../../design/references/REFERENCE-MANIFEST.md) is the visual authority and Figma is supporting evidence. Future screenshot baselines require owner approval. Pin browser, fonts, viewport, locale, theme, animation settings and synthetic data. Review intentional differences before updating baselines. Restrict traces and screenshots to synthetic data and define retention before CI adoption. Broader browser coverage and CI remain planned.

## Critical traceability

| Requirement | Implementation | Evidence |
| --- | --- | --- |
| BR-005, OQ-009, API-017/018 | recovery-authority and user-access services | integration/backend.test.ts concurrent recovery test |
| INT-001/004/005/007/008 | restricted auth route and provider | integration/backend.test.ts and test:smoke |
| API-S01, API-017/018/021 | session and administrative routes | test:smoke and integration/backend.test.ts |
| PERM scope rules | authorization.ts | unit/authorization.test.ts |
| Local environment safety | setup-env.mjs and test-target.mjs | unit/setup-env.test.ts and unit/test-target.test.ts |

A listed test provides evidence only for its assertions. Record executions and gaps in current state. Future feature tests should reference owning FR, BR, AC, API, INT, PERM and PAT identifiers where applicable.

## Coverage and regression

Review statement, branch, function and line coverage alongside requirement and critical scenario coverage. No global percentage gate is approved. Prioritize security, financial integrity, authorization, state transitions, transactions, concurrency and idempotency. Collect measured baselines before proposing scoped thresholds. Record exclusions and reasons.

For a defect, reproduce the failure when practical, add a behavioral regression test, fix it, rerun related tests and update the owning documentation. Document manual verification where automation is impractical. Avoid retries that conceal flaky tests.

## Future performance and CI

Measure API latency, query plans, connection limits, contention and memory using isolated representative datasets. Measure rendering, navigation, bundle size, tables, charts and mobile interactions in the browser. Establish targets from approved requirements and measured baselines. Keep stress workloads off active development databases.

A future CI job should install from the lockfile, generate Prisma Client, start isolated PostgreSQL and Mailpit, migrate the test database, run unit and integration tests, typecheck, lint, validate docs and build. Run HTTP smoke after build. Add browser suites when implemented. Publish only sanitized artifacts with retention limits. No remote pipeline is configured by this policy.


## Phase 16.1 visual regression

Browser checks cover four locale and theme combinations, responsive widths, keyboard overlays, filters, feedback and chart resizing. Installed Edge supplies rendered evidence. Automated accessibility scans supplement manual review. Capture evidence with scripts/capture-phase-16-1.mjs against the development server. Real authentication tests require the isolated test database and production build.

## Phase 17.1 permission and bootstrap verification

Run npm run check:permissions and npm run test:unit for catalog consistency and eligibility checks. Run npm run test:migrate followed by npm run test:integration against the validated isolated test database. Set CRM_TEST_SMTP=1 to include the Mailpit recovery test and remove it afterward. Integration files run sequentially to protect shared fixtures. Bootstrap tests cover rejection, transaction rollback, concurrent attempts, recovery authority and credential login. No permanent development account is created by these tests.
