import { api } from "./api";
export const target="jDOTB1oPmDsmkWKxMXCGVn";
type Obj=Record<string,unknown>;
type Item={id:string;name:string;type:string;page:string;children:number;reason:string;descendants?:{id:string;name:string;type:string}[]};
type RuntimeNode={id:string;name:string;type:string;children?:RuntimeNode[];getPluginData(k:string):string;remove():void;
 getStyledTextSegments?:(fields:string[])=>unknown[];[k:string]:unknown};
type LocalAsset={id:string;name:string;getPluginData(k:string):string;remove():void;variableIds?:string[];valuesByMode?:unknown};
type Extended={showUI:(html:string,opts:{width:number;height:number})=>void;ui:{onmessage:(m:Obj)=>void;postMessage:(m:unknown)=>void};
 variables:{getLocalVariablesAsync:()=>Promise<LocalAsset[]>;getLocalVariableCollectionsAsync:()=>Promise<LocalAsset[]>}};
const ext=api as unknown as Extended;
const safeData=(n:RuntimeNode,k:string)=>{try{return n.getPluginData(k)}catch{return ""}};
const keys=["fills","strokes","effects","boundVariables","fillStyleId","strokeStyleId","textStyleId","effectStyleId","gridStyleId","componentProperties"];
async function inspect(){
 const owned:Item[]=[],unverified:Item[]=[],nodes=new Map<string,RuntimeNode>(),externalRefs=new Set<string>();
 let complete=true;
 const walk=(n:RuntimeNode,inOwned:boolean)=>{
  if(!inOwned){
   for(const k of keys)try{
    const v=n[k];if(typeof v==="symbol")complete=false;else if(typeof v==="string")externalRefs.add(v);
    else if(v&&typeof v==="object")for(const m of JSON.stringify(v).match(/(?:VariableID:|S:)[\w:/;-]+/g)||[])externalRefs.add(m);
   }catch{complete=false;}
   if(n.type==="TEXT")try{
    const segments=n.getStyledTextSegments?.(["textStyleId","fillStyleId","fills"]);
    if(segments)for(const m of JSON.stringify(segments).match(/(?:VariableID:|S:)[\w:/;-]+/g)||[])externalRefs.add(m);
   }catch{complete=false;}
   if(n.type==="INSTANCE")try{
    const main=typeof n.getMainComponentAsync==="function"?awaitableMain(n):null;
    if(main)pending.push(main.then(id=>{if(id)externalRefs.add(id)}).catch(()=>{complete=false;}));
    else complete=false;
   }catch{complete=false;}
  }
  for(const child of n.children||[])walk(child,inOwned);
 };
 const pending:Promise<void>[]=[];
 function awaitableMain(n:RuntimeNode):Promise<string|null>{
  return (n.getMainComponentAsync as ()=>Promise<{id:string}|null>).call(n).then(m=>{if(m)externalRefs.add(m.id);return m?.id??null});
 }
 // Resolve external instances before deciding which assets are safe to remove.
 const collect=(n:RuntimeNode)=>{if(n.type==="INSTANCE"&&typeof n.getMainComponentAsync==="function")
  pending.push(awaitableMain(n).then(()=>{}).catch(()=>{complete=false;}));
  for(const c of n.children||[])collect(c);
 };
 for(const page of api.root.children){await page.loadAsync();
  for(const raw of page.children){const n=raw as unknown as RuntimeNode;
   const marker=safeData(n,"crmRecoveryR3")||safeData(n,"crmDesignBatch")||safeData(n,"crmCapabilityTest");
   const ownedSection=n.type==="SECTION"&&!!marker;
   const descendants:{id:string;name:string;type:string}[]=[];
   const list=(v:RuntimeNode)=>{for(const child of v.children||[]){descendants.push({id:child.id,name:child.name,type:child.type});list(child);}};
   if(ownedSection)list(n);
   const item={id:n.id,name:n.name,type:n.type,page:(page as unknown as {name:string}).name||"Page",children:n.children?.length||0,reason:marker,...(ownedSection?{descendants}:{})};
   if(ownedSection){owned.push(item);nodes.set(n.id,n);}
   else {if(/CRM (R[123]|— Plugin capability|Validation)|CRM R[123]/i.test(n.name))unverified.push({...item,reason:"Name only, ownership unverified"});walk(n,false);}
  }
 }
 await Promise.all(pending);
 const styles=[...await api.getLocalPaintStylesAsync(),...await api.getLocalTextStylesAsync(),...await api.getLocalEffectStylesAsync()] as unknown as LocalAsset[];
 const collections=await api.variables.getLocalVariableCollectionsAsync() as unknown as LocalAsset[];
 const variables=await ext.variables.getLocalVariablesAsync();
 const ownedStyles=styles.filter(s=>s.getPluginData("crmRecoveryR3")==="assets"||!!s.getPluginData("crmAsset")||s.getPluginData("crmDesignAsset").startsWith("r2/"));
 const ownedCollections=collections.filter(s=>s.getPluginData("crmRecoveryR3")==="assets"||s.getPluginData("crmAsset")==="collection-v1"||s.getPluginData("crmDesignAsset").startsWith("r2/"));
 // Retain every local asset if any external reference scan is uncertain.
 // Collection aliases are checked across all variables, including unowned collections.
 for(const v of variables){try{for(const m of JSON.stringify(v.valuesByMode||{}).match(/VariableID:[\w:/;-]+/g)||[])externalRefs.add(m);}catch{complete=false;}}
 const assets=ownedStyles.map(s=>({id:s.id,name:s.name,type:"STYLE",referenced:externalRefs.has(s.id)}));
 for(const c of ownedCollections){
  const ids=c.variableIds||[];
  assets.push({id:c.id,name:c.name,type:"COLLECTION",referenced:ids.some(id=>externalRefs.has(id))});
 }
 const ownedVariables=variables.filter(v=>ownedCollections.some(c=>(c.variableIds||[]).includes(v.id))).map(v=>({id:v.id,name:v.name,referenced:externalRefs.has(v.id)}));
 return {owned,unverified,assets,ownedVariables,complete,nodes,ownedStyles,ownedCollections,externalRefs};
}
export async function resetUI(){
 const first=await inspect();
 const publicData=(r:Awaited<ReturnType<typeof inspect>>)=>({target,fileKey:api.fileKey||null,owned:r.owned,unverified:r.unverified,assets:r.assets,variables:r.ownedVariables,dependencyScanComplete:r.complete});
 const html='<!doctype html><meta charset="utf-8"><style>body{font:13px system-ui;margin:16px}input,button{width:100%;margin:5px 0;padding:8px;box-sizing:border-box}pre{white-space:pre-wrap;max-height:230px;overflow:auto}</style><h2>CRM reset inventory</h2><p>Export inventory and create a recoverable Figma file duplicate before removal. Unmarked content is preserved.</p><pre id="info"></pre><button id="export">Download inventory</button><input id="backup" placeholder="Verified backup Figma file URL"><input id="key" placeholder="Type target file key"><label><input id="confirm" type="checkbox" style="width:auto"> I verified the target file is open, the backup is recoverable, and the listed removals</label><button id="remove">Remove listed owned content</button><p id="status"></p><button id="close">Close</button><script>const send=m=>parent.postMessage({pluginMessage:m},"*");let data;onmessage=e=>{const m=e.data.pluginMessage;if(!m)return;if(m.type==="data"){data=m.data;document.getElementById("info").textContent=JSON.stringify(data,null,2)}if(m.type==="status")document.getElementById("status").textContent=m.text};document.getElementById("export").onclick=()=>{const u=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:"application/json"})),a=document.createElement("a");a.href=u;a.download="crm-reset-inventory.json";a.click();URL.revokeObjectURL(u)};document.getElementById("remove").onclick=()=>send({type:"remove",backup:document.getElementById("backup").value,key:document.getElementById("key").value,confirm:document.getElementById("confirm").checked});document.getElementById("close").onclick=()=>send({type:"close"});send({type:"ready"});</script>';
 ext.showUI(html,{width:480,height:550});
 ext.ui.onmessage=async m=>{
  try{
   if(m.type==="ready"){ext.ui.postMessage({type:"data",data:publicData(first)});return;}
   if(m.type==="close"){api.closePlugin();return;}
   if(m.type!=="remove")return;
   const backup=String(m.backup||"").match(/^https:\/\/(?:www\.)?figma\.com\/design\/([A-Za-z0-9]+)/);
   if((api.fileKey&&api.fileKey!==target)||m.key!==target||m.confirm!==true||!backup||backup[1]===target)
    throw Error("Target confirmation, a separate verified backup URL and explicit confirmation are required.");
   const now=await inspect();
   if(JSON.stringify(publicData(now))!==JSON.stringify(publicData(first)))throw Error("Inventory changed. Close and inspect again.");
   if(!now.complete)throw Error("Dependency scan incomplete. Preserve content and inspect manually.");
   if(now.owned.some(item=>item.descendants?.some(n=>now.externalRefs.has(n.id))))throw Error("An external instance references an owned section. Resolve dependencies manually.");
   const removed:string[]=[];
   for(const item of now.owned){const n=now.nodes.get(item.id);if(n){n.remove();removed.push(item.id);}}
   // Asset removal is deliberately conservative. References to owned assets within
   // removed sections may remain in the scan, so those assets are retained.
   if(now.complete){
    for(const s of now.ownedStyles)if(!now.externalRefs.has(s.id)){s.remove();removed.push(s.id);}
    for(const c of now.ownedCollections)if(!(c.variableIds||[]).some(id=>now.externalRefs.has(id))){c.remove();removed.push(c.id);}
   }
   ext.ui.postMessage({type:"status",text:"Removed IDs: "+removed.join(", ")+". Reinspect remaining assets."});
  }catch(e){ext.ui.postMessage({type:"status",text:String(e)});}
 };
}
