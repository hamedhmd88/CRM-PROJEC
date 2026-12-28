# Visual review

The original 1194 × 688 reference was inspected at its native resolution. Browser screenshots are available in output and can be compared using output/review.html.

The reference uses broad violet upper lighting, a teal right edge, rounded blue-gray panels, emerald selected navigation, colorful chart series and compact typography. The reconstructed boards use the same color relationships, editable curves and radial illumination. The initial local preview had a conspicuous full-width lower wave. It was narrowed and softened to match the reference edge lighting. Material studies now include contrasting underlays and the representative board includes a KPI sparkline and notification.

The previews remain approximations. The raster does not reveal source font sizes or blur. Browser SVG cannot reproduce native backdrop blur, fine grain or full Figma text shaping. Geist and Vazirmatn were not found in the Windows font registry during review. Inspect actual font availability, blur and contrast in Figma Desktop. No native visual approval is claimed.

Run the build and quality checks before rendering. Run node qa/render.cjs and node qa/compare.cjs from the plugin directory. Review the screenshot comparison and record any native corrections with the Product Owner.

## Responsive evidence

The responsive workbench captured 36 viewport screenshots at 320, 390, 600, 768, 820, 1024, 1280, 1440 and 1920 px, for both languages and themes. Results are in responsive-output/results.json. The checks verify document direction and horizontal overflow against the available client width. The vertical scrollbar reduces client width on narrow viewports. These are isolated foundation controls. Native screen reader behavior, keyboard flows and full page reflow remain for later validation.

The browser workbench also exercised Tab order from search to the action and emulated reduced motion in all 36 cases. These checks cover the isolated workbench controls only.
