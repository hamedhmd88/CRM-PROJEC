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

## Phase 04 research review

All six risk statuses remain unchanged. The [technology evaluation](../technology/technology-evaluation.md) and [compatibility review](../technology/compatibility-and-dependencies.md) provide the research evidence.

| Risk | Mitigation direction | Responsible work |
|---|---|---|
| RISK-001 | ESLint 9 is EOL. Review a supported Next configuration and plugin peer set for ESLint 10 | Phases 14–15 |
| RISK-002 | Run a clean locked install in an isolated environment after resolving Windows file locks | Phases 14–15 |
| RISK-003 | Adopt licensed local fonts and verify offline builds and Persian glyphs | Phases 08 and 16 |
| RISK-004 | Reconcile extraneous packages through an isolated clean install and lockfile review | Phase 14 |
| RISK-005 | Define current authorization, cache isolation and invalidation. Verify cross-user behavior | Phases 05 and 15 |
| RISK-006 | Establish unit, integration, browser, accessibility and security gates | Phases 14–17 and 20 |

Financial precision, Jalali conversion, Persian PDF shaping and database coordination remain compatibility risks covered by the [handoff spikes](../technology/architecture-handoff.md). Their controls have not been implemented or verified.

## Phase 05 architecture risk review

RISK-001–006 remain open. ESLint support requires a compatible plugin path, clean installation needs isolated evidence, local fonts need offline validation, extraneous packages need reproducibility review, cache isolation needs negative tests, and testing foundations remain unimplemented. Proposed controls do not close any risk.

## RISK-007 — Concurrent business integrity

**Status** Open. **Owner** Technical Lead, Phase 15. Concurrent conversions, stage changes and administrator removal may violate invariants. Coordinate writes with unique constraints, version checks and locks. Validate races and uncertain commits under OQ-069 and OQ-089.

## RISK-008 — Financial precision and policy

**Status** Open. **Owner** Commercial engineering and Product Owner, Phases 15–18. Rounding and allocation may diverge from historical terms. Use exact decimals, immutable snapshots and reviewed fixtures. Legal tax policy remains open under OQ-090.

## RISK-009 — Identity integration and effective access

**Status** Open. **Owner** Security lead, Phase 15. Provider sessions and CRM grants may diverge. Recheck current eligibility, deny pending grants and test revocation, delegation and recovery administrator protection. OQ-041 remains open.

## RISK-010 — Durable work and private files

**Status** Open. **Owner** Runtime and security leads, Phases 15–18. Worker interruption, unsafe uploads and unauthorized downloads may expose or lose data. Validate outbox recovery, idempotency, private storage and access checks. OQ-042–043 require privacy and security decisions.

## RISK-011 — Calendar and document correctness

**Status** Open. **Owner** Frontend and commercial leads, Phases 16–18. Jalali recurrence, timezone conversion and Persian PDF rendering may produce incorrect output. Validate independent calendar fixtures and historical bilingual document rendering before adoption.

## Phase 06 agent engineering review

The existing risks remain open. RISK-001–006 cover dependency, cache and testing foundations. RISK-007–011 cover integrity, finance, identity, durable work, files and calendar correctness. Proposed controls do not close these risks.

## RISK-012 — Agent skill supply chain

**Status** Open. **Owner** Technical Lead and security, Phase 14. An external skill can request network access, execute scripts or override instructions. Review source, license, revision and permissions before adoption. Detect changes through revision and permission review. Remove the skill and restore the reviewed revision if compromised. Evidence includes source inspection and isolated activation checks.

## RISK-013 — Agent scope and context drift

**Status** Open. **Owner** Technical Lead, Phase 14. Stale or conflicting guidance and excessive permissions can cause unauthorized changes or disclosure. Use scoped context, authority checks and restricted tools. Detect through instruction conflict and dirty-tree scenarios. Stop affected work, preserve user changes and review the diff. Evidence includes routing and permission validation.

## RISK-014 — Unsupported agent evidence

