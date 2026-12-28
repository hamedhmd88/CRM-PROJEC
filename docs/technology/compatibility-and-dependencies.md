# Compatibility and dependencies

Research date 2026-12-27. Evidence describes published documentation and locally inspected metadata. Runtime compatibility, benchmarks and security tests were not performed. Package registry access from the local shell failed with DNS resolution. The web tool retrieved the Next registry entry and official project documentation. Other exact package peer ranges require fresh registry review before adoption.

## Observed baseline

| Component | Declared | Installed | Evidence and action |
|---|---|---|---|
| Next.js | 16.5.3 | 16.5.3 | E005 and E140. Active LTS major. Retain |
| React and React DOM | 19.3.1 | 19.3.1 | Local Next peer range accepts React 19. DOM peers with React 19.3.1 |
| TypeScript | ^5 | 5.9.3 | Installed eslint-config-next requires >=4.8.4 <6.1.0. Retain |
| Tailwind and turbopack adapter | 4.3.3 | 4.3.3 | Existing CSS pipeline. Retain pending clean build |
| ESLint | 9.39.5 | 9.39.5 | E012 lists v9 EOL from 2026-08-06. Next config accepts >=9 locally. Evaluate v10 with compatible plugins |
| Node and npm | No engines declared | 24.13.0 and 11.6.2 | E095 supports Node 24 LTS. Next installed engine >=20.9.0. Pin tested tooling later |
| Lockfile | npm lock v3 | 455 package records | Root manifest matches declarations. npm ls reports three extraneous packages |

The extraneous packages are @emnapi/runtime 1.11.3, @img/sharp-wasm32 0.35.6 and tslib 2.9.1. Their presence does not establish a clean install. No install or build was run. Existing Next configuration enables Cache Components and Partial Prefetching. Bundled documentation confirms their dependency and Node runtime restriction. The starter layout imports next/font/google. Local font migration remains deferred.

## Candidate compatibility

| Candidate | Published evidence | Status and next check |
|---|---|---|
| PostgreSQL and Prisma | E006, E013, E018, E019, E112, E142 | Approved direction, exact versions unverified. Prisma 7 system requirements document Node 24 and TypeScript 5.4+. Release listing shows Prisma 8.0.1. Prisma 8 is outside Better Auth 1.7.32's Prisma peer range in E154. Use Prisma 7 as the compatibility baseline for the approved direction |
| Drizzle and PostgreSQL | E009, E020, E113, E143 | Conditional. Stable 0.45.4 appears in release listing alongside 1.0 RC. Check driver, decimal mapping and migration tooling |
| Better Auth | E021–E023, E114–E117, E139 | Conditional. Changelog lists 1.7.32. Check adapter peers, session policy and advisory fixes |
| Auth.js | E011, E024 | Conditional alternative. Credentials flow requires application lifecycle integration |
| Zod | E027, E145 | Release listing 4.6.7. Validate resolver and TypeScript peers |
| next-intl | E032, E144 | Release listing 4.17.5. Check Next and React peers |
| TanStack Query, Table and Virtual | E029, E044, E141 | Conditional. Verify exact stable major, React peers, SSR and hydration |
| React Hook Form | E031 | Conditional. Verify resolver peers and dynamic arrays |
| Radix, Sonner and Lucide | E035, E042, E041 | Conditional. Test focus, RTL and accessible announcements |
| Motion and dnd-kit | E046, E049 | Conditional. Verify package generations, React peers and keyboard support |
| ECharts, MapLibre and React Grid Layout | E050, E053, E056 | Conditional. Browser-only boundaries, WebGL and layout behavior need spikes |
| date-fns-jalali and RRule | E060, E063 | Conditional. Validate calendar conversion and approved recurrence semantics |
| Chromium PDF through Playwright | E079, E085 | Conditional. Browser binary and font embedding need fixtures |
| Vitest, Testing Library and MSW | E083–E086, E106 | Conditional. Next async Server Components require integration or E2E coverage |
| Pino, OpenTelemetry and Mailpit | E092, E093, E072 | Conditional. Verify redaction, process lifecycle and local mail isolation |

