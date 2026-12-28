# Figma execution and governance

Use the existing [CRM Design Generator](../../design/CRM%20Design%20Generator/README.md) in the authorized [CRM file](https://www.figma.com/design/jDOTB1oPmDsmkWKxMXCGVn). Preserve the plugin ID and manifest. Use the Phase 16 reference manifest for visual identity. No subscription changes or MCP limit workarounds are authorized.

## Historical recovery workflow

The commands below are retained for authorized recovery. The consolidated policy at the end governs current work.

## Reset

Run Inspect and reset previous CRM designs. Export the inventory, inspect every listed node and asset, and create and verify a separate recoverable Figma file duplicate. The destructive action requires the target key, backup URL and explicit confirmation. Unmarked objects remain untouched. External dependencies or an unavailable file key require manual review and cleanup after backup. The inventory is not a file backup.

## Build and review

Run Build complete Design System after reviewing cleanup. The command creates editable foundations and representative controls. It preserves an existing R4 section and stops on partial work. Run Validate generated Design System and inspect the actual native output. Check both themes, fonts, effects, variables, component variants, keyboard implications and repeat execution. Record screenshots and Product Owner approval before the full library, patterns and screens.

## R4.1 retry

Use the existing plugin and target file. Review the R4.1 diagnostic stages and export logs after each run. Partial recovery requires a verified separate backup, explicit review of the inventory and confirmation that no manual edits are present. Sealed changes or external references block removal. Preserve the backup and avoid the full reset. Legacy partials without a fingerprint require manual inspection. See the [plugin instructions](../../design/CRM%20Design%20Generator/README.md).

## R4.2 execution

Run the existing plugin command Build complete Design System. Runtime inventory preserves historical R4 sections. Verified R4 assets are reused and R4.2 extensions are created locally. Changed or incomplete assets block reuse. Partial R4.2 recovery retains the R4.1 ownership and backup checks. Existing complete sections with missing frames require inspection. Run Validate generated Design System once and export its JSON. Native execution and Product Owner review remain pending. See the [plugin instructions](../../design/CRM%20Design%20Generator/README.md).


## Consolidated execution policy

The Product Owner reports successful native R4.2.1 foundation generation and accepts it as an initial, partial baseline. Complete component, pattern and product-screen coverage remains deferred. This report is the source of the native success statement; this consolidation did not run Figma or independently verify every capability.

The earlier commands and gates above describe the historical recovery workflow. Figma is now a supporting reference and can be updated selectively. Do not restart generation or require a Figma frame for each page. Preserve existing native assets and backups. Any future destructive operation requires separate authorization and a verified recovery copy.

Implement shared tokens and components in the application during frontend foundations. Compare actual browser renders with the active reference manifest, test interaction and accessibility, and obtain Product Owner review for consequential visual decisions. Product, security and architecture contracts govern behavior.


## Repository retention

Track the registered manifest, code.js runtime bundle, TypeScript sources, build and QA scripts, local license notices and source assets in design/CRM Design Generator. Keep the approved VR-03 image and reference manifest under design/references. Local .build output, browser previews and generated CSV inventories are ignored and can be regenerated. QA result JSON files retain historical simulation evidence.

The .design-backups directory is local recovery material and remains ignored. Both ZIP archives opened and all entries were read. The 22 reference image hashes matched the inventory. The documentation archive contains 60 entries. Keep the archives and inventories for recovery and preserve the original Lucide archive locally. Their presence is not a substitute for an independently protected backup. Seven generated Edge profiles under .build were removed after checking their paths and browser profile markers.
