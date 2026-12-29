---
name: crm-architecture-maintenance
description: Review and refactor CRM Next.js code structure, module imports, reusable UI ownership and architecture documentation.
---

Start at docs/INDEX.md, docs/architecture/code-structure.md, docs/architecture/feature-implementation-guide.md and docs/architecture/system-and-modules.md. Read the installed Next.js guide before editing application code. Inspect all consumers before moving files. Keep server policy server-only and shared transport contracts free of browser or database imports. Place reusable UI under components/ui/<component>, with one optional styles.css in its folder; put feature-specific UI and CSS with its feature. Keep globally reused tokens in styles/tokens.css, element defaults in styles/base.css and layout CSS with its owner. Do not create per-component interface/refinement/glass phase files.

Update imports and tests, then run check:styles, typecheck, lint, targeted tests and build. Check media-rule cascade at mobile widths. For visual effects, compare English/Persian, light/dark, keyboard, reduced motion and responsive renders. Update owning documents. Preserve approved business rules, permissions, API and visual values.
