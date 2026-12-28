# Glass surfaces and authentication review

The authentication screen uses a restrained glass material across light and dark themes. Shared values live in `src/styles/glass.css`; existing application tokens remain in `src/styles/tokens.css`. Material values are proposed pending Product Owner visual approval. Use semantic variables instead of duplicating blur, edge, depth and spacing values. Prefer readable opaque surfaces when transparency is unavailable.

The desktop workspace preview is illustrative. Rows can be reordered by dragging or with arrow keys on their handles. Panels can be swapped with the button or by dragging a panel, and the rail can be collapsed. Changes are local to the preview and do not modify CRM records. Smaller screens show the form alone. Motion respects reduced-motion preferences.

Salesforce's [sign-in page](https://login.salesforce.com/) is a reference for a focused enterprise sign-in flow. Preserve original CRM branding and product behavior; do not copy its assets. Verify both themes and locales, keyboard focus, validation, recovery, contrast and mobile layout before visual approval.
