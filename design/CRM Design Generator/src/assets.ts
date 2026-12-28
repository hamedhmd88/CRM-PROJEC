import { api, Container, FontName, Frame, PaintStyle, TextStyle, EffectStyle, Variable } from "./api";
import { mark } from "./ownership";
import { color, column, frame, label, solid } from "./render";

export type RecordResult = (name: string, status: string, detail: string) => void;

export async function styles(font: FontName, report: RecordResult): Promise<{
  paint?: PaintStyle; text?: TextStyle; effect?: EffectStyle;
}> {
  const result: { paint?: PaintStyle; text?: TextStyle; effect?: EffectStyle } = {};
  // Never update a pre-existing style, including one previously created by this plugin.
  try {
    const old = (await api.getLocalPaintStylesAsync()).find(s => s.getPluginData("crmAsset") === "paint-v1");
    if (old) result.paint = old;
    else {
      const s = api.createPaintStyle(); s.setPluginData("crmAsset", "paint-v1");
      s.name = "CRM Validation v1 / Emerald"; s.paints = [solid("#047857")]; result.paint = s;
    }
    report("Color style", "PASS", result.paint.id);
  } catch (e) { report("Color style", "FAIL", String(e)); }
  try {
    const old = (await api.getLocalTextStylesAsync()).find(s => s.getPluginData("crmAsset") === "text-v1");
    if (old) result.text = old;
    else {
      const s = api.createTextStyle(); s.setPluginData("crmAsset", "text-v1");
      s.name = "CRM Validation v1 / Label"; s.fontName = font; s.fontSize = 16;
      s.lineHeight = { unit: "PIXELS", value: 24 }; result.text = s;
    }
    report("Text style", "PASS", result.text.id);
  } catch (e) { report("Text style", "FAIL", String(e)); }
  try {
    const old = (await api.getLocalEffectStylesAsync()).find(s => s.getPluginData("crmAsset") === "shadow-v1");
    if (old) result.effect = old;
    else {
      const s = api.createEffectStyle(); s.setPluginData("crmAsset", "shadow-v1");
      s.name = "CRM Validation v1 / Shadow";
      s.effects = [{ type: "DROP_SHADOW", color: { ...color("#11171C"), a: 0.18 }, offset: { x: 0, y: 8 }, radius: 24, visible: true, blendMode: "NORMAL" }];
      result.effect = s;
    }
    report("Effect style", "PASS", result.effect.id);
  } catch (e) { report("Effect style", "FAIL", String(e)); }
  return result;
}

export async function variable(report: RecordResult): Promise<Variable | undefined> {
  try {
    const existing = (await api.variables.getLocalVariableCollectionsAsync())
      .find(c => c.getPluginData("crmAsset") === "collection-v1");
    if (existing) {
      report("Variables", "SKIP", "Existing collection preserved; no values changed.");
      report("Variable modes", "SKIP", "Existing collection preserved.");
      return undefined;
    }
    const collection = api.variables.createVariableCollection("CRM Validation v1");
    mark(collection, "collection"); collection.setPluginData("crmAsset", "collection-v1");
    const v = api.variables.createVariable("action/primary", collection, "COLOR");
    v.setValueForMode(collection.defaultModeId, color("#047857"));
    report("Variables", "PASS", collection.id + " / " + v.id);
    // Separate capability probe on this newly created collection only.
    try {
      const dark = collection.addMode("Dark");
      v.setValueForMode(dark, color("#10B981"));
      report("Variable modes", "PASS", "Second mode created.");
    } catch (e) {
      report("Variable modes", "LIMITED", String(e) + " — use separate theme frames.");
    }
    return v;
  } catch (e) { report("Variables", "FAIL", String(e)); return undefined; }
}

export function samples(parent: Container, font: FontName, vazir: FontName | null, v: Variable | undefined, report: RecordResult): void {
  const row = frame(parent, "Theme and direction samples", 1080, 180, solid("#F1F5F9"));
  column(row, 12, 16);
  label(row, "English LTR — Sales overview", font, 18, "#0F172A");
  if (vazir) {
    const persian = label(row, "نمای کلی فروش — ۱۲۳", vazir, 18, "#0F172A", true);
    persian.resize(1000, 28); persian.textAutoResize = "HEIGHT";
  }
  else label(row, "Vazirmatn unavailable — Persian sample skipped", font, 14, "#0F172A");
  const dark = frame(parent, "Dark / frosted glass", 1080, 140, solid("#11171C"));
  const backdrop = frame(dark, "Glass backdrop", 450, 90, {
    type: "GRADIENT_LINEAR", gradientTransform: [[1, 0, 0], [0, 1, 0]],
    gradientStops: [{ position: 0, color: { ...color("#047857"), a: 1 } }, { position: 1, color: { ...color("#4338CA"), a: 1 } }]
  });
  backdrop.x = 16; backdrop.y = 16;
  const glass = frame(dark, "Frosted glass", 450, 90, solid("#F8FAFC", 0.18));
  glass.x = 16; glass.y = 16;
  glass.effects = [{ type: "BACKGROUND_BLUR", blurType: "NORMAL", radius: 12, visible: true }];
  label(glass, "Dark surface / glass", font, 16, "#F8FAFC").x = 16;
  const gradient = frame(dark, "Gradient and shadow", 450, 90, {
    type: "GRADIENT_LINEAR", gradientTransform: [[1, 0, 0], [0, 1, 0]],
    gradientStops: [{ position: 0, color: { ...color("#047857"), a: 1 } }, { position: 1, color: { ...color("#6D28D9"), a: 1 } }]
  });
  gradient.x = 490; gradient.y = 16;
  gradient.effects = [{ type: "DROP_SHADOW", color: { ...color("#000000"), a: 0.25 }, offset: { x: 0, y: 4 }, radius: 12, visible: true, blendMode: "NORMAL" }];
  report("Theme / glass / gradient / shadow", "PASS", "Native sample frames created.");
  if (v) {
    try {
      const bound = frame(parent, "Variable binding", 200, 36, solid("#047857"));
      const paint = { type: "SOLID" as const, color: color("#047857") };
      bound.fills = [api.variables.setBoundVariableForPaint(paint, "color", v)];
      report("Variable binding", "PASS", bound.id);
    } catch (e) { report("Variable binding", "FAIL", String(e)); }
  } else report("Variable binding", "SKIP", "No new variable available.");
}
