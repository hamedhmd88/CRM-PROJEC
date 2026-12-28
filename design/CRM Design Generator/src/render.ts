import { api, Container, FontName, Frame, Paint, RGB, Text } from "./api";

export const color = (hex: string): RGB => ({
  r: parseInt(hex.slice(1, 3), 16) / 255,
  g: parseInt(hex.slice(3, 5), 16) / 255,
  b: parseInt(hex.slice(5, 7), 16) / 255,
});
export const solid = (hex: string, opacity = 1): Paint => ({ type: "SOLID", color: color(hex), opacity });

export function frame(parent: Container, name: string, width: number, height: number, fill: Paint): Frame {
  const node = api.createFrame();
  parent.appendChild(node);
  node.name = name;
  node.resize(width, height);
  node.fills = [fill];
  node.cornerRadius = 16;
  return node;
}

export function column(node: Frame, gap: number, padding: number): void {
  node.layoutMode = "VERTICAL";
  node.primaryAxisSizingMode = "AUTO";
  node.itemSpacing = gap;
  node.paddingTop = node.paddingBottom = node.paddingLeft = node.paddingRight = padding;
}

export function label(parent: Container, value: string, font: FontName, size: number, hex: string, rtl = false): Text {
  const node = api.createText();
  parent.appendChild(node);
  node.fontName = font;
  node.fontSize = size;
  node.characters = value;
  node.fills = [solid(hex)];
  node.textAlignHorizontal = rtl ? "RIGHT" : "LEFT";
  node.textAutoResize = "WIDTH_AND_HEIGHT";
  return node;
}

export async function fonts(): Promise<{ fallback: FontName; geist: FontName | null; vazir: FontName | null }> {
  const available = await api.listAvailableFontsAsync();
  const load = async (family: string): Promise<FontName | null> => {
    const found = available.find(f => f.fontName.family === family && f.fontName.style === "Regular");
    if (!found) return null;
    try { await api.loadFontAsync(found.fontName); return found.fontName; } catch { return null; }
  };
  const geist = await load("Geist");
  const vazir = await load("Vazirmatn");
  const fallback = geist ?? await load("Inter") ?? vazir;
  if (!fallback) throw Error("No usable Regular font could be loaded. No test section was created.");
  return { fallback, geist, vazir };
}
