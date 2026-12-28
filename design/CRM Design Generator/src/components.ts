import { api, Container, FontName, Frame } from "./api";
import { color, frame, label, solid } from "./render";
import { RecordResult } from "./assets";

export function components(parent: Container, font: FontName, report: RecordResult): void {
  const holder = frame(parent, "Component tests", 1080, 180, solid("#E2E8F0"));
  const variants = frame(holder, "Variant workspace", 500, 140, solid("#F8FAFC"));
  variants.x = 16; variants.y = 16;
  const make = (state: string, fill: string, x: number) => {
    const c = api.createComponent();
    variants.appendChild(c);
    c.name = "State=" + state; c.resize(180, 44); c.cornerRadius = 12;
    c.fills = [solid(fill)]; c.x = x; c.y = 16;
    c.layoutMode = "HORIZONTAL"; c.itemSpacing = 8; c.paddingLeft = 16; c.paddingTop = c.paddingBottom = 8;
    label(c, "Create", font, 16, "#FFFFFF");
    return c;
  };
  const normal = make("Default", "#047857", 0);
  const hover = make("Hover", "#6D28D9", 200);
  const set = api.combineAsVariants([normal, hover], variants);
  set.name = "CRM Validation v1 / Action";
  set.resize(400, 100); set.x = 0; set.y = 0;
  const instance = normal.createInstance();
  holder.appendChild(instance); instance.x = 550; instance.y = 16;
  instance.setProperties({ State: "Hover" });
  report("Components / variants / instance", "PASS", set.id + " / " + instance.id);

  const icon = api.createVector();
  holder.appendChild(icon);
  icon.name = "Editable check icon"; icon.resize(24, 24);
  icon.vectorPaths = [{ windingRule: "NONZERO", data: "M 3 12 L 6 9 L 10 13 L 18 5 L 21 8 L 10 19 Z" }];
  icon.fills = [{ type: "SOLID", color: color("#047857") }];
  icon.x = 550; icon.y = 80;
  report("Editable vector", "PASS", icon.id);
}

export async function applyStyles(target: Frame, assets: { paint?: { id: string }; effect?: { id: string }; text?: { id: string } }, font: FontName, report: RecordResult): Promise<void> {
  const sample = frame(target, "Local style samples", 1080, 90, solid("#F1F5F9"));
  if (assets.paint) {
    const chip = frame(sample, "Paint style", 120, 48, solid("#047857")); chip.x = 16; chip.y = 16;
    try { await chip.setFillStyleIdAsync(assets.paint.id); } catch (e) { report("Apply paint style", "FAIL", String(e)); }
  }
  if (assets.effect) {
    const chip = frame(sample, "Effect style", 120, 48, solid("#FFFFFF")); chip.x = 160; chip.y = 16;
    try { await chip.setEffectStyleIdAsync(assets.effect.id); } catch (e) { report("Apply effect style", "FAIL", String(e)); }
  }
  const text = label(sample, "Text style", font, 16, "#0F172A"); text.x = 310; text.y = 24;
  if (assets.text) {
    try { await text.setTextStyleIdAsync(assets.text.id); } catch (e) { report("Apply text style", "FAIL", String(e)); }
  }
}
