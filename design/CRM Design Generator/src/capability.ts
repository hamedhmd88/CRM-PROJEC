import { api } from "./api";
import { applyStyles, components } from "./components";
import { samples, styles, variable } from "./assets";
import { createSection, findExisting } from "./ownership";
import { column, fonts, frame, label, solid } from "./render";

async function run(): Promise<void> {
  if (api.editorType !== "figma") {
    api.notify("Run this capability test in a Figma Design file.", { error: true }); return;
  }
  const existing = await findExisting();
  if (existing) {
    await api.setCurrentPageAsync(existing.page);
    existing.page.selection = [existing.node];
    api.viewport.scrollAndZoomIntoView([existing.node]);
    api.notify("Existing CRM test preserved. Review its report before creating another."); return;
  }
  const f = await fonts();
  const section = await createSection();
  const results: string[] = [];
  const report = (name: string, status: string, detail: string) => results.push(status + " · " + name + " · " + detail);
  const root = frame(section, "Capability validation", 1160, 900, solid("#F8FAFC"));
  root.x = 20; root.y = 40;
  column(root, 16, 24);
  label(root, "CRM Design Generator / Capability validation", f.fallback, 24, "#0F172A");
  report("Editable frame / Auto Layout", "PASS", root.id);
  report("Geist", f.geist ? "PASS" : "LIMITED", f.geist ? "Regular loaded" : "Regular unavailable or failed to load");
  report("Vazirmatn", f.vazir ? "PASS" : "LIMITED", f.vazir ? "Regular loaded" : "Regular unavailable or failed to load");
  const a = await styles(f.fallback, report);
  const v = await variable(report);
  const guarded = async (name: string, fn: () => void | Promise<void>) => {
    try { await fn(); } catch (e) { report(name, "FAIL", String(e)); }
  };
  await guarded("Theme samples", () => samples(root, f.fallback, f.vazir, v, report));
  await guarded("Components", () => components(root, f.fallback, report));
  await guarded("Style samples", () => applyStyles(root, a, f.fallback, report));
  const summary = frame(root, "Runtime results", 1080, 240, solid("#E2E8F0"));
  column(summary, 8, 16);
  label(summary, "Runtime results / inspect in Figma Desktop", f.fallback, 18, "#0F172A");
  for (const line of results) {
    const text = label(summary, line, f.fallback, 12, "#0F172A");
    text.resize(1040, 20); text.textAutoResize = "HEIGHT";
  }
  section.resize(1200, Math.max(1000, root.height + 70));
  api.currentPage.selection = [section];
  api.viewport.scrollAndZoomIntoView([section]);
  api.notify("CRM capability test created. Inspect the results in the section.");
}

export { run as runCapability };
