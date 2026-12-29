# Executable code structure and migration

This inventory describes the observed Next 16.5.3 application. The installed App Router guides in `node_modules/next/dist/docs/app/` govern route, handler and Server/Client conventions. It does not approve new product behavior or visual values.

## Runtime map

| Surface | Observed implementation | Boundary |
| --- | --- | --- |
| Routes | `app/layout.tsx` is root. `(workspace)/layout.tsx` wraps `/`, `/profile`, `/contacts`. Public auth pages compose one form; `/dev/foundations` is development-only. | `page.tsx` and `layout.tsx` stay Next entries. These are Server Components that render client feature entries. The route group does not alter URLs. |
| HTTP | `app/api/auth/[...all]`, `api/v1/session`, contacts list/detail/actions and user actions use Route Handlers. No Server Actions or Pages Router files were found. | Handlers delegate to `server/contact-routes.ts`, `user-routes.ts`, Better Auth and authorized services. Preserve methods, statuses and DTOs. |
| Backend | `server/auth`, `services/contacts.ts`, `contact-bulk.ts`, `user-access.ts`, `recovery-authority.ts`, authorization, HTTP and database adapters; Prisma schema/migrations. | `server-only` guards modules. `shared/contracts` has Zod transport schemas. Authorization, transaction, audit and idempotency stay in services. |
| State | Contacts uses TanStack Query, URL params, React Hook Form, Zod, component state and optional local column storage. Auth uses React Hook Form. | `lib/api-client.ts` is same-origin fetch infrastructure. Contact query keys include user and access revision; server handlers enforce access. |
| Locale and theme | `i18n/messages.ts`, `format.ts`, `components/providers.tsx`, preference controls and CSS variables provide English/Persian and light/dark. | Machine IDs, URLs and payloads stay canonical; text and direction are presentation concerns. |
| Tests | `tests/unit`, `integration`, `browser` exercise components, contracts, backend and preview/live flows. | Browser and keyboard review remains distinct from static tests. |

No `loading.tsx` or `error.tsx` route files exist; contacts has a local Suspense fallback. Add route boundaries only for an observed pending/error need while preserving denial behavior.

## Ownership and migration decisions

| Current location | Target owner | Reason and consumers | Risk / status |
| --- | --- | --- | --- |
| `app/**/page.tsx`, `layout.tsx`, `route.ts` | Next composition | Framework entry files contain route/session composition or thin HTTP delegation; Next consumes them. | Keep paths and exports. No move planned. |
| `features/auth/auth-form.tsx` | Auth frontend via `features/auth/index.ts` | Three public pages share one client form. | Public entry connected in stage 1. |
| `features/workspace/overview.tsx` | Workspace frontend via `features/workspace/index.ts` | `/` and `/profile` share one presentation. | Public entry connected in stage 1. |
| `features/foundations/preview.tsx` | Development preview via `features/foundations/index.ts` | Synthetic fixture is separate from business domains; `/dev/foundations` consumes it. | Public entry connected; keep development guard. |
| `features/contacts/contacts-page.tsx`, `labels.ts` | Contacts frontend | Domain filters, permissions, URL state, mutations, columns and labels; contacts route consumes page, shell consumes labels. | Live screen and uncommitted changes. Defer split. |
| `server/services/contacts.ts`, `contact-bulk.ts`, `server/contact-routes.ts` | Contacts backend and transport | Database writes, authorization, idempotency, audit; contact handlers and integration tests consume them. | High risk; retain server-only and contracts. |
| `server/services/user-access.ts`, `recovery-authority.ts`, `server/auth/**` | Access and identity backend | Credential, grant and recovery policy; user handlers, auth provider and tests consume them. | Security-sensitive; no relocation. |
| `shared/contracts/base.ts`, `contacts.ts` | Shared transport contracts | Zod DTOs consumed by server, tests and API client. | Preserve parse behavior and names; no server policy here. |
| `components/ui/<component>/**` | Reusable UI controls and compositions | Buttons, inputs, overlays, table, chart, feedback and pagination each have one folder; owned CSS lives beside code. Features and templates consume these owners. | Keep client boundaries local and avoid broad barrels. |
| `features/auth/components/**`, `features/auth/auth.css`, `features/foundations/filter-toolbar/**` | Feature-specific presentation | Auth layout, illustration, feedback and styles stay with auth; the stage-specific preview filter stays with foundations. | Do not promote feature-specific fixtures to generic UI. |
| `components/templates/**`, `components/layouts/app-shell.tsx` | Application composition | Layout slots and protected navigation; routes/features consume them. | Shell navigation uses the shared i18n catalog and does not import feature labels. |
| `lib/**`, `components/providers.tsx`, `i18n/**`, `hooks/**` | Shared infrastructure where cross-owner | HTTP, session, preferences, formatting and unsaved-change behavior serve routes/features. | Keep browser/server imports separated; classify hook by consumers before moving. |
| `styles/**`, `components/**/styles.css`, `features/**/*.css`, `app/globals.css` | Design system and owned styles | Global tokens/base, shell/templates, reusable UI and feature CSS have distinct owners; globals imports them once. | No visual changes without reference comparison and owner approval. |

