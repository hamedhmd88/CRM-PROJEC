import { api, Container, Variable } from "./api";
import { Context, bindPaint, brand, gradient, icon, panel, textAt } from "./design-render";
import { elevated, glass, liquid } from "./materials";
import { color, solid } from "./render";
import { geometry, hex, Locale, motion, palette, Primitive, Role, semantic, Theme, typeRoles, TypeRole } from "./tokens";

export async function makeTokens(ctx: Context): Promise<void> {
  const old = await api.variables.getLocalVariableCollectionsAsync();
  const styles = [...await api.getLocalPaintStylesAsync(), ...await api.getLocalTextStylesAsync(), ...await api.getLocalEffectStylesAsync()];
  if (old.some(c => c.getPluginData("crmDesignAsset") !== "") || styles.some(s => s.getPluginData("crmDesignAsset") !== ""))
    throw Error("R2 design assets already exist. Preserve them and inspect the previous batch.");
  const primitive = api.variables.createVariableCollection("CRM / Primitives");
  primitive.setPluginData("crmDesignAsset", "r2/primitives");
  const primitives: Partial<Record<Primitive, Variable>> = {};
  for (const [name, value] of Object.entries(palette)) {
    const v = api.variables.createVariable(name, primitive, "COLOR");
    v.setValueForMode(primitive.defaultModeId, color(value)); primitives[name as Primitive] = v;
  }
  for (const theme of ["Light", "Dark"] as const) {
    const collection = api.variables.createVariableCollection("CRM / Semantic / " + theme);
    collection.setPluginData("crmDesignAsset", "r2/semantic/" + theme);
    for (const [role, pair] of Object.entries(semantic)) {
      const v = api.variables.createVariable(role, collection, "COLOR");
      const source = primitives[pair[theme === "Light" ? 0 : 1]];
      if (!source) throw Error("Missing primitive: " + role);
      v.setValueForMode(collection.defaultModeId, api.variables.createVariableAlias(source));
      ctx.variables[theme + "/" + role] = v.id;
    }
  }
  const sizes = api.variables.createVariableCollection("CRM / Geometry");
  sizes.setPluginData("crmDesignAsset", "r2/geometry");
  for (const [name, value] of Object.entries(geometry)) {
    const v = api.variables.createVariable(name, sizes, "FLOAT");
    v.setValueForMode(sizes.defaultModeId, value);
  }
  for (const locale of ["en", "fa"] as const) {
    for (const [role, [size, line, weight]] of Object.entries(typeRoles)) {
      const s = api.createTextStyle(); s.setPluginData("crmDesignAsset", "r2/type/" + locale + "/" + role);
      s.name = "CRM R2 / Type / " + locale + " / " + role;
      s.fontName = ctx.fonts[locale][weight]; s.fontSize = size;
      s.lineHeight = { unit: "PIXELS", value: line + (locale === "fa" ? 2 : 0) };
      ctx.styles[locale + "/" + role] = s.id;
    }
  }
  for (const theme of ["Light", "Dark"] as const) {
    for (const role of ["surface", "primary", "accent", "chartWon", "chartPipeline"] as Role[]) {
      const s = api.createPaintStyle(); s.setPluginData("crmDesignAsset", "r2/paint/" + theme + "/" + role);
      s.name = "CRM R2 / " + theme + " / " + role; s.paints = [solid(hex(theme, role))];
    }
  }
  const shadow = api.createEffectStyle(); shadow.setPluginData("crmDesignAsset", "r2/shadow");
  shadow.name = "CRM R2 / Elevation / Card";
  shadow.effects = [{ type: "DROP_SHADOW", color: { ...color("#071019"), a: 0.18 }, offset: { x: 0, y: 8 }, radius: 24, visible: true, blendMode: "NORMAL" }];
}
export async function foundations(section: Container, ctx: Context): Promise<void> {
  await makeTokens(ctx);
  const board = panel(section, "Foundation overview", 24, 40, 1520, 1790, solid("#F1F5F9"), 24);
  textAt(board, ctx, "CRM / Visual foundations", 32, 24, 900, "page", "Light", "en");
  textAt(board, ctx, "R2 · Historical visual system · inactive", 32, 70, 950, "body", "Light", "en", "muted");
  const logo = panel(board, "Brand identity / proposed", 32, 120, 1456, 190, solid("#FFFFFF"));
  textAt(logo, ctx, "01 / Brand identity", 20, 12, 400, "heading", "Light", "en");
  for (const [x, theme] of [[20, "Light"], [740, "Dark"]] as const) {
    const lock = panel(logo, "Lockup / " + theme, x, 58, 690, 108, solid(hex(theme, "surface")));
    brand(lock, 22, 38, hex(theme, "primary"));
    textAt(lock, ctx, "CRM Project", 80, 29, 300, "section", theme, "en");
    textAt(lock, ctx, "Customer relationship management", 80, 65, 430, "caption", theme, "en", "muted");
    const favicon = panel(lock, "Favicon concept", 620, 25, 48, 48, gradient("#047857", "#4338CA"), 12);
    brand(favicon, 6, 11, "#FFFFFF");
  }
  textAt(board, ctx, "02 / Color & theme", 32, 330, 600, "heading", "Light", "en");
  const roles: Role[] = ["background", "surface", "elevated", "border", "text", "muted", "primary", "accent", "success", "warning", "error", "info", "chartWon", "chartPipeline", "chartOther", "chartExtra", "focus", "selected", "hover", "active", "disabled", "onPrimary"];
  for (const [x, theme] of [[32, "Light"], [768, "Dark"]] as const) {
    const swatches = panel(board, theme + " semantic colors", x, 372, 720, 340, solid(hex(theme, "surface")));
    await bindPaint(ctx, swatches, theme, "surface");
    textAt(swatches, ctx, theme + " / semantic roles", 16, 10, 500, "label", theme, "en");
    roles.forEach((role, i) => {
      const col = i % 6, row = Math.floor(i / 6), x0 = 16 + col * 116, y0 = 44 + row * 72;
      panel(swatches, role, x0, y0, 104, 32, solid(hex(theme, role)), 8);
      textAt(swatches, ctx, role, x0, y0 + 34, 110, "caption", theme, "en", "muted");
      textAt(swatches, ctx, hex(theme, role), x0, y0 + 50, 110, "caption", theme, "en", "muted");
    });
  }
  const typography = panel(board, "Typography / bilingual", 32, 736, 1456, 520, solid("#FFFFFF"));
  textAt(typography, ctx, "03 / Typography", 20, 12, 400, "heading", "Light", "en");
  for (const locale of ["en", "fa"] as Locale[]) {
    const x = locale === "en" ? 20 : 742;
    textAt(typography, ctx, locale === "en" ? "Geist / English" : "وزیرمتن / فارسی", x, 48, 690, "label", "Light", locale, "muted");
    const roles = Object.keys(typeRoles) as TypeRole[];
    roles.forEach((role, i) => {
      const xx = x + (i % 2) * 354, y = 80 + Math.floor(i / 2) * 62;
      textAt(typography, ctx, role, xx, y, 330, "caption", "Light", "en", "muted");
      textAt(typography, ctx, locale === "en" ? "Sales overview" : "نمای فروش", xx, y+17, 342, role, "Light", locale);
    });
  }
  const geometryBoard = panel(board, "Spacing & geometry", 32, 1280, 710, 212, solid("#FFFFFF"));
  textAt(geometryBoard, ctx, "04 / Geometry", 16, 10, 400, "heading", "Light", "en");
  Object.entries(geometry).slice(0, 8).forEach(([name, value], i) => {
    panel(geometryBoard, name, 16 + i * 85, 55, Math.min(value * 2, 64), 38, solid("#A78BFA"), 8);
    textAt(geometryBoard, ctx, name, 16 + i * 85, 100, 82, "caption", "Light", "en", "muted");
  });
  textAt(geometryBoard, ctx, "12-column desktop · 8-column tablet · 4-column mobile", 16, 152, 670, "body", "Light", "en");
  const icons = panel(board, "Iconography", 768, 1280, 720, 212, solid("#FFFFFF"));
  textAt(icons, ctx, "05 / Iconography", 16, 10, 400, "heading", "Light", "en");
  ["dashboard", "contacts", "company", "lead", "deal", "task", "calendar", "search", "bell", "settings"].forEach((name, i) => {
    icon(icons, name, 18 + i * 68, 60, "#047857");
    textAt(icons, ctx, name, 12 + i * 68, 92, 66, "caption", "Light", "en", "muted");
  });
  textAt(icons, ctx, "24 px navigation · 20 px controls · mirror directional icons only", 16, 152, 680, "caption", "Light", "en", "muted");
  const materials = panel(board, "Materials & motion", 32, 1512, 1456, 250, solid("#19232D"));
  textAt(materials, ctx, "06 / Materials", 16, 8, 400, "heading", "Dark", "en");
  const solidCard = panel(materials, "Solid", 16, 48, 450, 160, solid("#22303C"));
  elevated(solidCard, "Dark");
  textAt(solidCard, ctx, "Solid data surface", 16, 16, 410, "heading", "Dark", "en");
  textAt(solidCard, ctx, "Opaque · readable · operational", 16, 54, 410, "caption", "Dark", "en", "muted");
  glass(materials, ctx, 488, 48, 450, 160, "Dark", "en");
  liquid(materials, ctx, 960, 48, 480, 160, "Dark");
  const lightMaterial = panel(section, "Light / material comparison", 24, 1850, 1520, 240, solid("#F1F5F9"), 24);
  glass(lightMaterial, ctx, 24, 32, 700, 180, "Light", "en");
  liquid(lightMaterial, ctx, 748, 32, 748, 180, "Light");
  const motionBoard = panel(section, "Motion foundations / annotations", 24, 2118, 1520, 450, solid("#19232D"), 24);
  textAt(motionBoard, ctx, "Motion / specification", 24, 16, 700, "heading", "Dark", "en");
  motion.forEach(([name, timing, behavior], i) => {
    const x = 24 + (i % 3) * 496, y = 58 + Math.floor(i / 3) * 92;
    textAt(motionBoard, ctx, name + " · " + timing, x, y, 480, "label", "Dark", "en");
    textAt(motionBoard, ctx, behavior, x, y + 24, 480, "caption", "Dark", "en", "muted");
  });
  const layoutBoard=panel(section,"Geometry / native Auto Layout",24,2596,1520,260,solid("#F1F5F9"),24);
  textAt(layoutBoard,ctx,"Layout / spacing and responsive constraints",24,16,900,"heading","Light","en");
  for(const [i,t] of (["Light","Dark"] as const).entries()) {
    const stack=panel(layoutBoard,"Auto Layout / "+t,24+i*740,64,712,168,solid(hex(t,"surface")),16);
    textAt(stack,ctx,"Native Auto Layout / vertical",0,0,660,"heading",t,"en");
    textAt(stack,ctx,"16 px padding · 8 px gap · fixed width",0,0,660,"body",t,"en","muted");
    textAt(stack,ctx,"Desktop 12 columns · Tablet 8 · Mobile 4 · Touch target 44 px",0,0,660,"caption",t,"en","muted");
    stack.layoutMode="VERTICAL"; stack.primaryAxisSizingMode="FIXED";
    stack.paddingTop=16; stack.paddingBottom=16; stack.paddingLeft=16; stack.paddingRight=16; stack.itemSpacing=8;
  }
  const iconBoard=panel(section,"Iconography / sizes and direction",24,2880,1520,190,solid("#F1F5F9"),24);
  textAt(iconBoard,ctx,"Icon sizes / interaction and direction",24,12,900,"heading","Light","en");
  [16,20,24,32].forEach((size,i)=>{
    const tile=panel(iconBoard,"Icon size / "+size,24+i*180,58,164,108,solid("#FFFFFF"),12);
    const n=icon(tile,"contacts",16,12,"#047857"); n.resize(size,size); n.strokeWeight=2;
    textAt(tile,ctx,String(size)+" px · 2 px stroke",12,60,144,"caption","Light","en","muted");
  });
  for(const [i,name] of ["chevron","chevronLeft"].entries()) {
    const tile=panel(iconBoard,"Directional / "+name,760+i*240,58,224,108,solid("#FFFFFF"),12);
    icon(tile,name,16,12,"#6D28D9");
    textAt(tile,ctx,i===0?"LTR / forward":"RTL / forward",12,60,200,"caption","Light","en","muted");
  }
  ctx.refs.foundationBoard = board.id;
}
