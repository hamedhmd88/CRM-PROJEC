import { api, Component, Container, Frame, Paint, TextStyle, Variable } from "./api";
import { loadDesignFonts } from "./design-render";
import { renderScene } from "./figma-scene";
import { color } from "./render";
import { Scene } from "./master-scene";
import { foundations42, sections, combinations, roles42, palette42, responsive42, applicationDetails42 } from "./r42-foundations";
import { componentTokens, geometry, materials, motion, primitive, reference, semantic, systemScenes, typography, visualization, toneSteps, toneFamilies, toneColor } from "./visual-spec";
import { referencePng } from "./reference.generated";
import { target } from "./reset";
import { confirmDestination, stage, native, nativeAsync, diagnostic } from "./runtime";
import { beginJournal, trackAsset, sealPartial, recoveryInventory, removeVerifiedPartial } from "./recovery";
import { confirmRecovery } from "./runtime";

const owner="crmVisualR4",state="crmVisualR4State";
let journalSection:Container|undefined;
type StyleRef={id:string;setPluginData(k:string,v:string):void};
type Extra={base64Decode?:(s:string)=>Uint8Array;createImage:(b:Uint8Array)=>{hash:string}};
function decode(s:string):Uint8Array{
 const chars="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",out:number[]=[];
 let bits=0,v=0;for(const c of s){if(c==="=")break;const n=chars.indexOf(c);if(n<0)continue;v=(v<<6)|n;bits+=6;if(bits>=8){bits-=8;out.push((v>>bits)&255);}}
 return new Uint8Array(out);
}
async function locate(){
 const found:Container[]=[];
 let foundPage:typeof api.currentPage|undefined;
 for(const page of api.root.children){await page.loadAsync();
  for(const n of page.children)if(n.type==="SECTION"&&n.getPluginData(owner)==="system"&&n.getPluginData("crmGenerationVersion")==="R4.2"){found.push(n as Container);foundPage=page;}
 }
 if(found.length>1)throw Error("Duplicate R4 sections. Inspect manually.");
 if(foundPage&&foundPage!==api.currentPage)await nativeAsync("figma.setCurrentPageAsync",()=>api.setCurrentPageAsync(foundPage!));
 return found[0];
}
function mark<T extends StyleRef>(n:T):T{
 n.setPluginData(owner,"asset");
 if(journalSection)trackAsset(journalSection,n);
 return n;
}
async function assets(fonts:Awaited<ReturnType<typeof loadDesignFonts>>){
 const collections=await api.variables.getLocalVariableCollectionsAsync();
 if(collections.some(c=>c.getPluginData(owner)==="asset"))return reuseAssets(fonts,collections);
 const orphanStyles=[...await api.getLocalPaintStylesAsync(),...await api.getLocalTextStylesAsync(),...await api.getLocalEffectStylesAsync()].filter(s=>s.getPluginData(owner)==="asset");
 if(orphanStyles.length)throw Error("Owned styles exist without their collections. Preserve and inspect them.");
 const vars:Record<string,Variable>={},bindings:Record<string,Variable>={};
 const prim=mark(native("figma.variables.createVariableCollection",()=>api.variables.createVariableCollection("CRM / Primitives")));
 for(const [name,value] of Object.entries(primitive)){
  const v=native("figma.variables.createVariable",()=>api.variables.createVariable(name,prim,"COLOR"));v.setValueForMode(prim.defaultModeId,color(value));vars[value]=v;
 }
 const semanticCollections:Record<string,ReturnType<typeof api.variables.createVariableCollection>>={};
 for(const theme of ["Light","Dark"] as const){
  const c=mark(native("figma.variables.createVariableCollection",()=>api.variables.createVariableCollection("CRM / Semantic / "+theme)));semanticCollections[theme]=c;
  const add=(name:string,value:string)=>{
   const v=native("figma.variables.createVariable",()=>api.variables.createVariable(name,c,"COLOR"));
   v.setValueForMode(c.defaultModeId,vars[value]?native("figma.variables.createVariableAlias",()=>api.variables.createVariableAlias(vars[value])):color(value));
   if(!bindings[value])bindings[value]=v;return v;
  };
  const roles:Record<string,Variable>={};
  for(const [name,value] of Object.entries(semantic[theme]))roles[name]=add(name,value);
  for(const [name,role] of Object.entries(componentTokens)){
   const v=native("figma.variables.createVariable",()=>api.variables.createVariable("component/"+name,c,"COLOR"));v.setValueForMode(c.defaultModeId,native("figma.variables.createVariableAlias",()=>api.variables.createVariableAlias(roles[role])));
  }
  for(const [name,value] of Object.entries(visualization)){
   if(typeof value!=="string")value.forEach((v,i)=>add("chart/"+name+"/"+i,v));
   else add("chart/"+name,value);
  }
 }
 const geo=mark(native("figma.variables.createVariableCollection",()=>api.variables.createVariableCollection("CRM / Geometry")));
 for(const [name,value] of Object.entries(geometry)){
  const values=Array.isArray(value)?value:[value];
  values.forEach((v,i)=>{const n=api.variables.createVariable(name+(values.length>1?"/"+i:""),geo,"FLOAT");n.setValueForMode(geo.defaultModeId,v);});
 }
 const styles:Record<string,TextStyle>={};
 const effects:Record<string,ReturnType<typeof api.createEffectStyle>>={};
 for(const lang of ["en","fa"] as const)for(const [role,[size,line,weight,tracking]] of Object.entries(typography)){
  const s=mark(native("figma.createTextStyle",()=>api.createTextStyle()));s.name="CRM / Type / "+lang+" / "+role;
  s.fontName=fonts[lang][weight as 400|500|600|700];s.fontSize=size;
  s.lineHeight={unit:"PIXELS",value:line+(lang==="fa"?2:0)};
  (s as unknown as {letterSpacing:{unit:"PIXELS";value:number}}).letterSpacing={unit:"PIXELS",value:lang==="fa"?0:tracking};
  styles[lang+"/"+role]=s;
 }
 for(const [name,value] of Object.entries(primitive)){
  const s=mark(native("figma.createPaintStyle",()=>api.createPaintStyle()));s.name="CRM / Color / "+name;s.paints=[{type:"SOLID",color:color(value)}];
 }
 for(const [name,m] of Object.entries(materials)){
  const s=mark(native("figma.createEffectStyle",()=>api.createEffectStyle()));s.name="CRM / Material / "+name;
  s.effects=[...(m.shadow?[{type:"DROP_SHADOW" as const,color:{...color(primitive.graphite),a:.20},offset:{x:0,y:6},radius:m.shadow,visible:true,blendMode:"NORMAL" as const}]:[]),...(m.blur?[{type:"BACKGROUND_BLUR" as const,blurType:"NORMAL" as const,radius:m.blur,visible:true}]:[])];
  effects[name]=s;
 }
 return {bindings,styles,effects};
}
async function getPaintIds(){
 const paints=await api.getLocalPaintStylesAsync();
 const paintIds=new Map<string,string>();
 for(const [name,value] of Object.entries(primitive)){
  const style=paints.find(s=>s.name==="CRM / Color / "+name&&s.getPluginData(owner)==="asset");
  if(style)paintIds.set(value.toUpperCase(),style.id);
 }
 return paintIds;
}
async function applyTypography(n:Container,styles:Record<string,TextStyle>,effects:Record<string,ReturnType<typeof api.createEffectStyle>>,paintIds:Map<string,string>){
 const values=Object.values(typography);
 const visit=async(node:Container)=>{
  for(const child of node.children){
   const fillable=child as unknown as {fills?:Paint[];setFillStyleIdAsync?:(id:string)=>Promise<void>};
   const fill=Array.isArray(fillable.fills)&&fillable.fills.length===1?fillable.fills[0]:undefined;
   if(child.type!=="TEXT"&&fill?.type==="SOLID"&&(fill.opacity??1)===1&&!fill.boundVariables){
    const hex="#"+[fill.color.r,fill.color.g,fill.color.b].map(n=>Math.round(n*255).toString(16).padStart(2,"0")).join("").toUpperCase();
    const id=paintIds.get(hex);
    if(id&&fillable.setFillStyleIdAsync)await nativeAsync("SceneNode.setFillStyleIdAsync",()=>fillable.setFillStyleIdAsync!(id));
   }
   if(child.type==="TEXT"){
    const t=child as unknown as {fontSize:number;name:string;setTextStyleIdAsync(id:string):Promise<void>};
    const lang=/[\u0600-\u06ff]/.test(t.name)?"fa":"en";
    const role=Object.entries(typography).find(([,v])=>v[0]===t.fontSize);
    if(role&&values.length)await nativeAsync("TextNode.setTextStyleIdAsync",()=>t.setTextStyleIdAsync(styles[lang+"/"+role[0]].id));
   }else if("children" in child){
    const frame=child as Frame;
    if(frame.name.endsWith(" / surface")&&typeof frame.setEffectStyleIdAsync==="function"){
     const blur=frame.effects?.find(e=>e.type==="BACKGROUND_BLUR");
     const key=blur&&blur.radius>=24?"liquid":blur?"frosted":"solid";
     await nativeAsync("FrameNode.setEffectStyleIdAsync",()=>frame.setEffectStyleIdAsync(effects[key].id));
    }
    await visit(child as Container);
   }
  }
 };
 await visit(n);
}
export async function buildSystem(){
 await stage("R41-010","Target verification","figma.fileKey / root page inspection",async()=>{
 if(api.editorType!=="figma")throw Error("Open a Figma Design file.");
 if(api.fileKey&&api.fileKey!==target)throw Error("Native file key mismatch. Open the authorized CRM file.");
 });
 await stage("R42-010","Historical inventory","page.loadAsync / getPluginData",async()=>{
  const history:unknown[]=[];
  for(const page of api.root.children){await page.loadAsync();for(const n of page.children)
   if(n.type==="SECTION"&&n.getPluginData(owner)==="system")history.push({id:n.id,name:n.name,version:n.getPluginData("crmGenerationVersion")||"R4.1",state:n.getPluginData(state)});
  }
  diagnostic("R42-011","Existing content",JSON.stringify(history));
 });
 const old=await stage("R41-015","Inspect existing sections","page.loadAsync / getPluginData",locate);
 if(old&&old.getPluginData(state)!=="complete"){
  await stage("R41-025","Scoped partial recovery","exportAsync / dependency inspection",async()=>{
   const inventory=await recoveryInventory(old);
   await confirmRecovery(inventory);
   await removeVerifiedPartial(old,inventory);
  });
 }else if(old){
  const present=new Set(old.children.map(n=>n.getPluginData("crmR42Foundation")));
  const missing=sections.flatMap((_,i)=>combinations.map(({theme,lang})=>i+"/"+theme+"/"+lang)).filter(id=>!present.has(id));
  if(missing.length)throw Error("Existing R4.2 has missing frames. Preserve manual edits and inspect: "+missing.join(", "));
  api.currentPage.selection=[old];api.viewport.scrollAndZoomIntoView([old]);api.notify("Existing R4.2 system preserved.");return;}
 await stage("R41-020","Destination confirmation","figma.ui.onmessage",()=>confirmDestination());
 const notes:string[]=[],fonts=await stage("R41-030","Font loading","listAvailableFontsAsync / loadFontAsync",()=>loadDesignFonts(notes));
 const right=api.currentPage.children.reduce((m,n)=>Math.max(m,n.x+n.width),0);
 const section=await stage("R41-040","Create section","figma.createSection",()=>native("figma.createSection",()=>api.createSection()));
 try{
  section.setPluginData(owner,"system");section.setPluginData("crmGenerationVersion","R4.2");section.setPluginData(state,"building");
  beginJournal(section);journalSection=section;
  section.name="CRM R4.2 / Design System Foundations";section.x=right+160;section.y=0;section.resize(2500,1000);
  const {bindings,styles,effects}=await stage("R42-050","Local assets","createVariableCollection / createVariable / create styles",async()=>{const a=await assets(fonts);await extendedAssets();return a;});

  await stage("R42-060","Reference and reconciliation","createImage / inventory",()=>{
   const ref=native("figma.createFrame",()=>api.createFrame());section.appendChild(ref);
   ref.name="VR-03 / sole reference";ref.x=24;ref.y=24;ref.resize(1194,688);
   const image=native("figma.createImage",()=>(api as unknown as Extra).createImage(decode(referencePng)));
   ref.fills=[{type:"IMAGE",imageHash:image.hash,scaleMode:"FIT"} as unknown as Paint];
   ref.setPluginData("crmReferenceSHA256",reference.sha256);
  });
  const paintIds=await getPaintIds();
  const sceneMap=foundations42();
  let row=0;
  for(let i=0;i<sections.length;i++){
   for(const [j,{theme,lang}] of combinations.entries()){
    const scene=sceneMap[i*combinations.length+j];
    await stage("R42-070",scene.name,"renderScene / text and effect styles",async()=>{
     const frame=renderScene(section,scene,fonts,24+j*1224,744+row*792,false,bindings) as Frame;
     frame.setPluginData("crmR42Foundation",i+"/"+theme+"/"+lang);
     await applyTypography(frame,styles,effects,paintIds);
    });
   }
   row++;
   if(i===15){
    for(const [j,{theme,lang}] of combinations.entries()){
     const frame=renderScene(section,applicationDetails42(theme,lang),fonts,24+j*1224,744+row*792,false,bindings) as Frame;
     frame.setPluginData("crmR42Foundation","applications/"+theme+"/"+lang);
     await applyTypography(frame,styles,effects,paintIds);
    }
    row++;
   }
   if(i===5){
    for(const width of [390,820,1024]){
     for(const [j,{theme,lang}] of combinations.entries()){
      const frame=renderScene(section,responsive42(width,theme,lang),fonts,24+j*1224,744+row*792,false,bindings) as Frame;
      frame.setPluginData("crmR42Foundation","responsive/"+width+"/"+theme+"/"+lang);
     }
     row++;
    }
   }
   if(i===2){
    for(const [j,{theme,lang}] of combinations.entries()){
     const frame=renderScene(section,palette42(theme,lang),fonts,24+j*1224,744+row*792,false,bindings) as Frame;
     frame.setPluginData("crmR42Foundation","palette/"+theme+"/"+lang);
    }
    row++;
   }
  }
  await stage("R42-080","Representative reusable component","createComponent / createInstance / addComponentProperty",()=>{
   const sample=native("figma.createComponent",()=>api.createComponent());section.appendChild(sample);
   sample.name="State=Default";sample.x=24;sample.y=744+row*792;sample.resize(200,44);
   sample.fills=[{type:"SOLID",color:color(semantic.Dark.primary)}];sample.cornerRadius=12;
   sample.layoutMode="HORIZONTAL";sample.primaryAxisSizingMode="FIXED";sample.paddingLeft=16;sample.paddingTop=8;
   const label=native("figma.createText",()=>api.createText());sample.appendChild(label);
   label.fontName=fonts.en[600];label.characters="Review details";label.fills=[{type:"SOLID",color:color(semantic.Dark.onPrimary)}];
   const prop=sample.addComponentProperty("Label","TEXT","Review details");label.componentPropertyReferences={characters:prop};
   const focused=native("figma.createComponent",()=>api.createComponent());section.appendChild(focused);
   focused.name="State=Focus";focused.resize(200,44);focused.fills=sample.fills;focused.strokes=[{type:"SOLID",color:color(semantic.Dark.focus)}];focused.strokeWeight=2;
   const set=native("figma.combineAsVariants",()=>api.combineAsVariants([sample,focused],section));set.name="CRM R4.2 / Feedback action";
   const instance=native("ComponentNode.createInstance",()=>sample.createInstance());section.appendChild(instance);
   instance.x=300;instance.y=744+row*792;
   return instance;
  });
  await stage("R42-090","Motion example","FrameNode.setReactionsAsync",async()=>{
   const frames=["Default","Expanded"].map((name,i)=>{
    const n=native("figma.createFrame",()=>api.createFrame());section.appendChild(n);n.name="Motion / "+name;
    n.x=620+i*220;n.y=744+row*792;n.resize(200,80);n.fills=[{type:"SOLID",color:color(semantic.Dark.surface)}];
    const t=native("figma.createText",()=>api.createText());n.appendChild(t);t.fontName=fonts.en[500];t.characters=name;t.x=12;t.y=12;return n;
   });
   for(let i=0;i<2;i++){
    const f=frames[i] as unknown as {setReactionsAsync?:(r:unknown[])=>Promise<void>};
    if(!f.setReactionsAsync){notes.push("Prototype linking unavailable; static motion states retained.");continue;}
    try{
     const transition={type:"DISSOLVE",duration:.18,easing:{type:"CUSTOM_CUBIC_BEZIER",easingFunctionCubicBezier:{x1:.2,y1:0,x2:0,y2:1}}};
     await nativeAsync("FrameNode.setReactionsAsync",()=>f.setReactionsAsync!([{trigger:{type:"ON_CLICK"},actions:[{type:"NODE",destinationId:frames[1-i].id,navigation:"NAVIGATE",transition}]}]));
    }
    catch(e){notes.push("Prototype linking failed: "+String(e));}
   }
  });
  section.setPluginData("crmVisualR4RuntimeNotes",notes.join("\n"));
  const finalHeight=744+(row+1)*792;
  await stage("R41-100","Finalize section","resize / setPluginData / viewport.scrollAndZoomIntoView",()=>{
  section.resize(4908,finalHeight);section.setPluginData(state,"complete");
  api.currentPage.selection=[section];api.viewport.scrollAndZoomIntoView([section]);
  });
  api.notify("R4 foundation prepared. Review native rendering. "+notes.join(" "),{error:false,timeout:10000});
 }catch(e){
  try{section.setPluginData(state,"partial");await sealPartial(section);}
  catch(error){console.error("R4.1 could not mark partial section",section.id,error);}
  api.currentPage.selection=[section];
  throw e;
 }finally{journalSection=undefined;}
}
export async function validateSystem(){
 const section=await locate();if(!section)throw Error("R4 system not found.");
 const collections=await api.variables.getLocalVariableCollectionsAsync();
 const counts:Record<string,number>={},fonts=new Set<string>();
 const metrics={autoLayout:0,boundPaints:0,textStyles:0,effectStyles:0,prototypeLinks:0};
 type InspectNode={type:string;name:string;children?:readonly unknown[];layoutMode?:unknown;fills?:unknown;strokes?:unknown;fontName?:unknown;textStyleId?:unknown;effectStyleId?:unknown;reactions?:unknown};
 function visit(raw:unknown){
  const n=raw as InspectNode;counts[n.type]=(counts[n.type]||0)+1;
  try{
   if(n.layoutMode==="HORIZONTAL"||n.layoutMode==="VERTICAL")metrics.autoLayout++;
   if([n.fills,n.strokes].some(v=>JSON.stringify(v||"").includes("VARIABLE_ALIAS")))metrics.boundPaints++;
   if(typeof n.textStyleId==="string"&&n.textStyleId)metrics.textStyles++;
   if(typeof n.effectStyleId==="string"&&n.effectStyleId)metrics.effectStyles++;
   if(Array.isArray(n.reactions))metrics.prototypeLinks+=n.reactions.length;
   if(n.type==="TEXT"&&n.fontName&&typeof n.fontName==="object")fonts.add(JSON.stringify(n.fontName));
  }catch{/* Mixed or unavailable properties remain subject to manual review. */}
  for(const child of n.children||[])visit(child);
 }
 visit(section);
 const owned=collections.filter(c=>c.getPluginData(owner)==="asset").map(c=>c.name);
 const warnings:string[]=[];
 const assetAudit=await auditExtendedAssets(warnings);
 if(section.getPluginData(state)!=="complete")warnings.push("Section is incomplete.");
 if(owned.length!==7)warnings.push("Expected seven owned collections including R4.2 extensions.");
 const foundationIds=new Set(section.children.map(n=>n.getPluginData("crmR42Foundation")).filter(Boolean));
 const missing=sections.flatMap((_,i)=>combinations.map(({theme,lang})=>i+"/"+theme+"/"+lang)).filter(id=>!foundationIds.has(id));
 if(missing.length)warnings.push("Missing foundation frames: "+missing.join(", "));
 if(!metrics.boundPaints)warnings.push("No bound paints detected.");
 if(!metrics.autoLayout||!counts.COMPONENT_SET||!counts.INSTANCE)warnings.push("Review component and Auto Layout coverage.");
 if(!metrics.prototypeLinks)warnings.push("No prototype links detected.");
 const report={version:"R4.2",foundationFrames:foundationIds.size,missing,assetAudit, state:section.getPluginData(state),counts,metrics,collections:owned,fonts:[...fonts].map(f=>JSON.parse(f)),runtimeNotes:section.getPluginData("crmVisualR4RuntimeNotes"),warnings,manualReview:"Inspect rendered layers, effects, font shaping, contrast and prototype playback."};
 const json=JSON.stringify(report,null,2);
 const escaped=json.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
 const ui=api as unknown as {showUI:(html:string,opts:{width:number;height:number})=>void;ui:{onmessage:(m:unknown)=>void}};
 const html='<!doctype html><meta charset="utf-8"><style>body{font:13px system-ui;margin:16px}pre{white-space:pre-wrap;overflow:auto;max-height:380px}button{padding:8px;margin-right:8px}</style><h2>CRM native validation</h2><pre id="report">'+escaped+'</pre><button id="save">Export report</button><button id="close">Close</button><script>document.getElementById("save").onclick=()=>{const u=URL.createObjectURL(new Blob([document.getElementById("report").textContent],{type:"application/json"})),a=document.createElement("a");a.href=u;a.download="crm-native-validation.json";a.click();URL.revokeObjectURL(u)};document.getElementById("close").onclick=()=>parent.postMessage({pluginMessage:{close:true}},"*");</script>';
 ui.showUI(html,{width:480,height:550});ui.ui.onmessage=()=>api.closePlugin();
}