Published documentation establishes capability paths. The Better Auth 1.7.32 tagged manifest E154 declares optional Prisma peers ^5, ^6 or ^7, Next ^14, ^15 or ^16 and React ^18 or ^19. Prisma 8 is outside that peer range. Prefer the latest supported 7.x Prisma for this combination until adapter and peer support for 8 is documented. The same manifest is MIT and E155 confirms Zod 4.6.7 is MIT. Drizzle 0.45.4 is Apache-2.0 in E156. Other exact candidate peer ranges, transitive licenses, platform binaries and advisory applicability require package-level review at adoption. No runtime incompatibility was experimentally demonstrated. The Prisma 8 and Better Auth peer mismatch is a metadata finding. TypeScript 7 and ESLint 10 conflict with the current installed peer or lifecycle strategy and are deferred. Edge runtime with Cache Components is incompatible according to bundled documentation.

## Dependency and security policy

The Better Auth 1.7.32 manifest supports Next 16 and React 19 by peer range. Prisma 7 is within its optional peer range. Prisma 8 is outside that range. Prisma 7 system requirements list Node 24 and TypeScript 5.4 or newer. These are metadata and documentation checks. They do not establish runtime integration.

Pin tested versions in the lockfile during the responsible foundation phase. Prefer supported stable releases. Review package release notes, peer dependencies, Node engines, license terms and advisory records before each adoption. Avoid unneeded native binaries and overlapping libraries. E148 and E149 identify Next.js issues affecting releases through 16.5.1 and patched in 16.5.2. The installed 16.5.3 is outside those stated ranges. E148 concerns publicly served build output and E149 concerns middleware authorization. Keep the default private build directory and enforce authorization in services. E150 identifies a separate self-hosted response forwarding advisory that requires deployment review. E151 identifies the xlsx prototype pollution advisory for versions below 0.19.3 and no patched npm version in that advisory. Avoid the unreviewed npm distribution. E153 records a historical ExcelJS advisory affecting versions below 1.6.0. Security advisory review does not certify absence of vulnerabilities. Consult E100–E103 and OWASP E025, E026 and E099 for relevant controls. Recheck exact versions at implementation time.

Next, React, TypeScript, Tailwind and ESLint are existing dependencies. Proposed core additions are database access, authentication and validation after approval. Feature-specific packages enter only with their feature. Test dependencies enter in engineering foundations. Distributed queues, 3D rendering and additional client state remain deferred. No package was installed during research.

## License and deployment review

PostgreSQL and SQLite licensing are described in E108 and the SQLite project terms. FullCalendar standard plugins use MIT while premium plugins have separate terms in E062. GSAP commercial use follows its standard license in E125. Natural Earth describes public-domain data in E054. Verify licenses for each exact package and dataset at adoption, especially commercial extensions and fonts. Prefer locally hosted fonts and maps. No paid provider is required.

## License review

The project license files at the retrieved branches identify MIT for Radix, Motion, TanStack Table, React Hook Form, next-intl, Zod, Vitest and Zustand. Apache 2.0 applies to ECharts, Prisma, Playwright and SheetJS. MapLibre includes BSD-style terms and third-party notices. These files describe the retrieved source branches. Check the exact release and its transitive dependencies before adoption. Motion paid services and GSAP licensing require separate review if selected. Font licenses and dataset terms are listed in E166–E168 and E054. FullCalendar premium has separate terms under E062.

Evidence E171–E183 provides the source license files. No paid service is required by the proposed stack.

## Evidence register

Each row identifies a distinct documentation URL retrieved during this research. Page denotes an official page or project repository excerpt. Summary denotes a tool-rewritten documentation excerpt. The review used the retrieved excerpts and targeted searches, not a complete audit of every page. Release listings may include prereleases. Only explicitly identified stable releases inform the proposed policy.

