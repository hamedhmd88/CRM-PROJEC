# Hybrid UI architecture

## Layers

| Layer | Responsibility | Owner and dependencies |
|---|---|---|
| 1 Design Foundations | Primitive and semantic tokens, themes, typography, motion and materials | Design System owns canonical names and mappings |
| 2 Interaction Primitives | Focus, dismissal and keyboard interaction | Frontend Foundations uses native HTML or reviewed Radix primitives |
| 3 Shared UI Components | Buttons, inputs, badges and surfaces | Frontend Foundations consumes layers 1–2 |
| 4 Shared Composed Components | Fields, tables, feedback and chart containers | Shared UI team consumes layers 1–3 and reviewed headless adapters |
| 5 Layouts and Templates | Application shell, responsive regions and route templates | Application Shell consumes shared components and typed slots |
| 6 Feature Components | CRM views, feature columns and actions | Feature owner consumes lower layers and its own services |
| 7 Page Composition | Route-level composition and data boundaries | Route owner composes layouts and features |

Dependencies point toward lower layers. Features do not import other features' private components. Shared components never import domain services, permissions, API clients or route modules. A route may pass a serializable view model or a supported composition slot across a boundary. Domain authorization, transitions and persistence remain in the modular monolith.

## Conceptual ownership

The following paths illustrate ownership. No folders are created by this specification.

| Candidate location | Owner and public surface |
|---|---|
| styles | Design System owns tokens, themes and global styles |
| components/ui | Foundations owns native and primitive wrappers |
| components/ui/<component> | Shared UI owns reusable primitives, compositions, adapters and their styles |
| components/layouts and components/templates | Shell owns layout and template slots |
| features/[name]/components | Feature owns CRM views and column definitions |
| features/[name]/hooks, api, schemas, types | Feature owns orchestration, contracts and validation |
| lib | Platform owns genuinely shared infrastructure without domain rules |
| app | Routes own page composition and server entry points |

Export stable named interfaces from each owner. Keep internal helpers private and avoid broad barrels that pull client modules into server graphs. Co-locate tests and examples with the owner when implementation begins. Keep message keys in the locale catalog with feature ownership for domain messages. Record third-party provenance, revision, license and modifications with any later approved import. The owner manages deprecation and migration.

## Rendering

Prefer server rendering for presentational components and authorized reads. Introduce small client islands for browser events, state, portals, drag interactions and animation. Props crossing the server boundary must be serializable under the installed React and Next rules. Define callbacks inside the client boundary. Do not pass server secrets, permission engines or unrestricted records to the browser.

Feature services own reads and mutations. Native fetch and server services remain the baseline. TanStack Query is conditional for interactive caching and invalidation. Scope providers to the smallest useful subtree. Protect server modules with server-only boundaries where supported. Suspense and route loading own pending boundaries. Cache Components require separate validation of request data, caching and dynamic APIs before use.

Theme preference must resolve consistently during hydration. System mode follows the platform preference. Avoid reading browser state during the first server-compatible render. Portal direction and theme must match the document. Use CSS for simple motion and conditional Motion islands for justified layout transitions. Server authorization remains mandatory for every action.

## Source selection

Use native semantics first, Radix for complex interaction primitives and selective shadcn/ui source only after review. Supply is a permanent visual reference and a conditional licensed candidate. No source was acquired. Review ownership, license, dependency graph and interaction tests before any import. [External research](external-research.md) and [Supply audit](supply-audit.md) retain the evidence.