type InspectVariable={id:string;name:string;valuesByMode:Record<string,unknown>;resolvedType:string;scopes?:string[]};
type InspectCollection={id:string;name:string;defaultModeId:string;variableIds:string[];getPluginData(k:string):string};
async function reuseAssets(fonts:Awaited<ReturnType<typeof loadDesignFonts>>, raw:unknown[]){
 const collections=raw as InspectCollection[];
 const owned=collections.filter(c=>c.getPluginData(owner)==="asset");
 const expected=["CRM / Primitives","CRM / Semantic / Light","CRM / Semantic / Dark","CRM / Geometry"];
 if(owned.length!==4||expected.some(n=>owned.filter(c=>c.name===n).length!==1))
  throw Error("Existing owned collections are incomplete or ambiguous. Preserve and inspect them.");
 const variables=await (api.variables.getLocalVariablesAsync as unknown as ()=>Promise<InspectVariable[]>)();
 const byId=new Map(variables.map(v=>[v.id,v]));
 function value(id:string,seen=new Set<string>()):unknown{
  if(seen.has(id))throw Error("Variable alias cycle.");seen.add(id);
  const c=owned.find(c=>c.variableIds.includes(id)),v=byId.get(id);
  if(!c||!v)throw Error("Missing owned variable "+id);
  const a=v.valuesByMode[c.defaultModeId] as {type?:string;id?:string}|undefined;
  return a?.type==="VARIABLE_ALIAS"&&a.id?value(a.id,seen):a;
 }
 function check(c:InspectCollection,name:string,expectedValue:string|number){
  const v=c.variableIds.map(id=>byId.get(id)).find(v=>v?.name===name);
  if(!v)throw Error("Missing existing variable "+c.name+" / "+name);
  const actual=value(v.id);
  if(typeof expectedValue==="number"){
   if(actual!==expectedValue)throw Error("Changed variable "+name);
  }else{
   const rgb=actual as {r:number;g:number;b:number},want=color(expectedValue);
   if(!rgb||["r","g","b"].some(k=>Math.abs(rgb[k as keyof typeof rgb]-want[k as keyof typeof want])>0.004))
    throw Error("Changed variable "+name);
  }
  return v;
 }
 const prim=owned.find(c=>c.name===expected[0])!;
 for(const [k,v] of Object.entries(primitive))check(prim,k,v);
 const bindings:Record<string,Variable>={};
 for(const theme of ["Light","Dark"] as const){
  const c=owned.find(c=>c.name==="CRM / Semantic / "+theme)!;
  for(const [k,v] of Object.entries(semantic[theme])){
   const variable=check(c,k,v);if(!bindings[v])bindings[v]=variable as unknown as Variable;
  }
  for(const [k,role] of Object.entries(componentTokens))check(c,"component/"+k,semantic[theme][role]);
  for(const [k,v] of Object.entries(visualization)){
   if(typeof v==="string")check(c,"chart/"+k,v);
   else v.forEach((v,i)=>check(c,"chart/"+k+"/"+i,v));
  }
 }
 const geo=owned.find(c=>c.name==="CRM / Geometry")!;
 for(const [k,v] of Object.entries(geometry)){
  const a=Array.isArray(v)?v:[v];a.forEach((n,i)=>check(geo,k+(a.length>1?"/"+i:""),n));
 }
 const textStyles=await api.getLocalTextStylesAsync(),effectStyles=await api.getLocalEffectStylesAsync(),paintStyles=await api.getLocalPaintStylesAsync();
 for(const [name,value] of Object.entries(primitive)){
  const style=paintStyles.find(s=>s.name==="CRM / Color / "+name&&s.getPluginData(owner)==="asset");
  const paint=style?.paints[0],want=color(value);
  if(!style||style.paints.length!==1||paint?.type!=="SOLID"||(paint.opacity??1)!==1||
   ["r","g","b"].some(k=>Math.abs(paint.color[k as keyof typeof want]-want[k as keyof typeof want])>0.004))
   throw Error("Existing paint style differs: "+name);
 }
 const styles:Record<string,TextStyle>={},effects:Record<string,ReturnType<typeof api.createEffectStyle>>={};
 for(const lang of ["en","fa"] as const)for(const [role,[size,line,weight]] of Object.entries(typography)){
  const n=textStyles.find(s=>s.name==="CRM / Type / "+lang+" / "+role&&s.getPluginData(owner)==="asset");
  const f=fonts[lang][weight as 400|500|600|700];
  if(!n||n.fontSize!==size||n.lineHeight.value!==line+(lang==="fa"?2:0)||n.fontName.family!==f.family||n.fontName.style!==f.style)
   throw Error("Existing text style differs: "+lang+"/"+role);
  styles[lang+"/"+role]=n;
 }
 for(const name of Object.keys(materials)){
  const e=effectStyles.find(s=>s.name==="CRM / Material / "+name&&s.getPluginData(owner)==="asset");
  if(!e)throw Error("Missing existing effect style "+name);
  const m=materials[name as keyof typeof materials];
  const shadow=e.effects.find(x=>x.type==="DROP_SHADOW"),blur=e.effects.find(x=>x.type==="BACKGROUND_BLUR");
  if((m.shadow?shadow?.radius!==m.shadow:!!shadow)||(m.blur?blur?.radius!==m.blur:!!blur))throw Error("Existing effect style differs: "+name);
  effects[name]=e;
 }
 return {bindings,styles,effects};
}