**Status** Open. **Owner** Quality lead, Phases 14–20. An agent may claim tests passed without execution or alter checks to hide failure. Require command outcomes and independent review for high-risk work. Detect through CI and evidence comparison. Reopen failed gates and restore weakened checks through authorized changes. Evidence includes failed-test and regression scenarios.

## Phase 07 visual research risks

## RISK-015 — Translucent surface rendering and contrast

**Status** Open. **Owner** Frontend and accessibility leads, Phases 08, 16 and 19. Blurred or composited backgrounds can obscure content and increase rendering cost on mobile. Restrict effects to approved selective navigation, cards and bounded overlays. Keep text on stable backing and provide opaque fallbacks. Detect through theme, contrast and scrolling checks on representative devices. Remove the effect where evidence is insufficient. No runtime measurements have been made.

## RISK-016 — Geographic and chart interpretation

**Status** Open. **Owner** Analytics and accessibility leads, Phases 08, 16, 18 and 20. Unlabeled series, ambiguous geography or missing data alternatives can misrepresent sales performance. Define scope, units, periods and missing-data behavior, provide ranked tables and review map asset licensing. Detect through keyboard, screen reader and data reconciliation checks. Validate before release.

## RISK-017 — Third-party UI source redistribution

**Status** Open. **Owner** Technical Lead and legal review, Phases 12, 14, 16, 18 and 20. Restricted UI source may enter a shared repository or distributed build without sufficient rights. Record the selected license, project scope, notices and collaborator rights before import. Detect through provenance review and dependency audit. Remove unauthorized material and replace it with an independently specified component if rights cannot be established. The [Supply audit](../component-architecture/supply-audit.md) records current evidence. Existing RISK-012 and RISK-015 remain open.

## RISK-018 — Interaction state and feedback divergence

**Status** Open. **Owner** Frontend and quality leads, Phases 13, 16, 18 and 20. Stale responses, inconsistent feedback or retained selections can misrepresent committed state or disclose data after access changes. Use scoped state, latest-response protection, authoritative reconciliation and one feedback owner. Detect through permission-change, conflict and lost-acknowledgement scenarios. Existing RISK-005 and RISK-007 remain open.

## RISK-019 — Responsive page composition and focus loss

**Status** Open. **Owner** Design and frontend accessibility leads, Phases 12, 16, 18 and 20. Reflow, nested scrolling and translated labels can hide actions or lose focus across shell, table and dashboard surfaces. Preserve logical reading order, visible focus, bounded scrolling and accessible alternatives. Detect through narrow viewport, zoom, RTL, keyboard and screen reader checks. Correct failing compositions before acceptance. Runtime evidence remains unexecuted.

## RISK-020 — Figma execution access and plan constraints

**Status** Open. **Owner** Product Owner and design lead, Phases 12.0–12.3. An authenticated integration can lack target file permissions or plan features required for shared libraries and modes. Confirm the destination, sharing policy, plan strategy and authorized write capability before design execution. Use documented local styles and components where appropriate. Audit manual theme mappings for drift. Stop foundation creation if required access or representation cannot be established. No write operation was performed.

### RISK-020 — Phase 12.1 evidence

The authorized file and local write tests succeeded. Adding a second variable mode returned the Starter one-mode limit. Screenshot retrieval and a documented alternative subsequently hit the MCP call limit. Explicit theme frames were used. The reset time is unknown. Continue in the same file when access returns. File-level sharing settings and published libraries remain unverified.

## R3 design recovery risks

Native Figma rendering, font availability, variable bindings and performance remain unverified. Review exported evidence and test a repeat run before approval. Browser screenshots use the shared scene specification and may differ from native text, effects and geometry. Schematic geography and illustrative component states need domain review. The approved token registry remains unchanged.


## R4 validation risks

Native Figma rendering, font weights, bindings, background effects and prototype playback remain unverified. The reset requires a verified file duplicate and explicit target confirmation. Unmarked objects and externally referenced assets require manual review. Browser previews approximate native blur and text rendering. Grain and inner shadow remain CSS proposals. The application token registry remains unchanged.

## R4.1 runtime validation risk

