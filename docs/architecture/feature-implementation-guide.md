# Implementing a CRM feature

This is the default implementation path for an agent adding a feature to the current **Next.js modular monolith**. Read [code structure](code-structure.md) for executable ownership, then load only the feature's owning requirements, domain contracts and dependencies through [docs/INDEX.md](../INDEX.md). Approved product, security and API contracts govern behavior; this guide governs code placement and verification.

## Before coding

1. Identify the feature ID, domain owner, actor, permission IDs, organization and record scope, workflow states, audit events, API operations, UI states and acceptance criteria. Record an unresolved decision instead of inventing policy.
2. Read the relevant installed guide under `node_modules/next/dist/docs/` for the installed Next version before changing routes, data flow, CSS or Server/Client boundaries. Consult [API contracts](api-contracts.md), [backend specifications](backend-specifications.md) and [API inventory](api-inventory.md) for backend work.
3. Inspect the nearest existing feature, service, UI primitive, token and tests. Reuse an existing mechanism when its contract fits. Add a dependency only for a demonstrated need after checking bundle, accessibility, maintenance, licensing and server/client fit.

## Ownership and data flow

| Concern | Location and rule |
| --- | --- |
| URL entry | `src/app/**/page.tsx`, `layout.tsx` and `route.ts` compose or delegate. Keep handlers thin; use the installed Next conventions. |
| Frontend feature | `src/features/<domain>/` owns domain-specific page, local components, state, labels and CSS. Export a small public entry where a route needs one. Do not put domain behavior in generic UI. |
| Reusable UI | `src/components/ui/<component>/` owns the component and its `styles.css` when styling is needed. A component may use another primitive's stylesheet. Promote only after a real cross-feature use or stable generic contract. |
| Shell and templates | `src/components/layouts/` and `src/components/templates/` own cross-feature composition. The shell reads common navigation labels from `src/i18n`; it does not import feature-private modules. |
| Browser/server transport | `src/shared/contracts/` contains browser-safe Zod schemas and stable DTO types. Parse untrusted input at the server boundary. Do not import database or authorization code here. |
| Backend | `src/server/` owns authorization, tenant scope, transactions, version checks, idempotency, audit, outbox and persistence. Route Handlers and Server Actions call the same authorized application service. Never infer permission from a hidden control or a role name. |
| Infrastructure | `src/lib/`, `src/i18n/` and shared hooks contain only proven cross-feature concerns. Keep browser and server imports separate. |

Follow the dependency direction `app → feature → reusable UI / shared contract` and `app transport → server service → persistence`; the server may use shared contracts. Shared modules and the shell do not import feature-private code. Avoid cross-feature imports unless a public entry and explicit dependency are justified. Run lint for the executable boundary rules.

## CSS and design system

`src/styles/tokens.css` is the single runtime registry for globally reused color, spacing, sizing, type, radius, shadow, motion and material values, including theme variants. `src/styles/base.css` owns element defaults and global accessibility rules. Shell and templates own their layout CSS; each reusable UI component owns one optional `styles.css`; each feature owns its own CSS. `src/app/globals.css` imports these once in order: Tailwind, tokens, base, shell/templates, UI, features. Use semantic variables and logical properties. A component may define a private local custom property for an internal state; promote repeated values to the token registry through design review. Do not create parallel `interface.css`/`refinement.css`/`glass.css` layers per component or copy a generic selector into several features.

Keep responsive rules with the component, feature or layout whose behavior they change. Check cascade order: base rules must not override a narrower media rule at the same specificity. Use `npm run check:styles` to catch file ownership and import drift. This structural rule does not approve new visual values. Compare actual screens to the [active reference](../../design/references/REFERENCE-MANIFEST.md) and obtain Product Owner review for consequential appearance changes.

## Complete the feature

1. Implement from an acceptance test or contract example. Cover valid, invalid, denied, cross-tenant, stale-version and retry behavior where applicable. Keep test data isolated from development data.
2. Verify server scope at the trusted boundary, UI loading/empty/error/denied/success states, keyboard and focus, English LTR and Persian RTL, both themes, localized dates and reduced motion. Select mobile and desktop widths by risk.
3. Run relevant unit, integration and browser tests plus `npm run check:local` and `npm run build`. For contract changes run `node scripts/validate-api-spec.cjs` and `npm run check:permissions`. Follow the [testing strategy](testing-strategy.md) and [command reference](../development/commands.md); do not reset shared databases.
4. Update the owning requirements, contracts, architecture, component/design documentation and [current state](../project/current-state.md) for what changed. Record commands actually run, residual risks and pending Product Owner decisions under [documentation governance](../project/documentation-governance.md). Inspect the Git diff and preserve unrelated work. Do not commit or push without authorization.

When a future task needs a new repeatable workflow, review its source, license, scripts and privileges before adding a focused project skill under `.agents/skills`; register it in [skills strategy](../ai-engineering/skills-strategy.md) and expose it to Claude through `.claude/skills`. Do not install a broad skill pack by default.