async function extendedAssets(){
 const collections=await api.variables.getLocalVariableCollectionsAsync() as unknown as InspectCollection[];
 if(collections.some(c=>c.name.startsWith("CRM R4.2 /")&&c.getPluginData(owner)==="asset"))
  throw Error("R4.2 assets already exist. Preserve and inspect their ownership.");
 const vars=await (api.variables.getLocalVariablesAsync as unknown as ()=>Promise<InspectVariable[]>)();
 const tonal=mark(native("figma.variables.createVariableCollection",()=>api.variables.createVariableCollection("CRM R4.2 / Tonal scales")));
 const transparent=api.variables.createVariable("transparent",tonal,"COLOR");
 transparent.setValueForMode(tonal.defaultModeId,{r:0,g:0,b:0,a:0});
  (transparent as unknown as {scopes:string[]}).scopes=["ALL_FILLS","STROKE_COLOR"];
 for(const [family,base] of Object.entries(toneFamilies))for(const step of toneSteps){
  const v=native("figma.variables.createVariable",()=>api.variables.createVariable(family+"/"+step,tonal,"COLOR"));
  v.setValueForMode(tonal.defaultModeId,color(toneColor(base,step)));
  (v as unknown as {scopes:string[]}).scopes=["ALL_FILLS","STROKE_COLOR"];
 }
 for(const theme of ["Light","Dark"] as const){
  const source=collections.find(c=>c.name==="CRM / Semantic / "+theme&&c.getPluginData(owner)==="asset");
  if(!source)throw Error("Missing semantic collection "+theme);
  const c=mark(native("figma.variables.createVariableCollection",()=>api.variables.createVariableCollection("CRM R4.2 / Semantic / "+theme)));
  for(const [name,role] of Object.entries(roles42)){
   const existing=vars.find(v=>source.variableIds.includes(v.id)&&v.name===role);
   if(!existing)throw Error("Missing semantic role "+theme+"/"+role);
   const v=native("figma.variables.createVariable",()=>api.variables.createVariable(name,c,"COLOR"));
   v.setValueForMode(c.defaultModeId,native("figma.variables.createVariableAlias",()=>api.variables.createVariableAlias(existing as unknown as Variable)));
   (v as unknown as {scopes:string[]}).scopes=["ALL_FILLS","STROKE_COLOR"];
  }
 }
}

