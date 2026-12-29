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
| `components/ui/**` | Shared UI primitives | Domain-independent controls and Radix overlays; features, templates and shared compositions consume them. | Keep existing wrappers; no parallel primitives. |
| `components/shared/**` | Shared compositions when generic | Table, chart, feedback and pagination serve contacts/preview/auth. | `filter-toolbar` has a concrete `RecordFilters` shape; review reuse before widening. Auth art and login feedback may later move with all consumers. |
| `components/templates/**`, `components/layouts/app-shell.tsx` | Application composition | Layout slots and protected navigation; routes/features consume them. | Shell imports `features/contacts/labels`, reversing the desired direction. Extract shared navigation messages later; shell has uncommitted edits. |
| `lib/**`, `components/providers.tsx`, `i18n/**`, `hooks/**` | Shared infrastructure where cross-owner | HTTP, session, preferences, formatting and unsaved-change behavior serve routes/features. | Keep browser/server imports separated; classify hook by consumers before moving. |
| `styles/**`, `app/globals.css` | Global design system | Semantic variables and imported interface, auth, glass and refinement styles serve the app. | No visual changes without reference comparison and owner approval. |

Intentional exceptions are the synthetic preview, shared transport contracts and Next route group. The shell's Contacts label import is a real reversed dependency. `shared` must never depend on a feature, and cross-feature imports require an explicit public entry and a justified one-way dependency.

## Shared UI and token inventory

| Source | Public behavior and owner | Consumers |
| --- | --- | --- |
| `ui/primitives.tsx` | Button/IconButton variants, pending and disabled; Field, Input, Badge, Surface, StateMessage own general appearance, labels and focus. | Auth, contacts, workspace, templates, shared UI. |
| `ui/controls.tsx` | Textarea, Select, Checkbox, Switch, Progress, Alert own generic native semantics and states. | Component/foundation coverage; verify production consumers before extending. |
| `ui/overlays.tsx` | Sheet, Dropdown, MenuItem/Label, Hint, DialogFrame own focus, Escape and portal theme/direction. | Contacts, shell, preferences, preview. |
| `shared/data-table.tsx`, `pagination.tsx`, `filter-toolbar.tsx` | Generic table, page and filter surface; domain columns, query, access and mutations stay in features. | Contacts and/or preview. |
| `shared/chart.tsx`, `feedback.ts`, `login-feedback.tsx`, `auth-world-map.tsx`, `particle-background.tsx` | Chart lifecycle/accessible fallback, notifications and illustrative auth feedback/art. | Preview, auth composition, provider. |
| `templates/page.tsx`, `collections.tsx`, `layouts/app-shell.tsx` | Spatial templates and protected navigation; features supply data/actions. | Routes and features. |

The runtime token registry is `src/styles/tokens.css`: palette, semantic surface/text/border/action/status/chart variables, spacing, radii, control sizes, type scales and locale fonts, durations/easing, shadow/blur and overlay z-index. `:root[data-theme="dark"]` overrides semantic colors; `[lang="fa-IR"]` selects Vazirmatn. `app/globals.css` imports global styles and maps selected tokens to Tailwind. Responsive rules are distributed across imported CSS; no centralized breakpoint token exists in `tokens.css`. Existing token edits need separate visual review. This inventory does not approve their values.

## Stages and validation

1. **This slice:** Add narrow client public entries for auth, workspace and foundations; redirect only six route imports. Check route exports, types, lint, unit tests, docs and build. No file move, API, permission, schema or visual change.
2. **Next:** Resolve shell-to-Contacts label dependency with one shared navigation message owner and English/Persian tests. Add a Contacts public entry after worktree changes are resolved. Compare screenshots in light/dark and RTL/LTR; check keyboard and reduced motion.
3. **Then:** Split Contacts client orchestration only where consumers/tests justify it. Preserve URL keys, query scoping, form validation, permissions, API methods, idempotency and result handling. Run isolated live browser and backend checks.
4. **Separate review:** Consider server relocation, shared UI and token changes only with contract, authorization and visual evidence. Database, public API, security decisions and deployment are outside structural migration.

The interface specification mentions `next-intl` and Server Actions as preferred future mechanisms. The executable app currently uses project-owned messages/formatters and Route Handlers. Treat those recommendations as future decisions, not runtime descriptions.
