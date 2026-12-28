// Narrow, offline type definitions for the Plugin API methods used by this test.
// Verify against https://developers.figma.com/docs/plugins/api/ when extending.
declare global {
  const console: { log(...data: unknown[]): void; error(...data: unknown[]): void };
}
export type RGB = { r: number; g: number; b: number };
export type RGBA = RGB & { a: number };
export type FontName = { family: string; style: string };
export type Solid = { type: "SOLID"; color: RGB; opacity?: number; boundVariables?: unknown };
export type Gradient = { type: "GRADIENT_LINEAR" | "GRADIENT_RADIAL"; gradientTransform: [[number, number, number], [number, number, number]]; gradientStops: { position: number; color: RGBA }[] };
export type Paint = Solid | Gradient;
export type Effect = { type: "DROP_SHADOW"; color: RGBA; offset: { x: number; y: number }; radius: number; visible: boolean; blendMode: "NORMAL" } | { type: "BACKGROUND_BLUR"; blurType: "NORMAL"; radius: number; visible: boolean };
export interface Data {
  getPluginData(key: string): string;
  setPluginData(key: string, value: string): void;
}
export interface Node extends Data {
  readonly id: string;
  readonly type: string;
  name: string;
  x: number;
  y: number;
  readonly width: number;
  readonly height: number;
  resize(width: number, height: number): void;
}
export interface Container extends Node {
  readonly children: readonly Node[];
  appendChild(node: Node): void;
}
export interface Frame extends Container {
  fills: Paint[];
  strokes: Paint[];
  strokeWeight: number;
  cornerRadius: number;
  effects: Effect[];
  layoutMode: "NONE" | "HORIZONTAL" | "VERTICAL";
  primaryAxisSizingMode: "FIXED" | "AUTO";
  itemSpacing: number;
  paddingTop: number;
  paddingBottom: number;
  paddingLeft: number;
  paddingRight: number;
  clipsContent: boolean;
  constraints: { horizontal: "MIN" | "CENTER" | "MAX" | "STRETCH" | "SCALE"; vertical: "MIN" | "CENTER" | "MAX" | "STRETCH" | "SCALE" };
  setFillStyleIdAsync(id: string): Promise<void>;
  setEffectStyleIdAsync(id: string): Promise<void>;
}
export interface Text extends Node {
  componentPropertyReferences?: { characters?: string };
  fontName: FontName;
  fontSize: number;
  characters: string;
  fills: Paint[];
  textAlignHorizontal: "LEFT" | "RIGHT" | "CENTER" | "JUSTIFIED";
  textAutoResize: "NONE" | "WIDTH_AND_HEIGHT" | "HEIGHT" | "TRUNCATE";
  lineHeight: { unit: "PIXELS"; value: number };
  letterSpacing: { unit: "PIXELS"; value: number };
  setTextStyleIdAsync(id: string): Promise<void>;
}
export interface Vector extends Node {
  fills: Paint[];
  strokes: Paint[];
  strokeWeight: number;
  vectorPaths: { windingRule: "NONZERO" | "EVENODD"; data: string }[];
}
export interface Component extends Frame {
  createInstance(): Instance;
  addComponentProperty(name: string, type: "TEXT", defaultValue: string): string;
}
export interface Instance extends Container {
  setProperties(properties: Record<string, string | boolean>): void;
}
export interface Style extends Data { readonly id: string; name: string }
export interface PaintStyle extends Style { paints: Paint[] }
export interface TextStyle extends Style { fontName: FontName; fontSize: number; lineHeight: { unit: "PIXELS"; value: number } }
export interface EffectStyle extends Style { effects: Effect[] }
export interface Collection extends Data {
  readonly id: string;
  name: string;
  readonly defaultModeId: string;
  addMode(name: string): string;
}
export type Alias = { type: "VARIABLE_ALIAS"; id: string };
export interface Variable extends Data {
  readonly id: string;
  name: string;
  setValueForMode(modeId: string, value: RGB | RGBA | number | Alias): void;
}
export interface Page {
  readonly children: readonly Node[];
  loadAsync(): Promise<void>;
  selection: readonly Node[];
}
export interface API {
  readonly editorType: string;
  readonly command?: string;
  readonly fileKey?: string;
  readonly root: { readonly children: readonly Page[] };
  readonly currentPage: Page;
  readonly viewport: { scrollAndZoomIntoView(nodes: readonly Node[]): void };
  setCurrentPageAsync(page: Page): Promise<void>;
  getNodeByIdAsync(id: string): Promise<Node | null>;
  createSection(): Container;
  createFrame(): Frame;
  createText(): Text;
  createVector(): Vector;
  createComponent(): Component;
  combineAsVariants(components: readonly Component[], parent: Container): Container;
  createPaintStyle(): PaintStyle;
  createTextStyle(): TextStyle;
  createEffectStyle(): EffectStyle;
  getLocalPaintStylesAsync(): Promise<PaintStyle[]>;
  getLocalTextStylesAsync(): Promise<TextStyle[]>;
  getLocalEffectStylesAsync(): Promise<EffectStyle[]>;
  listAvailableFontsAsync(): Promise<{ fontName: FontName }[]>;
  loadFontAsync(font: FontName): Promise<void>;
  readonly variables: {
    getVariableByIdAsync(id: string): Promise<Variable | null>;
    createVariableAlias(variable: Variable): Alias;
    getLocalVariableCollectionsAsync(): Promise<Collection[]>;
    getLocalVariablesAsync(type: "COLOR"): Promise<Variable[]>;
    createVariableCollection(name: string): Collection;
    createVariable(name: string, collection: Collection, type: "COLOR" | "FLOAT"): Variable;
    setBoundVariableForPaint(paint: Solid, field: "color", variable: Variable): Solid;
  };
  notify(message: string, options?: { error: boolean; timeout?: number }): unknown;
  closePlugin(message?: string): void;
}
declare const figma: API;
export const api: API = figma;
