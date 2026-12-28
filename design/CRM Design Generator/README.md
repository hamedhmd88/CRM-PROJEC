# CRM Design Generator

## Current use

The Product Owner accepted R4.2.1 as a partial foundation. Figma is supporting reference material. The commands below are retained for explicitly authorized selective work and recovery. Do not restart generation or reset existing content as a routine step. See [governance](../../docs/figma-design/design-execution-and-governance.md).

R4.1 fixes the confirmation callback in the existing local plugin. The manifest, ID 1719141011020941554, VR-03 reference and R4 visual specification remain unchanged. Native execution and Product Owner approval are pending.

## Build and local validation

From the repository root in PowerShell

~~~powershell
node "design/CRM Design Generator/build.cjs" --check
node "design/CRM Design Generator/build.cjs"
node --check "design/CRM Design Generator/code.js"
node "design/CRM Design Generator/validate.cjs"
git diff --check
~~~

The build uses the installed repository TypeScript compiler and Node built-ins. No installation or runtime network access is required. Edit src files and rebuild; code.js is generated. The strict simulated API exercises the actual UI script, missing fileKey, one-mode collections, injected failures, recovery and repeat execution. Native behavior still needs Desktop verification.

## Figma Desktop

1. Open the [authorized CRM file](https://www.figma.com/design/jDOTB1oPmDsmkWKxMXCGVn). Verify the URL.
2. Run Plugins > Development > CRM Design Generator. If needed import the existing manifest at C:\Users\ASUS\Desktop\crm-project\design\CRM Design Generator\manifest.json.
3. Choose Build complete Design System. In CRM Design Generator R4.2.1, if prompted, paste the file key or HTTPS Figma design URL, verify the displayed destination, check the confirmation box, and click Build foundations. Correct any inline validation message and retry in the same window.
4. If a partial section is detected, inspect its listed nodes and assets. Create and verify a separate Figma file duplicate before any removal. Enter its URL and the target key, and confirm only if the listed content has no manual edits. A changed sealed snapshot or external dependency blocks removal. Legacy partials require manual review. Preserve the backup.
5. On completion or failure, export diagnostics and inspect the native output. Run Validate generated Design System and export its report. Capture screenshots of themes, fonts, bindings, variants and prototype playback for review. Repeat the build to check preservation.

## Architecture and recovery

src/visual-spec.ts owns the proposed visual specification. src/figma-scene.ts translates scenes into native layers. src/system-runner.ts orchestrates stages. src/runtime.ts owns the diagnostic UI and message protocol. src/recovery.ts journals owned assets and checks snapshots and dependencies before scoped partial removal. src/reset.ts remains a separate historical reset command; it is unnecessary for this hotfix.

The former confirmation callback called figma.hideUI(), which is absent from the Plugin API. R4.1 keeps the UI open for diagnostics and closes it with figma.ui.close() on request. The aria-hidden warning is separate evidence and its causal role is unverified. Fingerprints cover exported document and selected asset properties, excluding plugin metadata. If export or dependency inspection is unavailable, preserve the content and review manually.

Offline previews remain in qa/output and qa/responsive-output. Browser rendering can differ from Figma. Separate Light and Dark collections use one mode each. Prototype linking is optional and failures are recorded in diagnostics and section notes.

## R4.2 execution and review

The Build complete Design System command now produces 18 logical sections with four theme/locale combinations, palette and application specimens and responsive examples. It inventories historical sections and reuses verified owned R4 assets. It creates a separate R4.2 section and preserves prior content. Repeated execution preserves the existing section and reports missing frames. Existing assets that differ from expected values block reuse. Scoped partial recovery requires a verified separate backup and review of the inventory. No full reset is needed.

Run the following from the repository root after building.

~~~powershell
node "design/CRM Design Generator/qa/r42-quality.cjs"
node "design/CRM Design Generator/qa/r42-preview.cjs"
~~~

Open [browser review](qa/r42-preview/review.html). Browser screenshots approximate native rendering. In Figma Desktop open the [authorized file](https://www.figma.com/design/jDOTB1oPmDsmkWKxMXCGVn), run Plugins > Development > CRM Design Generator > Build complete Design System, confirm the destination if prompted, then click Build foundations. Export diagnostics. Run Validate generated Design System and export the JSON report. Review themes, fonts, effects, bindings, responsive layouts and prototype playback. Preserve the backup and share native screenshots for approval.

Responsive browser captures can be regenerated after the preview command with `node "design/CRM Design Generator/qa/r42-responsive-capture.cjs"`. Six close-ups cover 390, 820 and 1024 px in Dark English and Light Persian. The static quality script checks ten widths and all four combinations. These checks cover foundation specimens, with native and application behavior still pending.

## R4.2.1 destination confirmation

If Figma exposes the native file key, the plugin checks it against the authorized key. When the key is unavailable, verify the displayed destination and paste its key or HTTPS Figma design URL. Check the confirmation box and click Build foundations. An inline message identifies invalid input. Correct it and retry without restarting. File key comparison is case-sensitive and surrounding whitespace is trimmed. Recovery also requires a separate verified backup URL and explicit confirmation.

The R4.2 log recorded the rejection at code.js line 1559. The old condition combined the key and checkbox checks. The supplied log cannot determine which value failed. R4.2.1 records distinct validation codes without logging submitted keys or URLs. Export diagnostics if the error recurs. Keep the existing section and backup intact.
