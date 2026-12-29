# Glass surfaces and authentication review

The authentication screen uses a restrained glass material across light and dark themes. Shared values live in `src/styles/glass.css`; existing application tokens remain in `src/styles/tokens.css`. Material values are proposed pending Product Owner visual approval. Use semantic variables instead of duplicating blur, edge, depth and spacing values. Prefer readable opaque surfaces when transparency is unavailable.

The desktop sign-in layout places the form on the left in English and on the right in Persian. The map keeps its geographic orientation in both languages. Its animated routes and country labels illustrate connectivity and do not represent live activity. Mobile screens show the form alone. Logo movement, routes and labels respect reduced-motion preferences. Password visibility is available after the user enters a password.

The map uses [Natural Earth land polygons](https://github.com/nvkelso/natural-earth-vector/blob/f1890d9f152c896d250a77557a5751a93d494776/geojson/ne_110m_land.geojson), which are in the public domain. `scripts/generate-world-map.mjs` converts the source to the local SVG. Country flags are served locally from [FlagCDN](https://flagcdn.com/). Plus Jakarta Sans and Estedad are served locally for English and Persian. Their SIL Open Font License texts are included in `public/auth/`.

Authentication headings use the same local font as the rest of each language's form. The compact logo sits beside the heading. Theme and language controls are circular. The form has a neutral glass surface in each theme. The map has no panel or decorative text. One point travels along a route, and the destination flag appears on arrival. Alaska uses the United States flag. Recovery uses the same arrow action as sign-in. Visual approval remains with the Product Owner.

Salesforce's [sign-in page](https://login.salesforce.com/) is a reference for a focused enterprise sign-in flow. Preserve original CRM branding and product behavior; do not copy its assets. Verify both themes and locales, keyboard focus, validation, recovery, contrast and mobile layout before visual approval.
