import { api, Component, Container, Frame, Variable } from "./api";
import { target } from "./reset";
import { catalog } from "./catalog.generated";
import { foundationsScene, patternScene, specimen, templateScene } from "./catalog-scenes";
import { loadDesignFonts, Fonts } from "./design-render";
import { renderScene } from "./figma-scene";
import { contacts, feedback } from "./master-extras";
import { ink, master, Scene, sceneBuilder } from "./master-scene";
import { productPage } from "./product-scenes";
import { color } from "./render";
import { geometry } from "./tokens";

const key="crmRecoveryR3", sceneKey="crmRecoveryR3Scene", stateKey="crmRecoveryR3State";
const groups=Array.from({length:6},(_,i)=>catalog.pages.slice(i*6,i*6+6));
const base=["foundations","master","components","patterns","templates",...groups.map((_,i)=>"pages-"+(i+1)),"prototypes","handoff"];
export const recoveryCommands=[...base,...groups.map((_,i)=>"variants-"+(i+1))];
type Entry={id:string;scene:()=>Scene;component?:boolean;states?:string[]};
type Section=Container;
function entries(batch:string):Entry[] {
  if(batch==="master"){
    const e:Entry[]=[];
    for(const t of ["Light","Dark"] as const)for(const l of ["en","fa"] as const){
      e.push({id:"dashboard/"+t+"/"+l,scene:()=>master(t,l)});
      e.push({id:"contacts/"+t+"/"+l,scene:()=>contacts(t,l)});
      e.push({id:"feedback/"+t+"/"+l,scene:()=>feedback(t,l)});
    }
    for(const [w,t,l] of [[834,"Light","en"],[390,"Dark","fa"],[320,"Light","fa"]] as const)
      e.push({id:"responsive/"+w,scene:()=>master(t,l,w)});
    return e;
  }
  if(batch==="foundations")return [{id:"foundations",scene:foundationsScene}];
  if(batch==="components")return catalog.components.filter(c=>!/excluded|deferred|rejected/i.test(c.status)).map(c=>({
    id:c.id,scene:()=>specimen(c.id,c.name),component:true,
    states:/button|input|select|switch|checkbox|radio|toggle/i.test(c.name)?["Default","Focus","Disabled"]:["Default"]
  }));
  if(batch==="patterns")return catalog.patterns.map(p=>({id:p.id,scene:()=>patternScene(p.id,p.name)}));
  if(batch==="templates")return catalog.templates.map(p=>({id:p.id,scene:()=>templateScene(p.id,p.name)}));
  if(batch.startsWith("pages-")){
    const g=groups[Number(batch.slice(6))-1];if(!g)throw Error("Unknown page group");
    return g.map(p=>({id:p.id,scene:()=>p.id==="PAGE-002"?master("Dark","en"):p.id==="PAGE-003"?contacts("Dark","en"):productPage(p,"Dark","en")}));
  }
  if(batch.startsWith("variants-")){
    const g=groups[Number(batch.slice(9))-1];if(!g)throw Error("Unknown variant group");
    const e:Entry[]=[];
    for(const p of g)for(const w of [1440,834,390])for(const t of ["Light","Dark"] as const)for(const l of ["en","fa"] as const){
      if(w===1440&&t==="Dark"&&l==="en")continue;
      e.push({id:p.id+"/"+w+"/"+t+"/"+l,scene:()=>p.id==="PAGE-002"?master(t,l,w):p.id==="PAGE-003"?contacts(t,l,w):productPage(p,t,l,w)});
    }
    return e;
  }
  if(batch==="prototypes")return [0,1].map(i=>({id:"prototype/"+i,scene:()=>prototypeScene(i)}));
  if(batch==="handoff")return [{id:"coverage",scene:coverage}];
  throw Error("Unknown recovery batch "+batch);
}
function prototypeScene(step:number):Scene {
  const b=sceneBuilder("CRM R3 / Filter interaction / "+step,640,360),{rect,text}=b,c=ink.Dark;
  rect("Canvas",0,0,640,360,c.bg,0,c.card);
  rect("Surface",24,24,592,312,c.surface,18,c.card,c.edge,1,true);
  text(step?"Advanced filters":"Contacts",44,42,540,24,c.text,700);
  text(step?"Select status and owner, then return to the list.":"Open the advanced filter controls.",44,88,540,15,c.muted);
  if(step)for(const [i,v] of ["Status · Active","Owner · Sales team","Date range · June 2026"].entries()){
    rect("Filter field",44,124+i*46,552,38,c.nav,8,undefined,c.edge);
    text(v,56,131+i*46,520,14,c.text,600);
  }
  rect("Prototype action",44,270,180,40,c.emerald,10);
  text(step?"Apply and return":"Open filters",52,278,164,14,c.onPrimary,700,"en","center");
  text("Click the frame to navigate",252,279,320,13,c.muted);
  return b.s;
}
function coverage():Scene {
  const b=sceneBuilder("CRM R3 / Coverage and handoff",1440,1640),{rect,text}=b,c=ink.Dark;
  rect("Canvas",0,0,1440,1640,c.bg,0,c.card);
  text("Developer handoff / coverage",24,16,1300,24,c.text,700);
  text("Base = Dark / EN / Desktop. Other cells are generatable through Variants 1–6. Native execution and visual approval remain pending.",24,58,1390,13,c.muted);
  text("Page · Template · Module",24,100,460,14,c.text,700);
  const variants=["D EN L","D FA L","D EN D","D FA D","T EN L","T FA L","T EN D","T FA D","M EN L","M FA L","M EN D","M FA D"];
  variants.forEach((v,i)=>text(v,450+i*80,100,78,11,c.muted,600));
  catalog.pages.forEach((p,i)=>{
    const y=132+i*36;
    rect("Row",20,y,1400,34,i%2?c.nav:c.surface,4);
    text(p.id+" · "+p.name+" · "+p.template+" · "+p.module,26,y+6,420,12,c.text,500);
    variants.forEach((_,j)=>text(j===2?"Base":"Planned",450+j*80,y+7,76,11,j===2?c.emerald:c.muted,500));
  });
  text("D Desktop 1440 · T Tablet 834 · M Mobile 390 · Narrow 320 master sample",24,1464,1380,13,c.muted);
  text("Historical review · R4 uses VR-03 only. Check contrast, RTL, clipping, chart integrity and editability.",24,1500,1380,14,c.text,600);
  text("System theme follows the OS until an explicit preference is saved. Reduced motion uses immediate state changes.",24,1536,1380,13,c.muted);
  text("Component and pattern identifiers follow the project inventories. All new visual values remain proposed.",24,1572,1380,13,c.muted);
  return b.s;
}
async function locate():Promise<Map<string,{page:typeof api.currentPage;node:Section}>> {
  const found=new Map<string,{page:typeof api.currentPage;node:Section}>();
  for(const page of api.root.children){await page.loadAsync();
    for(const n of page.children){const batch=n.getPluginData(key);if(!batch)continue;
      if(found.has(batch))throw Error("Duplicate R3 batch "+batch);
      found.set(batch,{page,node:n as Section});
    }
  }return found;
}
async function assets(fonts:Fonts,section:Section):Promise<Record<string,Variable>> {
  const existing=await api.variables.getLocalVariableCollectionsAsync();
  if(existing.some(c=>c.getPluginData(key)==="assets"))throw Error("R3 assets already exist. Inspect partial assets before recovery.");
  const primitive=api.variables.createVariableCollection("CRM R3 / Primitives");primitive.setPluginData(key,"assets");
  const refs:Record<string,Variable>={},bindings:Record<string,Variable>={};
  for(const theme of ["Light","Dark"] as const)for(const value of Object.values(ink[theme])){
    if(refs[value])continue;
    const v=api.variables.createVariable(value.slice(1),primitive,"COLOR");
    v.setValueForMode(primitive.defaultModeId,color(value));refs[value]=v;
  }
  for(const theme of ["Light","Dark"] as const){
    const c=api.variables.createVariableCollection("CRM R3 / Semantic / "+theme);c.setPluginData(key,"assets");
    for(const [name,value] of Object.entries(ink[theme])){
      const v=api.variables.createVariable(name,c,"COLOR");v.setValueForMode(c.defaultModeId,api.variables.createVariableAlias(refs[value]));if(!bindings[value])bindings[value]=v;
    }
  }
  const geo=api.variables.createVariableCollection("CRM R3 / Geometry");geo.setPluginData(key,"assets");
  for(const [name,value] of Object.entries(geometry)){const v=api.variables.createVariable(name,geo,"FLOAT");v.setValueForMode(geo.defaultModeId,value);}
  const styles:Record<string,string>={};
  for(const lang of ["en","fa"] as const)for(const [role,[size,line,weight]] of Object.entries({Display:[40,48,700],Page:[32,40,600],Heading:[20,28,600],Body:[16,24,400],Label:[14,20,500],Caption:[12,16,400],Metric:[32,40,600],Chart:[12,16,500],Button:[14,20,600],Input:[14,20,400],Error:[12,16,500],Table:[14,20,400]})){
    const s=api.createTextStyle();s.name="CRM R3 / "+lang+" / "+role;s.setPluginData(key,"assets");
    s.fontName=fonts[lang][weight as 400|500|600|700];s.fontSize=size;s.lineHeight={unit:"PIXELS",value:line+(lang==="fa"?2:0)};
    styles[lang+"/"+role]=s.id;
  }
  for(const [theme,p] of Object.entries(ink))for(const role of ["surface","emerald","violet","teal"] as const){
    const s=api.createPaintStyle();s.name="CRM R3 / "+theme+" / "+role;s.paints=[{type:"SOLID",color:color(p[role])}];s.setPluginData(key,"assets");
  }
  const effect=api.createEffectStyle();effect.name="CRM R3 / Surface elevation";
  effect.effects=[{type:"DROP_SHADOW",color:{...color("#07111F"),a:.20},offset:{x:0,y:6},radius:12,visible:true,blendMode:"NORMAL"}];
  section.setPluginData("crmR3Styles",JSON.stringify(styles));
  section.setPluginData("crmR3Bindings",JSON.stringify(Object.fromEntries(Object.entries(bindings).map(([v,n])=>[v,n.id]))));
  return bindings;
}
async function recoverBindings(section:Section):Promise<Record<string,Variable>> {
  const ids=JSON.parse(section.getPluginData("crmR3Bindings")||"{}") as Record<string,string>;
  const out:Record<string,Variable>={};
  for(const [value,id] of Object.entries(ids)){const v=await api.variables.getVariableByIdAsync(id);if(!v)throw Error("Missing R3 variable "+id);out[value]=v;}
  return out;
}
async function runBatch(batch:string,found:Awaited<ReturnType<typeof locate>>,fonts:Fonts,bindings:Record<string,Variable>,registry:Record<string,Component>):Promise<Record<string,Variable>> {
  const existing=found.get(batch);
  if(existing?.node.getPluginData(stateKey)==="complete")return bindings;
  let section:Section;
  if(existing){section=existing.node;await api.setCurrentPageAsync(existing.page);}
  else{
    const right=api.currentPage.children.reduce((m,n)=>Math.max(m,n.x+n.width),0);
    section=api.createSection();section.name="CRM R3 / "+batch;section.x=right+160;section.y=0;section.resize(1600,1000);
    section.setPluginData(key,batch);section.setPluginData(stateKey,"building");
    found.set(batch,{page:api.currentPage,node:section});
  }
  try{
    if(batch==="foundations"){
      if(section.getPluginData("crmR3Bindings"))bindings=await recoverBindings(section);
      else bindings=await assets(fonts,section);
    }
    const list=entries(batch);
    let x=24,y=64,rowH=0,right=0;const cols=batch==="master"?2:batch==="components"?5:batch==="patterns"||batch==="templates"?3:2;
    const old=new Map(section.children.filter(n=>n.getPluginData(sceneKey)).map(n=>[n.getPluginData(sceneKey),n]));
    const created:Record<string,Frame>={};
    for(let i=0;i<list.length;i++){
      const e=list[i],scene=e.scene(),states=e.states??["Default"];
      const w=e.component?300:scene.width,h=e.component?scene.height*states.length+12*(states.length-1):scene.height;
      if(i%cols===0&&i>0){x=24;y+=rowH+32;rowH=0;}
      const prior=old.get(e.id);
      if(prior&&prior.getPluginData(stateKey)!=="complete")throw Error("Incomplete scene "+e.id+". Inspect the preserved scene before recovery.");
      if(!prior){
        const group=api.createFrame();section.appendChild(group);group.name=e.id+" / "+scene.name;group.x=x;group.y=y;
        created[e.id]=group;
        group.resize(w,h);group.fills=[];group.setPluginData(sceneKey,e.id);group.setPluginData(stateKey,"building");
        if(e.component){
          const comps=[];
          for(const [j,state] of states.entries()){
            const spec=specimen(e.id,scene.name.split(" / ")[1]??scene.name,state);
            const c=renderScene(group,spec,fonts,0,j*(scene.height+12),true,bindings) as Component;
            c.name="State="+state;comps.push(c);
          }
          if(comps.length>1){const set=api.combineAsVariants(comps,group);set.name=e.id+" / "+scene.name;set.x=0;set.y=0;}
        }else renderScene(group,scene,fonts,0,0,false,bindings,registry);
        section.setPluginData("crmR3Reusable",JSON.stringify(Object.fromEntries(Object.entries(registry).map(([k,v])=>[k,v.id]))));
        group.setPluginData(stateKey,"complete");
      }
      x+=w+32;right=Math.max(right,x);rowH=Math.max(rowH,h);
      if(i%8===7)await api.getNodeByIdAsync(section.id);
    }
    if(batch==="prototypes"&&created["prototype/0"]&&created["prototype/1"]){
      type Linkable={setReactionsAsync?:(reactions:unknown[])=>Promise<void>};
      const a=created["prototype/0"] as unknown as Linkable,b=created["prototype/1"] as unknown as Linkable;
      try{
        if(!a.setReactionsAsync||!b.setReactionsAsync)throw Error("Prototype API unavailable");
        await a.setReactionsAsync([{trigger:{type:"ON_CLICK"},actions:[{type:"NODE",destinationId:created["prototype/1"].id,navigation:"NAVIGATE",transition:null}]}]);
        await b.setReactionsAsync([{trigger:{type:"ON_CLICK"},actions:[{type:"BACK"}]}]);
        section.setPluginData("crmR3Prototype","linked");
      }catch(e){section.setPluginData("crmR3Prototype","unverified: "+String(e));}
    }
    section.resize(Math.max(1000,right+24),y+rowH+48);section.setPluginData(stateKey,"complete");
    api.currentPage.selection=[section];api.viewport.scrollAndZoomIntoView([section]);
    return bindings;
  }catch(e){section.setPluginData(stateKey,"partial");api.currentPage.selection=[section];throw Error(batch+" stopped. Preserved partial work. "+String(e));}
}
export async function runRecovery(scope?:string):Promise<void> {
  if(api.editorType!=="figma")throw Error("Open a Figma Design file.");
  if(api.fileKey&&api.fileKey!==target)throw Error("Open the authorized CRM design file.");
  const notes:string[]=[],fonts=await loadDesignFonts(notes),found=await locate();
  let bindings:Record<string,Variable>={};
  const registry:Record<string,Component>={};
  for(const item of found.values()){
    const ids=JSON.parse(item.node.getPluginData("crmR3Reusable")||"{}") as Record<string,string>;
    for(const [k,id] of Object.entries(ids)){if(registry[k])continue;const n=await api.getNodeByIdAsync(id);
      if(!n||n.type!=="COMPONENT")throw Error("Missing reusable component "+k);registry[k]=n as Component;}
  }
  const batches=scope?(scope==="foundations"?[scope]:[...new Set(["foundations","master",scope])]):base;
  for(const batch of batches){
    if(batch==="foundations"&&found.has(batch)&&found.get(batch)!.node.getPluginData(stateKey)==="complete")
      bindings=await recoverBindings(found.get(batch)!.node);
    bindings=await runBatch(batch,found,fonts,bindings,registry);
    if(batch==="prototypes"){const status=found.get(batch)?.node.getPluginData("crmR3Prototype");
      if(status!=="linked")notes.push("Prototype link needs review: "+(status||"unverified"));}
  }
  api.notify("CRM R3 batches prepared. Review native output and export evidence. "+notes.join(" "));
}
