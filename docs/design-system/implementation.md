# Executable design foundations

Phase 16 adopts the [approved visual reference](../../design/references/REFERENCE-MANIFEST.md). The previous VR-03 identity and R4 proposals are historical. The sidebar and header structure remain approved. The executable CSS properties in `src/styles/tokens.css` own application values. The previous registry in [Tokens and themes](tokens-and-themes.md) remains historical specification evidence and is not an alternative runtime registry.

Primitive scales feed semantic surface, text, status, focus, chart and motion aliases. Light mode uses tinted pale surfaces and darker blue actions. Dark mode uses midnight surfaces, blue and violet accents. Operational content uses opaque surfaces. Glass is reserved for shell and elevated presentation. System appearance follows the operating system and preferences are stored in non-sensitive cookies.

Geist and Vazirmatn are locally bundled through Fontsource. Lucide provides icons. Logical CSS properties and selective directional mirroring support Persian. Reduced motion disables decorative transitions. Browser review remains a separate acceptance gate.

## Implementation decisions

The runtime palette uses midnight #080D19, navy #101A30 and ambient #192E57. Blue #4389F9, indigo #6965FF and violet #A568F5 supply the identity. Dark text and action tokens use lighter values for contrast. Light actions use #245FCB with pale blue surfaces and violet accents. The CSS registry contains the complete semantic mappings.

Geist and Vazirmatn are bundled locally through Fontsource. License notices are in public/licenses alongside the Lucide notice. Lucide is the shared icon family. Theme and locale preferences use non-sensitive cookies. The implementation uses typed message dictionaries and Intl formatting, with UTC as the default date display zone. Persian calendar display is supported. A Jalali date picker and complex message pluralization remain deferred.

CSS transitions and reduced-motion rules cover current interactions. Glass is selective and falls back to opaque surfaces. Tables and forms use stable surfaces. The active application values are reviewable implementation decisions pending owner visual acceptance. The reference is authoritative for identity and does not authorize business behavior.

Existing project skills were sufficient. The frontend delivery, design review and Figma foundations skills were updated. No external skills were installed. Figma remains a supporting structural reference.


## Phase 16.1 rendering

The runtime registry in src/styles/tokens.css owns primitive, semantic, chart and material values. Refinement styles consume these values for solid, frosted and premium surfaces. Premium uses translucent gradients, inner reflections and selective backdrop blur. Light mode uses pale blue surfaces and darker actions. Charts resolve registry colors at runtime. Review both themes and locales before acceptance.

Runtime CSS ownership follows [code structure](../architecture/code-structure.md): global values in `src/styles/tokens.css`, element defaults in `src/styles/base.css`, shell and templates beside their code, reusable control styles in `src/components/ui/<component>/styles.css`, and domain presentation in feature CSS. `src/app/globals.css` imports these once in that order. Material variants share semantic tokens rather than separate phase files. Keep responsive rules with their owner and after equal-specificity base rules. `npm run check:styles` checks this structure; browser review checks actual rendering.