The Desktop failure was traced to an unsupported figma.hideUI() call. The fix is locally simulated. Native API differences, export support, legacy partial ownership and rendering remain open risks. Recovery blocks on changed fingerprints or unresolved dependencies. Legacy content requires manual review and a verified backup. Collect R4.1 logs and screenshots before approval.

## R4.2 review risks

Native rendering, font availability, variable bindings, performance and prototype playback remain unverified. Browser previews cannot establish native fidelity or accessibility conformance. Existing edited assets may block reuse and require inspection. Preserve the backup and collect native evidence before approval.

## R4.2.1 confirmation risk

R4.2 rejected a confirmation without identifying the failed predicate. The supplied log cannot establish whether the key or boolean differed. R4.2.1 separates validation conditions and retains manual verification when the native key is unavailable. Collect the new diagnostics if failure persists. Preserve historical sections and the backup.


## Implementation-led design risks

The Product Owner accepts the R4.2.1 partial baseline. Complete native fidelity and component coverage remain unverified. Historical Figma risk entries above retain their original evidence.

Frontend and design owners should compare application screenshots with VR-03 in both themes and directions. Check composited contrast, responsive reflow, focus, reduced motion and font shaping. Record defects and Product Owner review during Phase 16 and subsequent slices. Track approved token changes separately from R4 proposals.


## Phase 13 contract risks

Proposed route and permission mappings require review against the owning requirements before enabling operations. Test tenant and record scope on every entry point. Provider session policy and recovery coordination remain subject to OQ-041 and OQ-069. OQ-042, OQ-043, OQ-089 and OQ-090 gate their dependent workflows. Validate PostgreSQL races, lost acknowledgements and cache isolation during foundations.

## Phase 15 backend implementation risks

Docker startup and health checks require verification on the owner's Docker Desktop installation. Invitation activation remains disabled pending an atomic provider integration. The local common-password blocklist requires periodic maintenance and a deployment-specific compromised-password policy. Synchronous email delivery has no durable retry or outbox. Bootstrap can leave an ineligible provider identity after a failed transaction. OQ-041 and OQ-069 remain open for broader session and recovery policy. Production deployment requires independent security and operational review.

## Phase 15.1 verification — historical

Docker health and Compose configuration were independently verified through the existing CLI with access to the named pipe. At that checkpoint development persistence across restart remained unverified because two idle connections were present. Clean isolated npm ci succeeded. The recovery invariant now checks effective grants and delegations under the organization lock. Future role and permission mutation services must use the same guard. Email delivery remains synchronous, the common-password list needs maintenance, and production security review remains pending. Test and visual coverage beyond the implemented scope remain planned.

## Phase 15.2 persistence closure

The local PostgreSQL restart persistence verification item is closed based on owner-provided evidence. Role 7, Permission 188 and CrmUser 3 were unchanged across the restart. This verifies the observed counts only. Full content integrity, backups and disaster recovery remain unverified. Preserve the other Phase 15.1 risks, including production TLS and proxy trust, security review, ESLint support, email reliability and future frontend testing. OQ-041, OQ-042, OQ-043, OQ-069, OQ-089 and OQ-090 remain open.

## Phase 16 residual risks

Visual fidelity requires Product Owner review of the [browser evidence](../architecture/quality-and-validation.md). Automated axe checks do not establish full WCAG 2.2 AA compliance. Manual screen reader and broader assistive technology review remain pending. Measure chart and route performance with representative production datasets when those features exist. Browser password recovery and deployment TLS remain unverified. Preserve the existing session, retention, file, concurrency, commercial and tax policy risks under OQ-041, OQ-042, OQ-043, OQ-069, OQ-089 and OQ-090.


## Phase 16.1 residual risks

Visual acceptance and comprehensive assistive technology review remain pending. Production analytics, target definitions and geographic boundary licensing depend on future approved contracts. The preview uses synthetic country aggregates and no map dataset.

## Phase 17.1 residual risks

The local approval file is an operator attestation protected by workstation access controls. Product approval of the general role matrix remains pending. Legacy unlinked identities require operator investigation. Production provisioning, distributed rate limiting and recovery email operations require separate review.
