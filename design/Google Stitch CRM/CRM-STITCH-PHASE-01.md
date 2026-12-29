# CRM Project — Google Stitch design brief, phase 01

Design the first coherent set of production-minded UI/UX screens and a reusable design system for CRM Project, a professional multi-tenant CRM web application. You own visual exploration and interaction design within the constraints below. Engineering will implement approved designs in an existing Next.js application. Create a distinctive enterprise experience with clear hierarchy, useful density and consistent details. Avoid generic template compositions, excessive gradients and AI visual clichés. Preserve CRM Project branding and its original abstract connected-nodes mark.

Work in order. Define the design system and reusable components first. Then design sign-in and password recovery. Then design the authenticated shell, a dashboard concept and the Contacts collection. Stop after these screen families for review.

## Product and boundaries

CRM Project serves sales and customer operations teams. It covers contacts, companies, leads, deals, pipelines, quotes, orders, products, tasks, activities, analytics, teams and administration. Users belong to an organization. Access depends on current server-side permissions and record scope. Financial fields can require independent access. Use invented synthetic business data only.

There is **no public sign-up or self-service registration**. Eligible existing users sign in with email and password. Account creation is invitation-based through authorized administration, outside this phase. Do not add social login, SSO, MFA, public registration, pricing or marketing pages. Password recovery must not disclose account existence. Successful sign-in opens the protected workspace. Session expiry returns to sign-in with a safe explanation. Only claim success after confirmation.

The app is a TypeScript Next.js App Router modular monolith with React, server-side authorization and PostgreSQL. Routes compose features; server services own permissions, tenant scope, transactions and audit. The browser uses typed API requests, React Hook Form and Zod, TanStack Query for interactive data and shared reusable UI components. UI visibility is never an authorization boundary. Current runtime uses typed English/Persian dictionaries, Intl formatting and cookie-backed theme/locale preferences.

Implemented surfaces include /sign-in, /forgot-password, /reset-password, / (workspace overview), /contacts and /profile. A fuller analytical dashboard is a design concept based on the approved dashboard specification, pending data services and product review. Contacts has a real scoped API. Other module names describe future navigation families only. Show them in a separate planned navigation map if useful. Do not put nonfunctional links in the live representative shell.

## 1. Design system first

Create a foundation board before any pages. Use midnight navy, blue and violet accents, selective layered glass, crisp typography and restrained illumination. Light mode should use cool pale surfaces, clear borders and darker blue actions. Use glass selectively on navigation, selected highlights, authentication and overlays. Keep forms, tables, financial data, permissions and charts on stable opaque reading surfaces. Avoid blur behind dense text, excessive bloom and constant animation. Use solid fallbacks when transparency or backdrop filtering is unavailable.

The existing runtime values below are starting constraints. Preserve semantic roles and propose changes explicitly for owner review. Provide a complete named token table with exact HEX or RGBA values for both themes, primitive-to-semantic mapping and contrast notes.

| Role | Light | Dark |
| --- | --- | --- |
| Background | #E9EEF8 | #080F20 |
| Surface | #F9FBFF | #14213A |
| Elevated surface | #F2F6FF | #1A2C4B |
| Muted surface | #E1E9F8 | #203455 |
| Text | #17243B | #EDF3FF |
| Secondary text | #465777 | #B3C2DE |
| Border | #AEBFDB | #405A82 |
| Divider | #CFDAEB | #304568 |
| Primary action | #245AC2 | #91BAFF |
| On primary | #FFFFFF | #101A31 |
| Accent | #6537B5 | #C2A0FF |
| Focus | #245AC2 | #91BAFF |
| Success | #126840 | #79DEB1 |
| Warning | #805000 | #FFD18A |
| Error | #A51F36 | #FF9AAB |
| Information | #245AC2 | #91BAFF |