Intentional exceptions are the synthetic preview, shared transport contracts and Next route group. `shared` must never depend on a feature, and cross-feature imports require an explicit public entry and a justified one-way dependency. The `src/shared` directory contains transport contracts only; it is unrelated to reusable UI.

## Shared UI and token inventory

| Source | Public behavior and owner | Consumers |
| --- | --- | --- |
| `ui/button`, `icon-button`, `field`, `input`, `badge`, `surface`, `state-message`, `textarea`, `select`, `checkbox`, `switch`, `progress`, `alert` | Native controls, labels, states and surfaces. | Auth, contacts, workspace, templates and preview. |
| `ui/sheet`, `dropdown`, `hint`, `dialog-frame` | Radix focus, Escape, portal and menu interaction. | Contacts, shell, preferences and preview. |
| `ui/data-table`, `pagination`, `chart`, `feedback` | Reusable table, page, chart lifecycle and notification adapters. Domain columns, query, access and mutations stay in features. | Contacts and/or preview. |
| `features/auth/components`, `features/auth/auth.css`, `features/foundations/filter-toolbar` | Auth layout, illustration, feedback and styles; preview-specific stage filters. | Auth composition, provider and preview. |
| `templates/page.tsx`, `collections.tsx`, `layouts/app-shell.tsx` | Spatial templates and protected navigation; features supply data/actions. | Routes and features. |

The runtime token registry is `src/styles/tokens.css`: palette, semantic surface/text/border/action/status/chart variables, spacing, radii, control sizes, type scales and locale fonts, durations/easing, shadow/blur and overlay z-index. `:root[data-theme="dark"]` overrides semantic colors; `[lang="fa-IR"]` selects Vazirmatn. `app/globals.css` imports tokens and `styles/base.css`, then shell/templates, one optional `styles.css` per UI component and feature CSS. Selectors stay with their owning component, layout or feature; only element defaults and global accessibility rules belong in base. The old interface/refinement/glass phase files were consolidated. Private state variables can stay scoped locally; globally reused values belong in tokens. No centralized breakpoint token exists in `tokens.css`. Run `npm run check:styles`. This structural move does not approve new visual values. Follow the [feature implementation guide](feature-implementation-guide.md) for new work.

## Stages and validation

1. **Completed structural slice:** Narrow client public entries exist for auth, workspace and foundations. Shared UI has component folders, auth-only presentation has feature ownership, and shell navigation uses shared messages. No API, permission, schema or visual token was changed.
2. **Next:** Add a Contacts public entry when client orchestration is split. Compare screenshots in light/dark and RTL/LTR; check keyboard and reduced motion before accepting visual parity.
3. **Then:** Split Contacts client orchestration only where consumers/tests justify it. Preserve URL keys, query scoping, form validation, permissions, API methods, idempotency and result handling. Run isolated live browser and backend checks.
4. **Separate review:** Consider server relocation and token changes only with contract, authorization and visual evidence. Database, public API, security decisions and deployment are outside structural migration.

The interface specification mentions `next-intl` and Server Actions as preferred future mechanisms. The executable app currently uses project-owned messages/formatters and Route Handlers. Treat those recommendations as future decisions, not runtime descriptions.

## Architecture review after the structural pass

The current modular monolith is suitable for the implemented scope. Routes delegate to server services, shared Zod contracts define transport shapes, and the Contacts service checks record scope and versioned commands. The permission catalog, API inventory and test harness have independent checks. Keep this boundary rather than creating new microservices or a generic repository layer before more domains exist.

| Observation | Action and gate |
| --- | --- |
| Contacts UI and Contacts service are the largest current source modules, roughly 24 KB and 20 KB respectively. | Split by distinct orchestration and policy responsibilities when extending Contacts. Preserve transaction ownership, authorization, idempotency, audit and browser behavior; use isolated backend and live browser tests for that slice. |
| Server services are grouped by technical folder because only Access and Contacts have implemented behavior. | Move to domain-owned server folders when a second domain creates a real cross-owner dependency or the existing service becomes hard to review. Keep thin HTTP handlers and shared authorized operations. |
| CSS is now owned by tokens/base, shell/templates, each reusable UI component and each feature; `globals.css` fixes their import order. | Keep media rules after their base rules at equal specificity, run `npm run check:styles`, compare browser output in both themes and directions, and obtain visual approval for changed appearance. |
| The public API inventory describes many proposed operations beyond the implemented routes. | Treat it as a specification register, not runtime coverage. Implement each future operation from its owning requirements and validate its exact permission and tenant scope. |

This pass did not alter schema, API behavior or server policy. Its executed checks cover the structural frontend and specification consistency. Database integration, full authenticated browser flows, deployment security and visual acceptance retain their separate gates in the testing strategy and current state.
