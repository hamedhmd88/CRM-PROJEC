// Explicit documentation export. Run after reviewing proposed specification changes.
const fs=require("node:fs"),path=require("node:path");
const s=require("../.build/src/visual-spec.js");
const root=path.resolve(__dirname,"../../..","docs/design-system");
const table=(obj)=>"| Name | Proposed value |\n| --- | --- |\n"+Object.entries(obj).map(([k,v])=>"| "+k+" | `"+(Array.isArray(v)?v.join(", "):v)+"` |").join("\n")+"\n";
const write=(name,body)=>fs.writeFileSync(path.join(root,name+".md"),body);
write("tokens-and-themes",`# Tokens and themes

All values below are proposed R4 visual values. The application token registry remains unchanged until approval. The shared source is \`design/CRM Design Generator/src/visual-spec.ts\`. The export is explicit and should be reviewed with the source.

## Primitives

${table(s.primitive)}
## Semantic roles

| Role | Light | Dark |
| --- | --- | --- |
${Object.keys(s.semantic.Light).map(k=>"| "+k+" | "+s.semantic.Light[k]+" | "+s.semantic.Dark[k]+" |").join("\n")}

## Component aliases

${table(s.componentTokens)}
## Themes

System resolves to Light or Dark using the operating-system preference. The local Figma generator uses separate semantic collections for Starter compatibility. Component aliases resolve within each theme. Native binding verification remains pending.

## Contrast

Run node qa/quality.cjs from the plugin directory for computed foreground and surface contrast. Validate additional states and composited backgrounds in the final UI.
`);
write("typography-layout-and-density",`# Typography and layout

## Proposed type scale

English uses Geist, Persian uses Vazirmatn. Load weights 400, 500, 600 and 700. Persian adds 2 px line height and uses zero letter spacing. Font fallback is reported by the plugin. Verify installed fonts and actual rendering in Figma Desktop.

| Role | Size px | Line px | Weight | Tracking px |
| --- | --- | --- | --- | --- |
${Object.entries(s.typography).map(([k,v])=>"| "+k+" | "+v.join(" | ")+" |").join("\n")}

## Geometry

${table(s.geometry)}
Use the spacing scale for padding, margins and gaps. Place navigation at logical start, use 24 px gutters and 4/8/12 columns. Controls are 40 px high with a minimum 44 px touch target. Table row density is 40 or 48 px. Reflow content at the recorded thresholds and test 320 through 1920 px. Use local horizontal scrolling or a record list for dense data.
`);
write("materials-and-iconography",`# Materials and iconography

## Proposed materials

| Material | Opacity | Blur px | Border px | Highlight | Inner px | Shadow px | Grain |
| --- | --- | --- | --- | --- | --- | --- | --- |
${Object.entries(s.materials).map(([k,v])=>"| "+k+" | "+Object.values(v).join(" | ")+" |").join("\n")}

Solid backs critical data and forms. Frosted supports navigation and overlays. Liquid is reserved for selective highlights. Use a graphite base, broad violet upper illumination and curved teal/emerald edge lighting. Light uses lavender and mint over pale neutral surfaces. CSS should use backdrop-filter with an opaque fallback, restrained edge highlights and optional fine grain. Native samples use editable gradients, blur and shadows where supported. Inner shadows and grain remain proposed CSS details. Reduced transparency and high contrast use opaque surfaces.

## Icons

Lucide 0.468.0 uses a 24-unit viewBox and a 2-unit outline. Render 16, 20 or 24 px; align optical centers and use semantic color wells for status. Keep outline icons consistent, and reserve filled states for approved indicators. Mirror directional arrows in RTL. Source and licenses are included under the plugin assets. SVG paths are converted to editable vectors by the local build.
`);
write("motion-system",`# Motion foundations

| Role | Duration ms | Easing |
| --- | --- | --- |
${Object.entries(s.motion).map(([k,v])=>"| "+k+" | "+v.join(" | ")+" |").join("\n")}

These timings are original proposals. Focus is immediate. Interrupt and reverse transitions on state changes. Spring is optional and should avoid overshoot. Reduced motion uses immediate state changes, removes stagger and provides static progress labels. Static boards cannot verify playback. Native prototype review remains pending.
`);
write("interface-and-visualization-foundations",`# Interface and visualization foundations

${Object.entries(s.visualization).map(([k,v])=>"- **"+k+"** — `"+(Array.isArray(v)?v.join(", "):v)+"`").join("\n")}

Use labeled series, explicit units, visible grid and axis labels, and accessible data tables. Selection uses an outline or marker with a label. Tooltips support keyboard focus and remain readable on opaque backing. Loading, empty and error states communicate their status in text. Charts use the solid material and honor reduced motion. Contextual filters retain approved URL state. Feedback uses semantic icons, readable text and independent dismissal. Authentication uses its own layout and approved fields.
`);