async function auditExtendedAssets(warnings:string[]){
 const collections=await api.variables.getLocalVariableCollectionsAsync() as unknown as InspectCollection[];
 const vars=await (api.variables.getLocalVariablesAsync as unknown as ()=>Promise<InspectVariable[]>)();
 const report:{name:string;variables:number;modeCount:number;scopes:string[]}[]=[];
 for(const name of ["CRM R4.2 / Tonal scales","CRM R4.2 / Semantic / Light","CRM R4.2 / Semantic / Dark"]){
  const c=collections.find(c=>c.name===name&&c.getPluginData(owner)==="asset");
  if(!c){warnings.push("Missing collection "+name);continue;}
  const modes=(c as unknown as {modes:{modeId:string}[]}).modes;
  const members=c.variableIds.map(id=>vars.find(v=>v.id===id)).filter((v):v is InspectVariable=>!!v);
  const scopes=new Set<string>();
  if(modes.length!==1)warnings.push("Unexpected mode count "+name);
  if(members.length!==c.variableIds.length)warnings.push("Missing variables in "+name);
  const expected=name.includes("Tonal")?["transparent",...Object.entries(toneFamilies).flatMap(([k])=>toneSteps.map(step=>k+"/"+step))]:Object.keys(roles42);
  for(const key of expected)if(!members.some(v=>v.name===key))warnings.push("Missing variable "+name+" / "+key);
  if(members.length!==expected.length)warnings.push("Unexpected variable count "+name);
  for(const v of members){
   for(const scope of v.scopes??[])scopes.add(scope);
   if(v.resolvedType!=="COLOR")warnings.push("Unexpected type "+v.name);
   const val=v.valuesByMode[c.defaultModeId] as {type?:string;id?:string}|undefined;
   if(name.includes("Semantic")){
    const theme=name.endsWith("Light")?"Light":"Dark";
    const source=collections.find(x=>x.name==="CRM / Semantic / "+theme&&x.getPluginData(owner)==="asset");
    const role=roles42[v.name];
    const target=source?.variableIds.map(id=>vars.find(x=>x.id===id)).find(x=>x?.name===role);
    if(val?.type!=="VARIABLE_ALIAS"||!target||val.id!==target.id)warnings.push("Invalid semantic alias "+name+" / "+v.name);
   }
  }
  report.push({name,variables:members.length,modeCount:modes.length,scopes:[...scopes]});
 }
 return report;
}
