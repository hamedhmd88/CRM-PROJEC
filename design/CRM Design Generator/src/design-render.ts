import { api, Component, Container, FontName, Frame, Paint, Text, Vector } from "./api";
import { color, solid } from "./render";
import { hex, Locale, Theme, typeRoles, TypeRole } from "./tokens";
import { nativeAsync } from "./runtime";

export type Fonts = Record<Locale, Record<400 | 500 | 600 | 700, FontName>>;
export type Context = { fonts: Fonts; styles: Record<string, string>; variables: Record<string, string>; refs: Record<string, string>; notes: string[]; pending: Promise<void>[] };
export async function loadDesignFonts(notes: string[]): Promise<Fonts> {
  const list = await nativeAsync("figma.listAvailableFontsAsync",()=>api.listAvailableFontsAsync());
  const result = {} as Fonts;
  for (const locale of ["en", "fa"] as const) {
    const family = locale === "en" ? "Geist" : "Vazirmatn";
    const styles = { 400: ["regular"], 500: ["medium"], 600: ["semibold", "demibold"], 700: ["bold"] };
    result[locale] = {} as Fonts[Locale];
    for (const w of [400, 500, 600, 700] as const) {
      const match = list.find(f => f.fontName.family === family && styles[w].includes(f.fontName.style.toLowerCase().replace(/\s/g, "")));
      const regular = result[locale][400];
      const fallback = !regular ? ["Tahoma","Arial","Inter"].flatMap(family => list.filter(f => f.fontName.family===family && f.fontName.style.toLowerCase()==="regular"))[0]?.fontName : regular;
      if (!match && !fallback) throw Error(family + " Regular unavailable and no fallback found; no design batch created.");
      const font = match?.fontName ?? fallback;
      await nativeAsync("figma.loadFontAsync",()=>api.loadFontAsync(font));
      result[locale][w] = font;
      if (!match) notes.push(family + " " + w + " unavailable; fallback " + font.family + " " + font.style + ".");
    }
  }
  return result;
}
export function panel(parent: Container, name: string, x: number, y: number, w: number, h: number, fill: Paint, radius = 16): Frame {
  const n = api.createFrame(); parent.appendChild(n); n.name = name;
  n.resize(w, h); n.x = x; n.y = y; n.fills = [fill]; n.cornerRadius = radius;
  n.clipsContent = true; return n;
}
export function bound(ctx: Context, theme: Theme, role: Parameters<typeof hex>[1]): Paint {
  const value = hex(theme, role);
  const id = ctx.variables[theme + "/" + role];
  // Paint binding is applied separately by bindPaint; literal fallback remains explicit.
  void id; return solid(value);
}
export async function bindPaint(ctx: Context, n: Frame | Component, theme: Theme, role: Parameters<typeof hex>[1]): Promise<void> {
  const id = ctx.variables[theme + "/" + role];
  const variable = id ? await api.variables.getVariableByIdAsync(id) : null;
  if (!variable) throw Error("Missing semantic variable " + theme + "/" + role);
  n.fills = [api.variables.setBoundVariableForPaint({ type: "SOLID", color: color(hex(theme, role)) }, "color", variable)];
}
export function textAt(parent: Container, ctx: Context, value: string, x: number, y: number, width: number,
  role: TypeRole, theme: Theme, locale: Locale, colorRole: Parameters<typeof hex>[1] = "text"): Text {
  const [size, line, weight] = typeRoles[role];
  const n = api.createText(); parent.appendChild(n); n.name = role + " / " + value.slice(0, 28);
  n.fontName = ctx.fonts[locale][weight]; n.fontSize = size;
  n.lineHeight = { unit: "PIXELS", value: line + (locale === "fa" ? 2 : 0) };
  n.letterSpacing = { unit: "PIXELS", value: 0 };
  n.characters = value; n.fills = [solid(hex(theme, colorRole))];
  n.textAlignHorizontal = locale === "fa" ? "RIGHT" : "LEFT";
  n.resize(width, line + 4); n.textAutoResize = "HEIGHT"; n.x = x; n.y = y;
  const style = ctx.styles[locale + "/" + role];
  if (style) ctx.pending.push(n.setTextStyleIdAsync(style).catch(() => { ctx.notes.push("Text style binding failed: " + role); }));
  return n;
}
export function gradient(a: string, b: string): Paint {
  return { type: "GRADIENT_LINEAR", gradientTransform: [[1, 0, 0], [0, 1, 0]],
    gradientStops: [{ position: 0, color: { ...color(a), a: 1 } }, { position: 1, color: { ...color(b), a: 1 } }] };
}
export function vector(parent: Container, name: string, data: string, x: number, y: number, fill: string | null, stroke?: string): Vector {
  const n = api.createVector(); parent.appendChild(n); n.name = name;
  n.vectorPaths = [{ windingRule: "NONZERO", data }]; n.fills = fill ? [solid(fill)] : [];
  if (stroke) { n.strokes = [solid(stroke)]; n.strokeWeight = 1.8; }
  n.x = x; n.y = y; return n;
}
const glyphs: Record<string, string> = {
  dashboard: "M3 3 L10 3 L10 10 L3 10 Z M14 3 L21 3 L21 10 L14 10 Z M3 14 L10 14 L10 21 L3 21 Z M14 14 L21 14 L21 21 L14 21 Z",
  contacts: "M16 21 L16 18 C16 14 8 14 8 18 L8 21 M12 11 C7 11 7 3 12 3 C17 3 17 11 12 11",
  company: "M4 21 L4 5 L15 5 L15 21 M15 10 L20 10 L20 21 M2 21 L22 21 M8 9 L11 9 M8 13 L11 13",
  lead: "M3 5 L21 5 L14 13 L14 20 L10 18 L10 13 Z",
  deal: "M3 8 L9 4 L15 8 L9 12 Z M9 12 L15 8 L21 12 L15 16 Z M3 8 L3 15 L9 20 L15 16",
  task: "M4 4 L20 4 L20 20 L4 20 Z M8 12 L11 15 L17 8",
  calendar: "M3 6 L21 6 L21 21 L3 21 Z M7 3 L7 9 M17 3 L17 9 M3 11 L21 11",
  search: "M11 3 C1 3 1 17 11 17 C21 17 21 3 11 3 M16 16 L22 22",
  bell: "M5 17 L19 17 L17 14 L17 9 C17 3 7 3 7 9 L7 14 Z M10 20 L14 20",
  chevron: "M8 5 L15 12 L8 19", chevronLeft: "M16 5 L9 12 L16 19", menu: "M3 6 L21 6 M3 12 L21 12 M3 18 L21 18",
  plus: "M12 3 L12 21 M3 12 L21 12", settings: "M12 3 L15 8 L21 9 L18 14 L19 20 L12 18 L5 20 L6 14 L3 9 L9 8 Z"
};
export function icon(parent: Container, name: string, x: number, y: number, stroke: string): Vector {
  const path = glyphs[name] ?? glyphs.dashboard;
  return vector(parent, "Icon / " + name, path, x, y, null, stroke);
}
export function brand(parent: Container, x: number, y: number, tint: string): void {
  vector(parent, "CRM / proposed symbol", "M0 13 L12 1 L22 1 L10 13 L22 25 L12 25 Z M18 1 L28 1 L40 13 L28 25 L18 25 L30 13 Z", x, y, tint);
}
