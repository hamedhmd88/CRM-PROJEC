import { api } from "./api";
import { Batch, begin, finish, locate, order } from "./design-ownership";
import { Context, loadDesignFonts, panel, textAt } from "./design-render";
import { foundations } from "./foundations";
import { componentLibrary } from "./components-r2";
import { desktopShells } from "./shell";
import { responsive } from "./responsive";
import { solid } from "./render";

export async function runDesign(batch: Batch): Promise<void> {
  if(api.editorType!=="figma") throw Error("Run in a Figma Design file.");
  const found=await locate();
  const prior=found[batch];
  if(prior) {
    await api.setCurrentPageAsync(prior.page);
    prior.page.selection=[prior.node]; api.viewport.scrollAndZoomIntoView([prior.node]);
    api.notify("Existing "+batch+" preserved ("+prior.record.state+"). Inspect it before any manual cleanup.");
    return;
  }
  const refs: Record<string,string>={};
  for(const previous of order.slice(0,order.indexOf(batch))) {
    const item=found[previous];
    if(!item || item.record.state!=="complete") throw Error("Complete "+previous+" before "+batch+".");
    Object.assign(refs,item.record.refs);
  }
  const notes:string[]=[];
  const fonts=await loadDesignFonts(notes);
  const ctx:Context={fonts,styles:{},variables:{},refs,notes,pending:[]};
  for(const [key,id] of Object.entries(refs)) {
    if(key.startsWith("style/")) ctx.styles[key.slice(6)]=id;
    if(key.startsWith("var/")) ctx.variables[key.slice(4)]=id;
  }
  const section=begin(batch);
  try {
    if(batch==="foundations") {
      await foundations(section,ctx);
      for(const [k,id] of Object.entries(ctx.styles)) refs["style/"+k]=id;
      for(const [k,id] of Object.entries(ctx.variables)) refs["var/"+k]=id;
    }
    if(batch==="components") componentLibrary(section,ctx);
    if(batch==="shell") desktopShells(section,ctx);
    if(batch==="responsive") responsive(section,ctx);
    await Promise.all(ctx.pending);
    const right=section.children.reduce((m,n)=>Math.max(m,n.x+n.width),0);
    const bottom=section.children.reduce((m,n)=>Math.max(m,n.y+n.height),0);
    const report=panel(section,"Runtime results / "+batch,24,bottom+24,Math.min(1520,Math.max(800,right-24)),120+notes.length*24,solid("#19232D"),16);
    textAt(report,ctx,"Runtime results / "+batch,16,12,740,"heading","Dark","en");
    textAt(report,ctx,"Batch completed. Inspect editable layers and visual quality in Figma Desktop.",16,48,760,"caption","Dark","en","muted");
    const lines=notes.length?notes:["Geist and Vazirmatn requested weights loaded."];
    lines.forEach((s,i)=>textAt(report,ctx,s,16,74+i*24,760,"caption","Dark","en","muted"));
    await Promise.all(ctx.pending);
    section.resize(Math.max(1000,right+48),bottom+report.height+48);
    finish(section,{state:"complete",refs});
    api.currentPage.selection=[section]; api.viewport.scrollAndZoomIntoView([section]);
    api.notify("CRM R2 "+batch+" created. Review runtime results and visual quality.");
  } catch(e) {
    finish(section,{state:"failed",refs,message:String(e)});
    api.currentPage.selection=[section]; api.viewport.scrollAndZoomIntoView([section]);
    throw Error(batch+" failed. Partial section preserved. "+String(e));
  }
}
