# Product decision register

These records capture approved product decisions and directions. Implementation choices remain pending where stated. Decision dates and approval history are unavailable.

## PD-001 — Product Type

**Status:** Approved

**Rationale** — Provide coherent sales and customer workflows.

**Implications** — Plan across sales, relationships and administration.

**Open details** — Detailed workflows remain pending.

Comprehensive Sales CRM.

The application focuses on sales management, customer relationships, commercial workflows, productivity, administration, and sales intelligence.

## PD-002 — Organization Model

**Status:** Approved

**Rationale** — Support team separation within one organization.

**Implications** — Do not assume tenant isolation.

**Open details** — Team membership rules remain pending.

Single Organization with Multiple Teams.

Do not assume multi-tenancy or multiple independent organizations.

## PD-003 — Authorization Model

**Status:** Approved

**Rationale** — Control access to records and actions.

**Implications** — Enforce permissions and scopes on the server.

**Open details** — Exact role permissions remain pending.

System roles, custom roles, granular permissions, and data scopes.

Authorization must be enforced server-side.

Frontend visibility is not a security boundary.

## PD-004 — User Registration

**Status:** Approved direction, implementation details pending

**Rationale** — Keep onboarding under administrative control.

**Implications** — Provide invitations and exclude public registration.

**Open details** — Invitation delivery remains undecided.

Administrator-managed user creation and invitation.

Public self-registration is not part of the approved initial product scope.

The invitation delivery mechanism remains undecided.

## PD-005 — Sales Pipeline

**Status:** Approved

**Rationale** — Accommodate different sales processes.

**Implications** — Support configurable stages and multiple pipelines.

**Open details** — Transition rules remain pending.

Multiple configurable sales pipelines with custom stages.

## PD-006 — Data Model

**Status:** Approved direction, implementation details pending

**Rationale** — Exercise realistic persistent CRM workflows.

**Implications** — Use application-owned APIs and relational storage.

**Open details** — Database engine and data rules remain pending.

Large, realistic, relational synthetic data stored in a real local relational database.

The application must use a real application API and persistent data rather than depending on external fake REST APIs.

## PD-007 — Dashboard Personalization

**Status:** Approved

**Rationale** — Adapt intelligence views to user needs.

**Implications** — Persist layouts and enforce scope on widgets.

**Open details** — Grid behavior remains pending.

Users can configure, add, remove, reorder, drag, resize, and persist dashboard widgets.

## PD-008 — Commercial Scope

**Status:** Approved

**Rationale** — Cover commercial work from pricing to orders.

**Implications** — Exclude full accounting and ERP.

**Open details** — Commercial calculations remain pending.

Products, services, pricing, price lists, quotes, and orders.

Full accounting and ERP functionality are excluded.

## PD-009 — Notifications

**Status:** Approved direction, implementation details pending

**Rationale** — Keep users informed within the application.

**Implications** — Support real-time notifications.

**Open details** — Transport remains undecided.

In-app and real-time notifications.

The transport mechanism remains undecided.

Do not select WebSockets, SSE, polling, or another technology during this phase.

## PD-010 — Synthetic Data Languages

**Status:** Approved

**Rationale** — Exercise realistic bilingual scenarios.

**Implications** — Include mixed bidirectional synthetic content.

**Open details** — Detailed data generation remains pending.

Mixed Persian and English synthetic data.

The data must support realistic bidirectional text scenarios.

## PD-011 — Internationalization

**Status:** Approved

**Rationale** — Support English and Persian users.

**Implications** — Plan localized formatting and both layout directions.

**Open details** — Locale routing and storage rules remain pending.

Complete English and Persian interface support.

Include LTR, RTL, locale-specific typography, localized numerals, Gregorian and Jalali calendars, and localized formatting.

## PD-012 — Theme System

**Status:** Approved

**Rationale** — Support different viewing preferences.

**Implications** — Offer light, dark and system themes.

**Open details** — Exact tokens remain pending.

Light, dark, and system themes.

## PD-013 — Visual Direction

**Status:** Approved direction, implementation details pending

**Rationale** — Establish a distinctive premium visual identity.

**Implications** — Review effects for accessibility and performance.

**Open details** — Exact visual parameters remain pending.

Premium glassmorphism, selective frosted and liquid glass effects, subtle grain, vibrant semantic colors, and advanced motion.

## PD-014 — Design Workflow

**Status:** Approved

**Rationale** — Review the interface before feature implementation.

**Implications** — Design shared components and responsive patterns first.

**Open details** — Detailed designs remain pending.

Figma-first UI/UX design.

Design System, component specifications, interaction patterns, page templates, and responsive layouts must be established before feature implementation.

## PD-015 — Development Workflow

**Status:** Approved

**Rationale** — Keep implementation traceable to reviewed specifications.

**Implications** — Deliver integrated vertical slices.

**Open details** — Workflow details remain pending.

AI-assisted, specification-driven, design-first, contract-first, and vertical-slice development.

## PD-016 — Application Architecture Direction

**Status:** Approved direction, implementation details pending

**Rationale** — Provide independent full-stack persistence and APIs.

**Implications** — Use Prisma as the approved ORM direction.

**Open details** — Database engine and authentication library remain pending.

Next.js full-stack application with a real backend, real database, and application-owned API.

Prisma is the approved ORM direction.

The database engine, authentication library, detailed architecture, and supporting dependencies will be evaluated in future technical phases.

## PD-017 — Repository Convention

**Status:** Approved

**Rationale** — Keep repository conventions consistent.

**Implications** — Use main, src and the source import alias.

**Open details** — No further convention is decided here.

Repository name: crm-project.

Primary local branch: main.

Source code convention: src/.

Import alias: @/* → ./src/*.

## PD-018 — Product Independence

**Status:** Approved

**Rationale** — Keep core workflows available locally.

**Implications** — Avoid mandatory paid services and hosted fake data.

**Open details** — Optional integrations remain pending.

The CRM must operate locally without requiring paid external API subscriptions or externally hosted fake data services for its core functionality.

Future optional integrations and deployment requirements remain separate decisions.

## PD-019 — Documentation Strategy

**Status:** Approved

**Rationale** — Keep information authoritative and maintainable.

**Implications** — Create documentation incrementally with stable references.

**Open details** — Future documentation details remain pending.

Incremental documentation creation throughout the engineering lifecycle.

Maintain a single authoritative source for each category of information.

Avoid duplicate and conflicting documentation.

Record the status, rationale, implications, and unresolved details of each decision.

Do not invent decision dates or approval history.

## Technology decision boundaries

Existing repository technologies are Next.js, React, TypeScript, Tailwind CSS, npm, Git and ESLint. Approved directions include Next.js App Router, Prisma, a real local relational database, an application-owned REST API, synthetic relational data, reusable components, Figma-first design and specification-driven development.

Candidates for evaluation include SQLite, PostgreSQL, Axios, native fetch, TanStack Query, TanStack Table, React Hook Form, Zod, Auth.js, next-intl, next-themes, shadcn/ui, Radix UI, custom reusable UI components, Motion, GSAP, dnd-kit, dashboard grid libraries, Apache ECharts, Recharts, D3.js, MapLibre, Three.js, Faker, Lucide, Storybook, Vitest, Playwright, Zustand, MSW, Jalali calendar libraries, local fonts and notification transports. Evaluate alternatives in their designated phases. Feature-based architecture with shared UI is a direction for evaluation alongside strict Atomic Design and hybrid approaches. No candidate is finalized by this register.