| Evidence | Source | Retrieval |
|---|---|---|
| E001 | [App Router](https://nextjs.org/docs/app) | Page |
| E002 | [Caching](https://nextjs.org/docs/app/getting-started/caching) | Page |
| E003 | [cacheComponents](https://nextjs.org/docs/app/api-reference/config/next-config-js/cacheComponents) | Page |
| E004 | [partialPrefetching](https://nextjs.org/docs/app/api-reference/config/next-config-js/partialPrefetching) | Page |
| E005 | [Next.js Support Policy  Next.js by Vercel - The React Framework](https://nextjs.org/support-policy) | Page |
| E006 | [PostgreSQL: Documentation: 19: 13.2. Transaction Isolation](https://www.postgresql.org/docs/current/transaction-iso.html) | Page |
| E007 | [Isolation In SQLite](https://www.sqlite.org/isolation.html) | Page |
| E008 | [(https://www.prisma.io/docs/orm](https://www.prisma.io/docs/orm) | Page |
| E009 | [Drizzle ORM - Why Drizzle?](https://orm.drizzle.team/docs/overview) | Page |
| E010 | [Introduction  Better Auth](https://www.better-auth.com/docs/introduction) | Summary |
| E011 | [Auth.js  Authentication for the Web](https://authjs.dev/) | Page |
| E012 | [Version Support - ESLint - Pluggable JavaScript Linter](https://eslint.org/version-support/) | Page |
| E013 | [PostgreSQL: Documentation: 19: 8.1. Numeric Types](https://www.postgresql.org/docs/current/datatype-numeric.html) | Page |
| E014 | [PostgreSQL: Documentation: 19: 13.3. Explicit Locking](https://www.postgresql.org/docs/current/explicit-locking.html) | Page |
| E015 | [SQLite Foreign Key Support](https://www.sqlite.org/foreignkeys.html) | Page |
| E016 | [Datatypes In SQLite](https://www.sqlite.org/datatype3.html) | Page |
| E017 | [Write-Ahead Logging](https://www.sqlite.org/wal.html) | Page |
| E018 | [(https://www.prisma.io/docs/orm/prisma-client/queries/transactions ; r](https://www.prisma.io/docs/orm/prisma-client/queries/transactions) | Summary |
| E019 | [(https://www.prisma.io/docs/orm/prisma-client/special-fields-and-types](https://www.prisma.io/docs/orm/prisma-client/special-fields-and-types) | Summary |
| E020 | [Drizzle ORM - Transactions](https://orm.drizzle.team/docs/transactions) | Page |
| E021 | [Email & Password  Better Auth](https://better-auth.com/docs/authentication/email-password) | Page |
| E022 | [Session Management  Better Auth](https://better-auth.com/docs/concepts/session-management) | Page |
| E023 | [Next.js integration  Better Auth](https://better-auth.com/docs/integrations/next) | Page |
| E024 | [Credentials](https://authjs.dev/getting-started/authentication/credentials) | Page |
| E025 | [Session Management - OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html) | Page |
| E026 | [Password Storage - OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html) | Page |
| E027 | [Intro  Zod](https://zod.dev/) | Page |
| E028 | [decimal.js API](https://mikemcl.github.io/decimal.js/) | Page |
| E029 | [Overview  TanStack Query React Docs](https://tanstack.com/query/latest/docs/framework/react/overview) | Page |
| E030 | [Managing State – React](https://react.dev/learn/managing-state) | Page |
| E031 | [React Hook Form API Documentation](https://react-hook-form.com/docs) | Page |
| E032 | [Next.js App Router internationalization](https://next-intl.dev/docs/getting-started/app-router) | Page |
| E033 | [GitHub - pacocoursey/next-themes: Perfect Next.js dark mode in 2 lines](https://github.com/pacocoursey/next-themes) | Page |
| E034 | [Introduction - shadcn/ui](https://ui.shadcn.com/docs) | Page |
| E035 | [Introduction – Radix Primitives](https://www.radix-ui.com/primitives/docs/overview/introduction) | Page |
| E036 | [Quick start · Base UI](https://base-ui.com/react/overview/quick-start) | Page |
| E037 | [React Aria](https://react-aria.adobe.com/) | Page |
| E038 | [Theme variables - Core concepts - Tailwind CSS](https://tailwindcss.com/docs/theme) | Page |
| E039 | [Class Variance Authority  cva](https://cva.style/docs) | Summary |
| E040 | [GitHub - dcastil/tailwind-merge: Merge Tailwind CSS classes without st](https://github.com/dcastil/tailwind-merge) | Page |
| E041 | [What is Lucide? – Lucide](https://lucide.dev/guide/) | Page |
| E042 | [Sonner](https://sonner.emilkowal.ski/) | Page |
| E043 | [Documentation - react-hot-toast](https://react-hot-toast.com/docs) | Page |
| E044 | [Introduction  TanStack Virtual Docs](https://tanstack.com/virtual/latest/docs/introduction) | Page |
| E045 | [Get started with Storybook  Storybook docs](https://storybook.js.org/docs) | Page |
| E046 | [Motion for React: Get started - React Animation Library  Motion for Re](https://motion.dev/docs/react) | Page |
| E047 | [docsHome  GSAP  Docs & Learning](https://gsap.com/docs/v3/) | Page |
| E048 | [prefers-reduced-motion CSS media feature - CSS  MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/%40media/prefers-reduced-motion) | Summary |
| E049 | [dnd kit – The modern toolkit for building drag and drop interfaces](https://dndkit.com/) | Page |
| E050 | [Apache ECharts](https://echarts.apache.org/en/index.html) | Page |
| E051 | [Recharts](https://recharts.github.io/en-US/) | Page |
| E052 | [D3 by Observable  The JavaScript library for bespoke data visualizatio](https://d3js.org/) | Page |
| E053 | [Introduction - MapLibre GL JS](https://maplibre.org/maplibre-gl-js/docs/) | Page |
| E054 | [Natural Earth » Terms of Use - Free vector and raster map data at 1:10](https://www.naturalearthdata.com/about/terms-of-use/) | Page |
| E055 | [RFC 7946: The GeoJSON Format  RFC Editor](https://www.rfc-editor.org/rfc/rfc7946) | Summary |
| E056 | [react-grid-layout.github.io](https://react-grid-layout.github.io/react-grid-layout/) | Page |
| E057 | [ECMAScript® 2027 Internationalization API Specification](https://tc39.es/ecma402/) | Page |
| E058 | [next-intl – Internationalization](https://next-intl.dev/) | Page |
| E059 | [date-fns - modern JavaScript date utility library](https://date-fns.org/) | Page |
| E060 | [GitHub - date-fns-jalali/date-fns-jalali: Modern JavaScript date utili](https://github.com/date-fns-jalali/date-fns-jalali) | Page |
| E061 | [Documentation v7  FullCalendar](https://fullcalendar.io/docs) | Page |
| E062 | [License  FullCalendar](https://fullcalendar.io/license) | Page |
| E063 | [GitHub - jkbrzt/rrule: JavaScript library for working with recurrence ](https://github.com/jakubroztocil/rrule) | Summary |
| E064 | [Temporal documentation](https://tc39.es/proposal-temporal/docs/) | Page |
| E065 | [GitHub - rastikerdar/vazirmatn: Vazirmatn is a Persian/Arabic font. وز](https://github.com/rastikerdar/vazirmatn) | Page |
| E066 | [GitHub - vercel/geist-font · GitHub](https://github.com/vercel/geist-font) | Page |
| E067 | [Inter font family](https://rsms.me/inter/) | Page |
| E068 | [Using server-sent events - Web APIs  MDN](https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events/Using_server-sent_events) | Page |
| E069 | [WebSocket API](https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API) | Page |
| E070 | [PostgreSQL: Documentation: 19: NOTIFY](https://www.postgresql.org/docs/current/sql-notify.html) | Page |
| E071 | [Redis Streams  Docs](https://redis.io/docs/latest/develop/data-types/streams/) | Page |
| E072 | [Mailpit features](https://mailpit.axllent.org/docs/) | Page |
| E073 | [Documentation - Papa Parse](https://www.papaparse.com/docs) | Page |
| E074 | [GitHub - exceljs/exceljs: Excel Workbook Manager · GitHub](https://github.com/exceljs/exceljs) | Page |
| E075 | [SheetJS Community Edition  SheetJS Community Edition](https://docs.sheetjs.com/) | Page |
| E076 | [react-pdf — PDFs, made with React](https://react-pdf.org/) | Page |
| E077 | [PDF-LIB · Create and modify PDF documents in any JavaScript environmen](https://pdf-lib.js.org/) | Page |
| E078 | [Page  Playwright](https://playwright.dev/docs/api/class-page) | Page |
| E079 | [PDF generation  Puppeteer](https://pptr.dev/guides/pdf-generation) | Page |
| E080 | [High performance Node.js image processing  sharp](https://sharp.pixelplumbing.com/) | Page |
| E081 | [What is Amazon S3? - Amazon Simple Storage Service](https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html) | Page |
| E082 | [Getting Started  Faker](https://fakerjs.dev/guide/) | Page |
| E083 | [Getting Started  Guide  Vitest](https://vitest.dev/guide/) | Page |
| E084 | [React Testing Library  Testing Library](https://testing-library.com/docs/react-testing-library/intro/) | Page |
| E085 | [Installation  Playwright](https://playwright.dev/docs/intro) | Page |
| E086 | [Introduction - Mock Service Worker](https://mswjs.io/docs/) | Page |
| E087 | [GitHub - dequelabs/axe-core: Accessibility engine for automated Web UI](https://github.com/dequelabs/axe-core) | Page |
| E088 | [Introduction to Lighthouse    Chrome for Developers](https://developer.chrome.com/docs/lighthouse/overview) | Page |
| E089 | [Grafana k6  Grafana k6 documentation](https://grafana.com/docs/k6/latest/) | Page |
| E090 | [GitHub Actions documentation - GitHub Docs](https://docs.github.com/en/actions) | Page |
| E091 | [Docker Compose  Docker Docs](https://docs.docker.com/compose/) | Page |
| E092 | [Pino - Super fast, all natural JSON logger for Node.js](https://getpino.io/) | Page |
| E093 | [Documentation  OpenTelemetry](https://opentelemetry.io/docs/) | Page |
| E094 | [How to self-host your Next.js application](https://nextjs.org/docs/app/guides/self-hosting) | Page |
| E095 | [Node.js — Node.js Releases](https://nodejs.org/en/about/previous-releases) | Page |
| E096 | [docs.npmjs.com](https://docs.npmjs.com/cli/commands/npm-ci/) | Page |
| E097 | [Securing your supply chain - GitHub Docs](https://docs.github.com/en/code-security/dependabot) | Summary |
| E098 | [Vercel Functions Limits  Vercel Documentation](https://vercel.com/docs/functions/limitations) | Page |
| E099 | [File Upload - OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html) | Page |
| E100 | [Security Advisories · vercel/next.js · GitHub](https://github.com/vercel/next.js/security/advisories) | Page |
| E101 | [Security Advisories · better-auth/better-auth · GitHub](https://github.com/better-auth/better-auth/security/advisories) | Page |
| E102 | [Security Advisories · prisma/orm · GitHub](https://github.com/prisma/prisma/security/advisories) | Summary |
| E103 | [GitHub Advisory Database · GitHub](https://github.com/advisories) | Page |
| E104 | [How to implement authentication in Next.js](https://nextjs.org/docs/app/guides/authentication) | Page |
| E105 | [Server and Client Components](https://nextjs.org/docs/app/getting-started/server-and-client-components) | Page |
| E106 | [How to set up Vitest with Next.js](https://nextjs.org/docs/app/guides/testing/vitest) | Page |
| E107 | [How to set up Playwright with Next.js](https://nextjs.org/docs/app/guides/testing/playwright) | Page |
| E108 | [PostgreSQL: License](https://www.postgresql.org/about/license/) | Summary |
| E109 | [Appropriate Uses For SQLite](https://www.sqlite.org/whentouse.html) | Page |
| E110 | [(https://www.prisma.io/docs/orm/reference/system-requirements ; rewrit](https://www.prisma.io/docs/orm/reference/system-requirements) | Summary |
| E111 | [(https://www.prisma.io/docs/orm/prisma-client/setup-and-configuration/](https://www.prisma.io/docs/orm/prisma-client/setup-and-configuration/instantiate-prisma-client) | Summary |
| E112 | [(https://www.prisma.io/docs/orm/v7/reference/system-requirements](https://www.prisma.io/docs/orm/v7/reference/system-requirements) | Page |
| E113 | [Drizzle ORM - PostgreSQL](https://orm.drizzle.team/docs/get-started-postgresql) | Page |
| E114 | [Prisma  Better Auth](https://better-auth.com/docs/adapters/prisma) | Page |
| E115 | [Drizzle ORM Adapter  Better Auth](https://better-auth.com/docs/adapters/drizzle) | Page |
| E116 | [Rate Limit  Better Auth](https://better-auth.com/docs/concepts/rate-limit) | Page |
| E117 | [Admin  Better Auth](https://better-auth.com/docs/plugins/admin) | Page |
| E118 | [Releases · eslint/eslint · GitHub](https://github.com/eslint/eslint/releases) | Page |
| E119 | [Locale - Docs v7  FullCalendar](https://fullcalendar.io/docs/localization) | Page |
| E120 | [Intl.DateTimeFormat - JavaScript  MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat) | Page |
| E121 | [(https://www.prisma.io/docs/orm/reference/database-features ; rewritte](https://www.prisma.io/docs/orm/reference/database-features) | Summary |
| E122 | [Installation  nuqs](https://nuqs.dev/docs) | Summary |
| E123 | [three.js docs](https://threejs.org/docs/) | Page |
| E124 | [View Transition API - Web APIs  MDN](https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API) | Page |
| E125 | [Standard License - GSAP](https://gsap.com/licensing/) | Summary |
| E126 | [Why Prettier? · Prettier](https://prettier.io/docs/why-prettier) | Page |
| E127 | [Husky](https://typicode.github.io/husky/) | Page |
| E128 | [commitlint](https://commitlint.js.org/) | Page |
| E129 | [GitHub - lint-staged/lint-staged: 🚫💩 — Run tasks like formatters and](https://github.com/lint-staged/lint-staged) | Page |
| E130 | [Defining schemas  Zod](https://zod.dev/api) | Page |
| E131 | [SQLite Backup API](https://www.sqlite.org/backup.html) | Page |
| E132 | [PostgreSQL: Documentation: 19: Chapter 25. Backup and Restore](https://www.postgresql.org/docs/current/backup.html) | Page |
| E133 | [PostgreSQL: Documentation: 19: 5.10. Row Security Policies](https://www.postgresql.org/docs/current/ddl-rowsecurity.html) | Page |
| E134 | [fetch](https://nextjs.org/docs/app/api-reference/functions/fetch) | Page |
| E135 | [Caching and Revalidating](https://nextjs.org/docs/app/guides/caching) | Summary |
| E136 | [Intl.NumberFormat - JavaScript  MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat) | Page |
| E137 | [Better Auth 1.4](https://better-auth.com/blog/1-4) | Page |
| E138 | [Better Auth 1.7](https://better-auth.com/blog/1-7) | Page |
| E139 | [Changelog  Better Auth](https://better-auth.com/changelog) | Page |
| E140 | [Next.js npm latest metadata](https://registry.npmjs.org/next/latest) | Metadata |
| E141 | [TanStack Table sorting](https://tanstack.com/table/latest/docs/framework/react/guide/sorting) | Page |
| E142 | [Prisma releases](https://github.com/prisma/orm/releases) | Page |
| E143 | [Drizzle releases](https://github.com/drizzle-team/drizzle-orm/releases) | Page |
| E144 | [next-intl releases](https://github.com/amannn/next-intl/releases) | Page |
| E145 | [Zod releases](https://github.com/colinhacks/zod/releases) | Page |
| E146 | [TypeScript releases](https://github.com/microsoft/TypeScript/releases) | Page |

| E147 | [SQLite copyright](https://www.sqlite.org/copyright.html) | Page |
| E148 | [Next unsafe distDir advisory](https://github.com/vercel/next.js/security/advisories/GHSA-rq6j-fh97-5944) | Page |
| E149 | [Next middleware advisory](https://github.com/vercel/next.js/security/advisories/GHSA-v3w4-h9c5-whmh) | Page |
| E150 | [Next response forwarding advisory](https://github.com/vercel/next.js/security/advisories/GHSA-pc58-hwjq-p385) | Page |
| E151 | [SheetJS advisory](https://github.com/advisories/GHSA-4r6h-8v6p-xvw6) | Page |
| E152 | [Prisma security support](https://github.com/prisma/orm/security) | Page |
| E153 | [ExcelJS historical advisory](https://github.com/advisories/GHSA-2j2j-8rrv-264g) | Page |
| E154 | [Better Auth 1.7.32 manifest](https://raw.githubusercontent.com/better-auth/better-auth/v1.7.32/packages/better-auth/package.json) | Metadata |
| E155 | [Zod 4.6.7 manifest](https://raw.githubusercontent.com/colinhacks/zod/v4.6.7/packages/zod/package.json) | Metadata |
| E156 | [Drizzle 0.45.4 manifest](https://raw.githubusercontent.com/drizzle-team/drizzle-orm/0.45.4/drizzle-orm/package.json) | Metadata |
| E157 | [Next 16.5.3 manifest](https://raw.githubusercontent.com/vercel/next.js/v16.5.3/packages/next/package.json) | Metadata |
| E158 | [Axios intro](https://axios-http.com/docs/intro) | Summary |
| E159 | [Gridstack](https://gridstackjs.com/) | Page |
| E160 | [Tailwind Variants](https://www.tailwind-variants.org/docs/introduction) | Page |
| E161 | [clsx](https://github.com/lukeed/clsx) | Page |
| E162 | [Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API) | Page |
| E163 | [CSS logical properties](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_logical_properties_and_values) | Page |
| E164 | [SheetJS repository](https://github.com/SheetJS/sheetjs) | Page |
| E165 | [SheetJS distribution](https://docs.sheetjs.com/docs/getting-started/installation/standalone/) | Page |
| E166 | [Vazirmatn license](https://github.com/rastikerdar/vazirmatn/blob/master/OFL.txt) | Page |
| E167 | [Geist license](https://github.com/vercel/geist-font/blob/main/OFL.txt) | Page |
| E168 | [Inter license](https://github.com/rsms/inter/blob/master/LICENSE.txt) | Page |
| E169 | [FullCalendar package](https://www.npmjs.com/package/%40fullcalendar/core) | Summary |
| E170 | [PostgreSQL insert](https://www.postgresql.org/docs/current/sql-insert.html) | Page |
| E171 | [Radix license](https://raw.githubusercontent.com/radix-ui/primitives/main/LICENSE) | Page |
| E172 | [Motion license](https://raw.githubusercontent.com/motiondivision/motion/main/LICENSE.md) | Page |
| E173 | [ECharts license](https://raw.githubusercontent.com/apache/echarts/master/LICENSE) | Page |
| E174 | [MapLibre license](https://raw.githubusercontent.com/maplibre/maplibre-gl-js/main/LICENSE.txt) | Page |
| E175 | [TanStack Table license](https://raw.githubusercontent.com/TanStack/table/main/LICENSE) | Page |
| E176 | [React Hook Form license](https://raw.githubusercontent.com/react-hook-form/react-hook-form/master/LICENSE) | Page |
| E177 | [next-intl license](https://raw.githubusercontent.com/amannn/next-intl/main/LICENSE) | Page |
| E178 | [Zod license](https://raw.githubusercontent.com/colinhacks/zod/main/LICENSE) | Page |
| E179 | [Prisma license](https://raw.githubusercontent.com/prisma/prisma/main/LICENSE) | Page |
| E180 | [Playwright license](https://raw.githubusercontent.com/microsoft/playwright/main/LICENSE) | Page |
| E181 | [Vitest license](https://raw.githubusercontent.com/vitest-dev/vitest/main/LICENSE) | Page |
| E182 | [Zustand license](https://raw.githubusercontent.com/pmndrs/zustand/main/LICENSE) | Page |
| E183 | [SheetJS license](https://raw.githubusercontent.com/SheetJS/sheetjs/master/LICENSE) | Page |

## Approved direction compatibility gate

TDEC-001–007 approve capabilities and named directions only. TDEC-008 defers distributed infrastructure. No installation or upgrade is authorized. Verify Node 24, Next/React, lint plugin peers, Prisma 7 adapter and Better Auth peers together in Phase 15. Prisma 8 is outside the recorded Better Auth 1.7.32 peer range. Validate client libraries, RTL, Jalali and PDF in their respective phases. The earlier registry DNS limitation and extraneous local packages remain unresolved. Check exact peer ranges, licenses, advisories and clean installation before adoption.


## Phase 13 verification

Local inspection found Node 24.13.0, npm 11.6.2, Next 16.5.3, React and React DOM 19.3.1, TypeScript 5.9.3, Tailwind and its Turbopack adapter 4.3.3, ESLint 9.39.5 and eslint-config-next 16.5.3. npm ls also reported extraneous @emnapi/runtime 1.11.3, @img/sharp-wasm32 0.35.6 and tslib 2.9.1. No dependencies were installed. PostgreSQL, Prisma, Better Auth, Zod, TanStack Query, Vitest and Playwright remain target technologies for the relevant phases.

| Official source | Contract implication |
| --- | --- |
| [Next Route Handlers](https://nextjs.org/docs/app/getting-started/route-handlers), [Server Actions](https://nextjs.org/docs/app/api-reference/directives/use-server) | Treat both as public entry points requiring authorization. Share application services. |
| [Next caching](https://nextjs.org/docs/app/getting-started/caching) | Installed cacheComponents is enabled. Keep personalized work request-time. Verify isolation with real requests. |
| [Prisma transactions](https://www.prisma.io/docs/orm/prisma-client/queries/transactions), [PostgreSQL isolation](https://www.postgresql.org/docs/current/transaction-iso.html) | Verify isolation, conditional writes, retries and adapter behavior on PostgreSQL. |
| [Better Auth Next](https://better-auth.com/docs/integrations/next), [sessions](https://www.better-auth.com/docs/concepts/session-management) | Provider route mounting and session hooks require a version-specific adapter spike. |
| [Zod JSON Schema](https://zod.dev/json-schema), [OpenAPI 3.1](https://spec.openapis.org/oas/v3.1.1.html) | Evaluate schema conversion for supported types and refine unsupported constraints explicitly. |
| [TanStack Query keys](https://tanstack.com/query/latest/docs/framework/react/guides/query-keys), [RFC 9457](https://www.rfc-editor.org/rfc/rfc9457) | Scope client cache keys and use structured problem responses. |
| [Vitest](https://vitest.dev/guide/), [Playwright](https://playwright.dev/docs/intro), [OWASP API Security](https://owasp.org/projects/api-security-project) | Test policies, browser flows and negative access boundaries. |

Exact target versions and peer compatibility require a clean lockfile and adapter verification during Phase 15. Existing technical spikes remain in [quality and validation](../architecture/quality-and-validation.md). No runtime compatibility certification is implied by documentation review.

## Phase 15 backend compatibility

Prisma 7.10.1 uses the PostgreSQL driver adapter and a generated client. Better Auth 1.7.32 provides credential hashing and session primitives. Zod 4.6.7 validates server contracts, Vitest 5.1.2 runs the test suites, and Nodemailer 11.4.1 connects to the local mail sandbox. The lockfile pins the resolved graph. Overrides select effect 3.22.6 and mysql2 3.27.0 to address advisories in transitive dependencies. Prisma uses PostgreSQL in this project. The overrides require regression checks on upgrades. The final npm audit reported zero vulnerabilities.

## Local password blocklist

The server and local bootstrap share a password policy. The common-password hash list is derived from [SecLists NCSC data](https://github.com/danielmiessler/SecLists/blob/1a7bb9127eca9e6ff2fc0301c597fe6e16a0cb56/Passwords/Common-Credentials/100k-most-used-passwords-NCSC.txt) at commit 1a7bb9127eca9e6ff2fc0301c597fe6e16a0cb56. Entries of at least 15 characters are lowercased, hashed with SHA-256 and deduplicated. The upstream MIT license is included in src/server/auth/SECLISTS-LICENSE.txt. These hashes are used solely for blocklist matching. Credential storage uses the provider's password hashing. The list does not provide complete coverage of compromised passwords and requires periodic review.

## Phase 15.1 dependency verification

An isolated npm ci completed with the current lockfile and Prisma Client generation succeeded. npm ls showed the pinned versions and three extraneous packages also present in the clean installation. npm audit and npm audit --omit=dev reported zero vulnerabilities. The effect and mysql2 overrides remain necessary for the previously reported advisories and should be reassessed at Prisma upgrades. npm warned that ESLint 9.39.5 is no longer supported. Evaluate the Next.js ESLint compatibility path before a scoped upgrade.

To update the password blocklist, review the upstream SecLists revision and license, download the pinned NCSC file into a temporary local directory, lowercase entries of at least 15 characters, compute SHA-256 for each and deduplicate and sort the hashes. Replace common-password-hashes.json and the license only after review. Update the source revision above and run password-policy tests and the build. No network access is required at runtime.
