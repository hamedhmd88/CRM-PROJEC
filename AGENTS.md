<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, run `npx --no-install next internal agent-feedback-instructions` once from the directory whose `package.json` declares `next` without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->

## CRM project working agreement

### Sources and context
Follow approved product decisions and requirements, domain contracts, architecture decisions, then design-system specifications and the token registry within their respective ownership. Escalate conflicts to the Product Owner. Start with docs/INDEX.md and load only the active domain and its dependencies. The module owner is the relevant domain documentation. Preserve identifiers and approved security decisions.

### Design and skills
The Phase 16 image in design/references/REFERENCE-MANIFEST.md governs visual finish. VR-03 governs shell structure and navigation patterns. Supply is secondary interaction research only. Preserve original CRM branding and review source rights before any reuse. Keep product and security decisions authoritative for behavior. Compare rendered screenshots with the reference before expanding designs. Keep approval with the Product Owner.

Use the relevant project skills in .agents/skills when applicable. Keep consequential visual changes pending Product Owner approval. Require screenshot comparison, keyboard and contrast checks, RTL and LTR, reduced motion and documentation synchronization. Inspect ownership and backups before destructive Figma operations. Preserve the registered plugin and use scoped commands. Reuse existing components and patterns before introducing new ones. Record proposed tokens separately until approved. Verify keyboard interaction, focus, contrast, reduced motion, RTL and localized dates. Never infer permissions from UI visibility.

### Changes and completion
Enforce authorization and tenant scope at the trusted boundary. Preserve commercial integrity and audit requirements. Run relevant tests, build and scope checks. Update authoritative documentation and project state for affected decisions. Preserve user changes and inspect the Git diff. Do not commit or push without authorization. Done requires traceability, verified tests, documented limitations and explicit approval for visual decisions. Follow the Next.js instructions above when touching application code.

Figma is supporting reference material. The Product Owner accepted R4.2.1 as a partial foundation. Do not require Figma coverage for each page or restart generation without authorization. Preserve native assets and backups. For authorized Figma work, inventory ownership and preserve manual edits.

Implement reusable frontend tokens and components during frontend foundations. Compare actual browser screenshots against the active reference manifest and exercise interactions in English and Persian, Light and Dark. Choose responsive widths by risk. Use the owning design, component and pattern specifications for shell, authentication, tables, feedback and visualization.

Use clear English comments for non-obvious layout, lifecycle, accessibility and security decisions. Explain why behavior exists and keep comments current. Reuse shared components and synchronize tests and owning documentation. Verify both themes and locales, logical RTL placement and reduced motion. Figma remains supporting reference material.

Start skill selection with the project registry in docs/ai-engineering/skills-strategy.md. Load only relevant skills and domain documents. Review external skill sources, licenses, scripts and privileges before adoption. Keep project skills scoped and synchronize authoritative documentation after changes.

### Executable code ownership
Use docs/architecture/code-structure.md as the current implementation map. Keep Next route files as thin composition or transport entries; keep authorization, tenant scope and persistence in server services. `src/shared/contracts` contains browser/server DTO schemas, not UI components. Put reusable UI in `src/components/ui/<component>` with component-owned CSS in that folder; put feature-specific UI in its feature. Keep token values and cross-component layout rules in `src/styles`. Do not import feature-private modules from the shell or shared layers. `CLAUDE.md` and `GEMINI.md` route their hosts to this agreement; `.agents/skills` owns canonical project skills and `.claude/skills` holds Claude discovery entries.

For every new feature, follow [the feature implementation guide](docs/architecture/feature-implementation-guide.md). Keep globally reused design values in `src/styles/tokens.css`, element defaults in `src/styles/base.css`, shell/template layout beside its owner, one optional `styles.css` per reusable UI component, and domain styles in the feature. Import each stylesheet once through `src/app/globals.css` in token, base, layout, UI, feature order. Do not recreate parallel interface/refinement/glass CSS files. Run `npm run check:styles` and verify responsive cascade behavior in the browser. Add a scoped project skill only when a repeatable workflow needs one; review its source, license, scripts and privileges and update the skills registry.


### Backend contracts

Permission governance uses the structured server catalog. Validate it with `npm run check:permissions`. Never derive runtime grant authority from Markdown or a role name. Local bootstrap requires explicit approval of the exact profile digest.

Start backend work with docs/architecture/api-contracts.md, backend-specifications.md and api-inventory.md. Resolve feature and permission IDs through the owning requirements. Keep Route Handlers and Server Actions thin and share authorized application services. Validate untrusted input at the server boundary. Preserve transaction ownership, version checks, idempotency, audit and outbox rules. Run node scripts/validate-api-spec.cjs when changing contracts. Synchronize the owning documents and record unresolved decisions.

### Verification and documentation governance
Start tests with the implementation. Use the [testing strategy](docs/architecture/testing-strategy.md) and [command reference](docs/development/commands.md) for risk-based checks. Keep tests isolated from development data. Verify the target before migrations or database writes. Never reset shared databases or remove volumes to resolve failures.

Review documentation impact for schema, API, security, UI, developer workflow and architecture changes. Update owning sources and record executed evidence, residual risks and unverified gates. Add regression tests for fixes when practical. Apply the Definition of Done and documentation impact policy in [documentation governance](docs/project/documentation-governance.md). Commit only with authorization and preserve unrelated changes.