Define hover, pressed, selected, disabled, input, overlay, skeleton and status backgrounds and foregrounds, chart series and grid colors, and primary button gradients. Existing dark chart series are #91BAFF, #BD99FF, #70D7E8, #79DEB1, #F19AC4, #FFD18A, #9299FF and #9CC8D0. Use labels, patterns or symbols as well as color for meaning. Document contrast against actual composited backgrounds.

Use Geist for English and Vazirmatn for Persian, locally bundled in the application. Provide font family, size, weight, line height and tracking per role. Start with body 16/24px 400, label and table cell 14/22px 400–600, caption 12/18px 400, card title 18/26px 600, section 24/32px 650, page title 32/40px 700, display 40/48px 700 and KPI 36/44px 650. Persian uses zero letter spacing and comfortable line heights with no clipped glyphs. Show mixed-script identifiers and tabular numeric examples. Provide fallback fonts and note that implementation uses rem.

Define spacing on a 4px base with 4, 8, 12, 16, 20, 24, 32, 48 and 64px steps. Existing runtime radii are 8, 12, 18 and 24px plus full round. Specify exact borders, focus ring, shadows, surface opacity and blur, control dimensions, icon sizes, motion durations and easing. Start with 44px standard controls, 38px icon controls, 20px icons, 140ms quick and 220ms normal transitions. Use 1px borders and a visible 2px focus ring with offset. Define solid, frosted and premium glass recipes with opaque fallbacks. Keep text fully opaque.

Use Lucide consistently. The existing React package is lucide-react. Specify icon names such as Mail, LockKeyhole, Eye, EyeOff, Globe, Sun, Moon, Monitor, LayoutDashboard, ContactRound, Search, Bell, Menu, ChevronDown and LogOut. Use 16px inline, 20px control, 24px navigation and 32px empty-state icons where appropriate. Icon-only controls need accessible labels and tooltips. Mirror directional arrows and chevrons where their meaning changes. Preserve geographic orientation and universal symbols.

Create reusable component variants for buttons, icon buttons, labeled inputs, password visibility, selects, search, checkboxes, switches, badges, cards, sidebar items, header controls, tabs, table headers and rows, pagination, filters, menus, tooltips, dialogs, drawers, alerts, skeletons and toasts. Show default, hover, pressed, focus-visible, selected, disabled, loading, read-only and invalid states where applicable. Specify variants, sizes, padding, alignment and keyboard behavior. Prefer reusable instances and responsive auto-layout.

## 2. Language, theme and responsive behavior

Design English LTR and Persian RTL, each in light and dark. Use real Persian labels, proper shaping, logical alignment and native reading order. Set conceptual document language to en or fa-IR and direction to ltr or rtl. Mirror sidebar, drawers, directional navigation, field adornments and alignment where appropriate. Isolate email, URLs, IDs and SKUs LTR within Persian content. Do not mirror maps, logos or universal icons. Use localized numbers and dates with Intl, preserve currency codes and precision, show timezone where relevant, and distinguish calendar display from reporting periods. Long translations must wrap or expose full text.

Provide desktop, tablet and mobile layouts for each screen family. Design representative widths 1440, 768 and 390px, check 320px reflow and 200% zoom. Other review widths include 600, 820, 1024, 1280 and 1920px. Below 600px use single-column content and a navigation drawer after login. At tablet widths use collapsible navigation and bounded panels. At 1024px and above use a persistent sidebar where space permits. Constrain wide content. Keep controls reachable with touch, keyboard and screen readers. Aim for 44px touch targets and WCAG 2.2 AA contrast and target-size criteria. Avoid hidden actions and horizontal page overflow.

Provide light, dark and system theme options in the workspace; language options are English and فارسی. Show compact preference controls on public auth screens and discoverable controls in the workspace header. Explain focus, selected states and persistence across navigation. Respect reduced motion, reduced transparency where supported, and solid fallbacks. No essential information depends on motion.

## 3. Sign-in and recovery

### Sign-in

