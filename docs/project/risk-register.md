# Risk register

Risks are planning records. Additional limitations include unverified browser visuals, a previously reported temporary SWC artifact, the historical absence of a remote before origin was configured and the starter application's lack of CRM production readiness. These limitations are not automatically blockers.

## RISK-001 — ESLint Support Lifecycle

**Status** — Open.

**Target phase** — Technical Stack Review.

**Description and evidence** — The prior report states ESLint 9.39.5 is outside upstream support and was selected for peer compatibility.

**Potential impact** — Security and maintenance fixes may be unavailable.

**Proposed mitigation** — Evaluate a supported ESLint and compatible plugin set.

**Verification** — Historical report; support dates were not independently checked in this phase.

## RISK-002 — Clean Installation Reproducibility

**Status** — Open.

**Target phase** — Engineering Foundations.

**Description and evidence** — npm ci failed while a running Next.js process held a Windows SWC binary. npm install restored dependencies.

**Potential impact** — Clean installation remains unverified.

**Proposed mitigation** — Validate npm ci in an isolated environment with no process holding the binary.

**Verification** — Historical report; not rerun.

## RISK-003 — Font Network Dependency

**Status** — Open.

**Target phase** — Design System and Frontend Foundations.

**Description and evidence** — The starter uses next/font/google. A prior build required network access.

**Potential impact** — Offline builds may fail to retrieve fonts.

**Proposed mitigation** — Evaluate licensed local English and Persian fonts and next/font/local.

**Verification** — Source usage inspected; build behavior is historical.

## RISK-004 — Optional Extraneous Dependencies

**Status** — Monitoring.

**Target phase** — Dependency Review.

**Description and evidence** — The prior report noted @img/sharp-wasm32, @emnapi/runtime and tslib as extraneous with optional metadata. npm ls --all passed after the ESLint adjustment.

**Potential impact** — Environment-specific artifacts may complicate clean installs.

**Proposed mitigation** — Review a clean lockfile installation when safe.

**Verification** — Historical report; dependency commands not rerun.

## RISK-005 — Cache and Sensitive Data Isolation

**Status** — Open.

**Target phase** — Backend Architecture.

**Description and evidence** — cacheComponents and partialPrefetching are enabled in next.config.ts.

**Potential impact** — Incorrect caching could expose user-specific data.

**Proposed mitigation** — Define permission-aware cache boundaries, invalidation and isolation before sensitive operations.

**Verification** — Configuration inspected; security behavior unverified.

## RISK-006 — Automated Testing Infrastructure

**Status** — Open.

**Target phase** — Testing and Engineering Foundations.

**Description and evidence** — No dedicated test tooling is declared in package.json.

**Potential impact** — Future regressions may go undetected.

**Proposed mitigation** — Plan unit, integration, end-to-end, accessibility and security validation.

**Verification** — Manifest inspected; no tests executed.

## Phase 02.12 review

All six risk records retain their existing statuses. Review RISK-001 and RISK-004 during Phase 04 stack selection, RISK-002 during engineering foundations, RISK-003 during design and frontend foundations, RISK-005 during Phase 05 architecture, and RISK-006 during engineering foundations and Phase 20 testing. No runtime or dependency checks were performed in this review.
