import { Container, Frame } from "./api";
import { Context, gradient, panel, textAt, vector } from "./design-render";
import { color, solid } from "./render";
import { hex, Locale, Theme } from "./tokens";

export function elevated(n: Frame, theme: Theme): void {
  n.strokes = [solid(hex(theme, "border"), 0.75)]; n.strokeWeight = 1;
  n.effects = [{ type: "DROP_SHADOW", color: { ...color("#071019"), a: theme === "Dark" ? 0.28 : 0.10 },
    offset: { x: 0, y: 8 }, radius: 24, visible: true, blendMode: "NORMAL" }];
}
export function glass(parent: Container, ctx: Context, x: number, y: number, w: number, h: number, theme: Theme, locale: Locale): Frame {
  const base = panel(parent, "Material / ambient backdrop", x, y, w, h,
    gradient(theme === "Dark" ? "#123832" : "#D1FAE5", theme === "Dark" ? "#29234B" : "#EDE9FE"), 20);
  const surface = panel(base, "Material / frosted glass", 12, 12, w - 24, h - 24,
    solid(hex(theme, "surface"), 0.78), 16);
  elevated(surface, theme);
  surface.effects = [...surface.effects, { type: "BACKGROUND_BLUR", blurType: "NORMAL", radius: 12, visible: true }];
  textAt(surface, ctx, locale === "fa" ? "سطح شیشه‌ای" : "Frosted surface", 20, 16, w - 64, "heading", theme, locale);
  textAt(surface, ctx, "78% tint · 12 px blur", 20, 50, w - 64, "caption", theme, "en", "muted");
  return base;
}
export function liquid(parent: Container, ctx: Context, x: number, y: number, w: number, h: number, theme: Theme): Frame {
  const base = panel(parent, "Material / liquid approximation", x, y, w, h,
    gradient(theme === "Dark" ? "#0B403A" : "#CCFBF1", theme === "Dark" ? "#33215A" : "#DDD6FE"), 20);
  const highlight = panel(base, "Liquid highlight", 2, 2, w - 4, h - 4, gradient("#10B981", "#8B5CF6"), 18);
  highlight.fills = [{ type: "GRADIENT_LINEAR", gradientTransform: [[0.75, 0.25, 0], [-0.25, 0.75, 0.25]],
    gradientStops: [{ position: 0, color: { ...color("#2DD4BF"), a: 0.20 } }, { position: 1, color: { ...color("#A78BFA"), a: 0.08 } }] }];
  highlight.strokes = [solid("#FFFFFF", 0.28)]; highlight.strokeWeight = 1;
  // A deterministic editable vector stipple approximates fine grain.
  let path = "";
  for (let i = 0; i < 160; i++) {
    const px = 4 + ((i * 73 + 19) % Math.floor(w - 12));
    const py = 4 + ((i * 47 + 11) % Math.floor(h - 12));
    path += "M" + px + " " + py + " L" + (px+1) + " " + py + " L" + (px+1) + " " + (py+1) + " L" + px + " " + (py+1) + " Z ";
  }
  const grain = vector(highlight, "Grain / editable stipple", path, 0, 0, "#FFFFFF");
  grain.fills = [solid("#FFFFFF", 0.12)];
  textAt(base, ctx, "Liquid highlight", 20, 18, w - 40, "heading", theme, "en");
  textAt(base, ctx, "Selective tint · 2% visual grain study", 20, 50, w - 40, "caption", theme, "en");
  return base;
}