Create a focused centered authentication composition. On desktop place a bounded glass sign-in card alongside a large unboxed world map. Explore form on the left in English and on the right in Persian, with the map on the opposite side. Choose final spacing and proportion based on legibility. Align map and card vertically. Preserve geographic orientation in both languages. On small mobile screens show the form alone with compact theme and language controls. On tablets hide the map when it compromises the form. Keep the page scrollable on short screens and with the mobile keyboard open.

Place the CRM mark beside a concise welcome heading. Use visible Email address / نشانی ایمیل and Password / گذرواژه labels, leading Mail and LockKeyhole icons, and an accessible Eye/EyeOff control after password entry. Use a clear primary Sign in / ورود action and visible Forgot your password? / گذرواژه را فراموش کرده‌اید؟ link. Show the existing arrow-style submit affordance in the primary action, with text and a mirrored directional arrow where appropriate. Keep controls solid enough to read. Show field errors, pending submission, generic invalid-credential feedback, rate limiting, network failure and confirmed success. Never reveal account existence.

The map is decorative and does not represent live users, traffic or customers. Use a geographically accurate, locally renderable world silhouette with subdued land and boundaries, restrained blue/violet routes and small points. Animate one point along a curved route; draw the active line as it travels, then show the destination country name and optional small flag only on arrival. The next route begins at the previous destination. Use a calm loop, approximately three seconds travel and a short pause. Keep labels legible without obscuring the form. Example destinations include Germany / آلمان, United States / آمریکا and Iran / ایران. Under reduced motion show a static map and stable routes. Annotate this animation as decorative and hidden from assistive technology. Do not mirror the map or require a paid map service.

### Password recovery

Reuse the auth layout, icon style and responsive rules. Design email entry, sending, generic confirmation and back to sign-in. Confirmation text means “If the account is eligible, a reset link will be sent.” Show the equivalent Persian message. Include a reset-password continuation with new-password visibility, minimum 15 characters, invalid/expired link, pending state and completion leading back to sign-in. Recovery credentials are single-use and expire after 30 minutes. Successful reset revokes sessions and requires fresh sign-in. Do not display credentials or expose whether an address exists. Show safe recovery from network errors.

## 4. Authenticated shell and dashboard concept

Use a persistent logical-start sidebar and top header, following the existing shell structure. Sidebar contains brand, navigation, active item indicator, collapse control and workspace context. Header contains navigation toggle, workspace title, theme and language controls, and user menu with Profile and Sign out. On mobile use a labeled navigation drawer with focus return. On desktop collapse to an icon rail with accessible tooltips. Future search, command palette, quick create and notifications are planned capabilities. Do not present them as working until connected. Preserve simple hierarchy and predictable active states.

Design a dashboard concept for / using the existing workspace overview as the entry point. Include a page heading, explicit date range and currency where relevant, 2–4 KPI cards with clear definitions, a labeled trend chart, pipeline stage summary and a compact recent activity region if permitted. Make the grid reflow naturally. Provide an accessible table alternative for charts, tooltips with units and periods, and non-color series distinctions. Use example metrics such as open pipeline value and won deal value with clearly synthetic values. Label current snapshot versus historical period. Never add Deal, Quote and Order amounts into one revenue number. Unknown is distinct from zero. Do not mix currencies. Comparisons require a valid baseline. Show data freshness and missing coverage where relevant.

Widget data must be permission-filtered by the server before aggregation. Each widget can independently load, fail, be empty or unavailable. Refresh preserves still-authorized data and marks it stale. Revoked data disappears. Widget layout editing is a future concept requiring permission and a saved revision, with keyboard move/resize controls, save, cancel and conflict recovery. A geographic analytics widget is optional and separate from the decorative auth map. If shown, it represents sales attribution between known team and customer countries, with period, currency, direction legend and ranked table alternative. Do not imply shipment or payment. Do not invent missing coordinates or sales targets.

## 5. Contacts collection and interaction states

