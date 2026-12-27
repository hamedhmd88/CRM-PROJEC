# External component research

Research date 2026-12-27. Official public documentation and project repositories were consulted as linked. This is a documentation review. No package was installed, built, benchmarked or security tested. The [technology baseline](../technology/technology-stack.md) controls approval status. A recommendation cannot change it.

## Evidence and validation rules

Compatibility evidence is limited to the public purpose and documented integration model. Exact installed peer ranges, versions and App Router behavior remain unverified for all candidates. For native standards and guidance, library compatibility is inapplicable. For every package, record exact revision, peer dependencies, license and notices, distribution terms, advisories, maintenance activity and bundle impact before adoption. Public documentation does not establish a license for copied source. Review commercial and repository rights separately for source and assets. Supply has additional restrictions in the [audit](supply-audit.md). No security vulnerability is asserted from this review.

All interactive candidates require keyboard, focus, contrast and screen reader checks. RTL, Persian labels, date and numeric formatting and theme inheritance require project integration tests. CSS and native controls still require browser checks. Motion must respect reduced motion. Charts need equivalent data and non-color encodings. Evaluate the smallest import and measure client JavaScript and rendering on representative devices. Owners maintain wrappers, tests, provenance and upgrades. Review transitive packages, source copying, external assets and browser binaries for supply-chain risk.

## Candidate assessment

| Candidate and official source | Responsibility | Decision | Fit and future validation |
|---|---|---|---|
| [Radix UI](https://www.radix-ui.com/primitives/docs/overview/introduction) | Interaction primitives | Conditional | Focus and portals need integration tests |
| [Native HTML](https://developer.mozilla.org/en-US/docs/Web/HTML) | Semantic controls | Baseline | Browser differences and native labels |
| [WAI-ARIA APG](https://www.w3.org/WAI/ARIA/apg/) | Interaction patterns | Guidance | Examples require assistive technology checks |
| [shadcn/ui](https://ui.shadcn.com/docs) | Selective owned source | Conditional | Copied source becomes project maintenance |
| [Supply](https://supply.madebyoversight.com/components) | Visual reference | Reference | Restricted source rights see audit |
| [React composition](https://react.dev/learn/passing-props-to-a-component) | Props and slots | Baseline | Avoid unstable identity and oversized contexts |
| [TypeScript](https://www.typescriptlang.org/docs/handbook/2/generics.html) | Typed contracts | Baseline | Static types do not validate network input |
| [Tailwind CSS 4](https://tailwindcss.com/docs/theme) | Utility styling and theme mapping | Approved direction | Avoid parallel theme values |
| [CSS properties](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascading_variables/Using_custom_properties) | Runtime semantic values | Baseline | Check theme inheritance and fallback |
| [CVA](https://cva.style/) | Variant recipes | Conditional | Use for repeated bounded variants |
| [clsx](https://github.com/lukeed/clsx) | Conditional class joining | Conditional | Keep class overrides bounded |
| [tailwind-merge](https://github.com/dcastil/tailwind-merge) | Utility conflict resolution | Conditional | Validate Tailwind version support |
| [TanStack Table](https://tanstack.com/table/latest) | Headless table state | Candidate | Own markup and server query boundaries |
| [TanStack Virtual](https://tanstack.com/virtual/latest) | Windowing | Conditional | Focus and measurement with variable rows |
| [React Hook Form](https://react-hook-form.com/) | Form state adapter | Candidate | Validate controlled inputs and error focus |
| [Zod](https://zod.dev/) | Schema validation | Approved direction | Revalidate untrusted input on server |
| [dnd-kit](https://dndkit.com/) | Drag interaction | Candidate | Keyboard alternative and permission checks |
| [React Grid Layout](https://github.com/react-grid-layout/react-grid-layout) | Dashboard grid | Conditional | Responsive collision and serialization review |
| [Sonner](https://sonner.emilkowal.ski/) | Toast adapter | Conditional | Verify live regions and queue ownership |
| [Motion](https://motion.dev/docs/react) | Complex layout motion | Conditional | Measure client cost and reduced motion |
| [CSS animation](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_animations) | Simple transitions | Baseline | Honor reduced motion and avoid layout cost |
| [GSAP](https://gsap.com/docs/v3/) | Exceptional timelines | Conditional | Review current license and justify dependency |
| [ECharts](https://echarts.apache.org/en/index.html) | Chart rendering | Approved direction | Provide equivalent data and dispose instances |
| [MapLibre](https://maplibre.org/maplibre-gl-js/docs/) | Conditional map rendering | Conditional | Review map assets, WebGL and fallback |
| [Storybook](https://storybook.js.org/docs) | Component examples | Proposed development | Review build isolation and addon provenance |
| [Testing Library](https://testing-library.com/docs/) | User-oriented tests | Proposed development | Queries do not replace screen reader testing |
| [Vitest](https://vitest.dev/guide/) | Unit tests | Proposed development | Check runner and framework compatibility |
| [Playwright](https://playwright.dev/docs/intro) | Browser testing | Proposed development | Review browser binaries and CI permissions |
| [axe](https://www.deque.com/axe/) | Automated accessibility checks | Proposed development | Automated checks cover only part of WCAG |
| [WCAG 2.2](https://www.w3.org/WAI/WCAG22/quickref/) | Accessibility target | Project target | Manual verification remains necessary |
| [Next.js](https://nextjs.org/docs/app/getting-started/server-and-client-components) | Rendering boundaries | Baseline | Check installed version and cache behavior |
| [React](https://react.dev/reference/react) | Rendering and hooks | Baseline | Keep effects and hydration predictable |
| [next-intl](https://next-intl.dev/docs/getting-started/app-router) | Locale messages and routing | Approved direction | Review message ownership and server/client scope |

## Licensing and maintenance

License evidence for exact releases was not collected systematically. Treat license and source redistribution as unknown until the selected revision and its notices are reviewed. Public access to a repository grants no blanket permission to copy assets. Record the approved license, copyright notices and modifications with any imported source. Native platform features have no project source-copy step. Standards documents retain their own publication terms. For source-distributed shadcn components, review the selected files and all dependencies individually. For GSAP and map data, obtain current terms for the intended distribution. Existing technology approvals remain unchanged.

## Selection rationale

Native HTML and CSS carry simple semantics and transitions. Radix provides interaction primitives for complex focus handling. shadcn/ui is a selective source candidate with project ownership after import. CVA is useful for repeated variant combinations. clsx and tailwind-merge require demonstrated class composition needs. TanStack Table supplies state and row models, while markup and domain behavior remain owned. Virtualization needs measurements. Sonner may serve as a presentation adapter behind the Feedback System. ECharts remains first for analytical charts. Motion and GSAP require specific interaction or timeline justification. Maps require dataset and rendering review. Test tools are development candidates and confer no runtime conformance.

## License evidence sampled

The public [Radix license](https://github.com/radix-ui/primitives/blob/main/LICENSE), [clsx license](https://github.com/lukeed/clsx/blob/master/license) and [tailwind-merge license](https://github.com/dcastil/tailwind-merge/blob/main/LICENSE.md) identify MIT. The [ECharts license](https://github.com/apache/echarts/blob/master/LICENSE) identifies Apache 2.0. Preserve applicable notices and inspect the chosen release and dependencies. These repository licenses do not establish rights for unrelated assets.

The [GSAP standard license](https://gsap.com/community/standard-license/) has separate terms and describes commercial usage. Review restrictions and the selected version before adoption. The attempted shadcn license page could not be retrieved. Verify the selected component source and notices before copying. Other exact release licenses remain unverified.
