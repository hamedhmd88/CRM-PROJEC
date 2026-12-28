# Figma capabilities and readiness

## Historical capability evidence

The Product Owner subsequently reported successful R4.2.1 generation and accepted a partial baseline. Full native fidelity, bindings and screen coverage remain unverified. Figma is supporting reference material.

The connected Figma integration encountered the Starter call limit during read-only inspection. No R4 content was written or removed through MCP. The local plugin is the proposed execution path.

The earlier Desktop capability test confirmed a single variable mode per collection. R4 uses separate Light and Dark semantic collections. System resolves to the operating-system preference. Native R4 execution remains unverified.

Inspect the target file key, inventory and backup before cleanup. If the local API does not expose the file key, the destructive command blocks. Use the reviewed inventory for manual cleanup after making a verified duplicate. Retain external or unmarked assets.

## R4.1 runtime hotfix

The reported TypeError at PLUGIN_0_SOURCE:1125:43 corresponds to the old confirmation handler calling figma.hideUI(). The generated bundle used an alias for figma. The original source was confirmTarget in system-runner.ts. The unsupported function was reached when fileKey was absent and confirmation was submitted. The source wrapper offset in Desktop cannot be established from the console location alone. The aria-hidden warning has no established causal connection.

The [official UI API](https://developers.figma.com/docs/plugins/api/figma-ui/) provides ui.hide() and ui.close(). R4.1 retains the UI for diagnostics and calls ui.close() on explicit close. Native calls were reviewed against the [Plugin API](https://developers.figma.com/docs/plugins/api/figma/), [variables API](https://developers.figma.com/docs/plugins/api/figma-variables/) and [export settings](https://developers.figma.com/docs/plugins/api/ExportSettings/). The local strict simulation passes. Desktop execution, export support and native rendering remain unverified. Separate one-mode collections remain the Starter strategy.

## R4.2 capability status

Static TypeScript and manifest checks and strict simulated API execution cover local variables, aliases, styles, bindings, components, variants, instances, prototype fallback, recovery and repeat execution. Native Figma has not been run for R4.2. The plugin uses asynchronous local asset reads for dynamic-page documents and one mode per collection. Inspect actual font availability, effect rendering, property bindings and prototype playback in Desktop.

## R4.2.1 destination troubleshooting

The supplied R4.2 native log reached destination confirmation after successful historical inventory. The old rejection at generated code.js:1559 combined key equality and a strict boolean check. The log did not record which predicate failed. The source accepted only an exact untrimmed key. R4.2.1 validates message shape, trims surrounding whitespace, accepts an HTTPS Figma design URL, and reports separate input errors while keeping the UI open. Native key mismatch remains a hard stop. Export diagnostics for any repeat failure. Native R4.2.1 execution remains pending.