Design /contacts as a permission-scoped collection. Show heading and description, a conditional Create contact action, search, state filter (Active, Archived, All), optional owner, assignee, team and country filters, name sorting, column visibility and bounded cursor pagination. Use realistic fictional names, emails, phone numbers and states in both languages. Default columns are name, email, phone and state. On small screens use readable summary rows or cards with detail access. Keep table controls keyboard accessible and avoid full-page horizontal scrolling.

Show a contact detail dialog or drawer with independently authorized company link and notes. Design create/edit forms with display name, email, phone, country and city, inline errors and unsaved-change protection. Show archive and restore confirmation with contextual consequences. Selection applies to the visible page only. Bulk archive/restore requires explicit confirmation, per-item results and partial-failure recovery. Show assignment and company association only with appropriate grants. Duplicate candidates require review and a reason for a permitted override. Do not offer permanent delete, file uploads, tags, export or merge in this phase. Note editing respects authorship and history. Avoid inventing directory pickers when only identifier entry is available. Related record access is independently checked.

Map UI states to actual server behavior. Contacts uses /api/v1/contacts and resource-specific actions, scoped search and cursor pagination. Mutations can require expectedVersion and an Idempotency-Key. Show a version conflict with a refresh/review path, preserve input after validation failure and prevent duplicate submissions. For a lost acknowledgement show a persistent uncertain outcome with reconciliation, retaining the same operation identity for safe retry. Never claim success on an unconfirmed response. The visual design must not imply a client can grant permissions or bypass scope.

## 6. Shared feedback and interaction

Create toast variants for success, information, warning and error in both themes and languages. Pair icons with text. Position at the logical end with safe-area spacing and avoid covering critical controls. Announce appropriate messages once to assistive technology, provide dismissal, and pause timeouts during interaction. Use persistent alerts for blocking, uncertain or action-required outcomes. Field errors belong beside fields. Distinguish initial skeleton, background refresh, empty collection, no matches, denied, offline, partial success and stale data. Provide safe retry only when appropriate. Keep notifications and audit history conceptually separate from transient toasts.

Dialogs trap focus while open, close on Escape where safe and restore focus to the trigger. Destructive actions require explicit confirmation. Maintain visible focus, meaningful tab order, accessible names, no color-only meaning and keyboard alternatives for drag operations. Loading states expose status and block duplicate submission. Include reduced-motion alternatives for transitions, charts and map animation. Define hover, touch and keyboard behavior for filters, menus and chart details.

## 7. Deliverables and review order

1. Foundation board with named light/dark tokens, typography, spacing, geometry, material, icons, motion and component variants. Supply copyable token values with semantic names and component measurements suitable for CSS custom properties.
2. Sign-in, forgot-password and reset-password flows, including key validation, confirmation and error states. Show the map's motion sequence and static alternative.
3. Authenticated shell and dashboard concept, with clear distinction between available implementation and proposed data integrations.
4. Contacts collection, detail, create/edit and archive/restore interactions, including filters, selection and failure states.
5. For each main screen, provide English light, English dark, Persian light and Persian dark at desktop, tablet and mobile. Use a clearly named frame matrix. If generation limits apply, create the base components and desktop frames first, then list the remaining variants for the next generation pass. Do not silently omit variants.
6. Supply an implementation handoff with frame names, component variants, exact measurements, responsive rules, theme and locale mappings, interaction/state transitions, accessibility notes, animation timing and unresolved decisions. Clearly mark proposed changes to existing tokens. Include a review checklist for contrast, keyboard focus, 200% zoom, 320px reflow, RTL, reduced motion and screenshots.

If Stitch cannot export a requested artifact, provide the values and annotations in text alongside the frames. Design ownership stays with the Product Owner for approval. Product and security rules govern behavior. Existing references establish selective glass, a persistent shell and original CRM branding. Do not copy third-party brand assets. Stop for review after this phase before designing more modules.
