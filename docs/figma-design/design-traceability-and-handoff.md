# Design traceability and handoff

The inventory below describes historical preparation. The Product Owner accepted R4.2.1 as a partial native baseline. Full component, pattern and screen coverage remains deferred. See [current governance](design-execution-and-governance.md).

| Section | Current scope |
| --- | --- |
| 00–01 | Guide and primary reference |
| 02–11 | Brand, color, type, geometry, materials, icons, motion, visualization, localization and accessibility |
| 12 | Representative controls and native button variants |
| 13–21 | Future patterns, templates, authentication, shell, dashboard, product screens, responsive design, prototypes and handoff |

The generator creates foundation boards from the shared visual specification. Browser previews are approximations. Native effects, font loading, bindings and layout require Figma Desktop verification. Future sections remain deferred until Product Owner approval.

Review at 320, 390, 600, 768, 820, 1024, 1280, 1440 and 1920 px during subsequent screen delivery. Use both themes and languages. Preserve approved workflows and server-side authorization.

## R4.1 handoff

The confirmation callback was repaired and strict local regression checks pass. Native execution, screenshot evidence, prototype playback and Product Owner approval remain pending. The visual specification and VR-03 reference are unchanged.

## R4.2 inventory

Sections 01–18 follow the logical foundation order in r42-foundations.ts. Each has four theme/locale specimens. Additional palette, controls and responsive specimens are grouped with their owning section. The reference is VR-03 with the verified SHA-256 recorded in visual-spec.ts. The browser review is at [review.html](../../design/CRM%20Design%20Generator/qa/r42-preview/review.html). Browser SVG rendering approximates native blur, font shaping and effects. Native evidence and approval remain pending.

### R4.2 coverage inventory

| Section | Prepared assets | Coverage | Review limits |
| --- | --- | --- | --- |
| 01 Design System Guide | Scope, status and usage guidance | Four combinations | Native review pending |
| 02 Brand Identity | Temporary symbol, lockups, monochrome and minimum size | Four combinations | Brand remains temporary; inspect clear space and incorrect usage |
| 03 Color & Theme System | Semantic swatches and tonal scales | Four combinations | Some role aliases share existing values; no automatic theme switching |
| 04 Typography | Type roles and locale specimens | Four combinations | Verify actual fonts, shaping and role coverage |
| 05 Spacing & Sizing | Spacing scale and control sizes | Four combinations | Verify visual density in native output |
| 06 Grid & Responsive Foundations | Grid specimens and responsive cards | Four combinations | Static layouts; runtime reflow remains untested |
| 07 Radius, Borders & Elevation | Radius and border specimens | Four combinations | Elevation and focus need native inspection |
| 08 Background & Ambient Lighting | Editable layered ambient studies | Four combinations | Grain and inner highlights need CSS or manual review |
| 09 Glass & Material System | Solid, frosted and liquid specimens | Four combinations | Blur and compositing depend on native rendering |
| 10 Iconography | Lucide vector specimens | Four combinations | Verify optical alignment and stroke rendering |
| 11 Motion & Animation | Timing and easing specimens, prototype pair | Four combinations | Prototype linkage needs playback; static fallback reported |
| 12 Semantic States & Feedback | Feedback state specimens | Four combinations | Interaction and keyboard behavior require application tests |
| 13 Data Visualization Foundations | Twelve chart studies with synthetic marks | Four combinations | Charts are illustrative; several advanced types remain specification-only |
| 14 Localization & Bidirectionality | Logical direction and formatting examples | Four combinations | Mixed-direction shaping and calendars require application validation |
| 15 Accessibility | Focus, contrast and reduced motion guidance | Four combinations | Selected contrast pairs tested; WCAG conformance unverified |
| 16 Foundation Application Examples | Control, KPI, toast, navigation and dialog specimens | Four combinations | Examples remain representative; full component library deferred |
| 17 Developer Handoff | CSS and ECharts handoff | Four combinations | Production mappings require implementation |
| 18 Quality Validation | Review checklist | Four combinations | Native and owner gates remain pending |

All rows have local scene generation and static bounds checks. Native evidence is pending. Additional responsive scenes cover 390, 820 and 1024 px in all combinations. Browser specimens cover 320 through 2560 px.
