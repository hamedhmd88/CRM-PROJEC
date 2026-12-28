import { api, Container } from "./api";

const journalKey = "crmR41Journal";
const owner = "crmVisualR4";
type Asset = { id: string; name: string; getPluginData(k: string): string; remove(): void; [key: string]: unknown };
type SceneNode = { id: string; name: string; type: string; children?: SceneNode[]; exportAsync?: (s: { format: string }) => Promise<unknown>; remove(): void; [key: string]: unknown };
type Host = {
  variables: { getLocalVariablesAsync(): Promise<Asset[]> };
};
type Journal = { version: 1; assets: string[]; fingerprint?: string };
const read = (section: Container): Journal | null => {
  try {
    const j = JSON.parse(section.getPluginData(journalKey)) as Journal;
    return j.version === 1 && Array.isArray(j.assets) ? j : null;
  } catch { return null; }
};
function write(section: Container, journal: Journal) {
  section.setPluginData(journalKey, JSON.stringify(journal));
}
export function beginJournal(section: Container) { write(section, { version: 1, assets: [] }); }
export function trackAsset(section: Container, asset: { id: string }) {
  const j = read(section);
  if (!j) throw Error("Missing R4.1 recovery journal.");
  j.assets.push(asset.id); delete j.fingerprint; write(section, j);
}
function canonical(value: unknown): string {
  return JSON.stringify(value, (key, v: unknown) => {
    if (key === "pluginData" || key === "sharedPluginData") return undefined;
    if (v && typeof v === "object" && !Array.isArray(v)) {
      const o = v as Record<string, unknown>;
      return Object.fromEntries(Object.keys(o).sort().map(k => [k, o[k]]));
    }
    return v;
  });
}
// SHA-256 over UTF-16 code units. This fingerprint detects edits, it is not an authorization token.
function digest(value: string): string {
  const bytes: number[] = [];
  for (let i = 0; i < value.length; i++) { const c = value.charCodeAt(i); bytes.push(c >>> 8, c & 255); }
  const length = bytes.length * 8;
  bytes.push(128); while (bytes.length % 64 !== 56) bytes.push(0);
  for (let i = 7; i >= 0; i--) bytes.push(i >= 4 ? Math.floor(length / 2 ** (i * 8)) & 255 : (length >>> (i * 8)) & 255);
  const k = [0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2];
  const h = [0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
  const r = (x: number,n: number) => (x >>> n) | (x << (32-n));
  for (let offset=0;offset<bytes.length;offset+=64) {
    const w = new Array<number>(64);
    for(let i=0;i<16;i++){const j=offset+i*4;w[i]=(bytes[j]<<24)|(bytes[j+1]<<16)|(bytes[j+2]<<8)|bytes[j+3];}
    for(let i=16;i<64;i++){const a=w[i-15],b=w[i-2];w[i]=((r(a,7)^r(a,18)^(a>>>3))+w[i-16]+(r(b,17)^r(b,19)^(b>>>10))+w[i-7])|0;}
    let [a,b,c,d,e,f,g,z]=h;
    for(let i=0;i<64;i++){
      const t1=(z+(r(e,6)^r(e,11)^r(e,25))+((e&f)^(~e&g))+k[i]+w[i])|0;
      const t2=((r(a,2)^r(a,13)^r(a,22))+((a&b)^(a&c)^(b&c)))|0;
      z=g;g=f;f=e;e=(d+t1)|0;d=c;c=b;b=a;a=(t1+t2)|0;
    }
    [a,b,c,d,e,f,g,z].forEach((v,i)=>{h[i]=(h[i]+v)|0;});
  }
  return h.map(v=>(v>>>0).toString(16).padStart(8,"0")).join("");
}
async function localAssets(): Promise<Asset[]> {
  return [...await api.getLocalPaintStylesAsync(),...await api.getLocalTextStylesAsync(),
    ...await api.getLocalEffectStylesAsync(),...await api.variables.getLocalVariableCollectionsAsync()] as unknown as Asset[];
}
async function snapshot(section: Container, ids: string[]) {
  const node=section as unknown as SceneNode;
  if(typeof node.exportAsync!=="function") throw Error("Section export is unavailable. Preserve partial content.");
  const exported=await node.exportAsync({format:"JSON_REST_V1"}) as {document?:unknown};
  if(!exported.document)throw Error("Section export did not include a document.");
  const all=await localAssets(), assets=ids.slice().sort().map(id=>{
    const a=all.find(x=>x.id===id);
    if(!a||a.getPluginData(owner)!=="asset")throw Error("Owned asset missing or changed: "+id);
    const fields=["name","paints","effects","fontName","fontSize","lineHeight","letterSpacing","modes","variableIds","description"];
    return Object.fromEntries([["id",id],...fields.map(k=>[k,a[k]])]);
  });
  const variables=await (api as unknown as Host).variables.getLocalVariablesAsync();
  const variableIds=new Set(assets.flatMap(a=>Array.isArray(a.variableIds)?a.variableIds as string[]:[]));
  const values=variables.filter(v=>variableIds.has(v.id)).map(v=>({id:v.id,name:v.name,valuesByMode:v.valuesByMode,scopes:v.scopes,description:v.description}));
  return digest(canonical({document:exported.document,assets,values}));
}
export async function sealPartial(section: Container) {
  const j=read(section);if(!j)return;
  try { j.fingerprint=await snapshot(section,j.assets);write(section,j); }
  catch(error) { console.error("R4.1 partial snapshot unavailable",error); }
}
export async function recoveryInventory(section: Container) {
  const j=read(section);
  if(section.getPluginData(owner)!=="system"||section.getPluginData("crmVisualR4State")==="complete")
    throw Error("Only an owned partial R4 section can be reviewed.");
  const all=await localAssets();
  const ids=(j?.assets??all.filter(a=>a.getPluginData(owner)==="asset").map(a=>a.id)).slice().sort();
  const current=await snapshot(section,ids);
  if(j?.fingerprint&&current!==j.fingerprint)throw Error("Partial content or assets changed. Preserve manual edits and inspect this R4 section.");
  const nodes:{id:string;name:string;type:string}[]=[];
  const list=(n:SceneNode)=>{for(const child of n.children||[]){nodes.push({id:child.id,name:child.name,type:child.type});list(child);}};
  list(section as unknown as SceneNode);
  return { sectionId:section.id, sectionName:section.name, assetIds:ids,
    assets:ids.map(id=>({id,name:all.find(a=>a.id===id)?.name})),
    nodes, fingerprint:current, requiresManualReview:!j?.fingerprint };
}
export async function removeVerifiedPartial(section: Container, expected: Awaited<ReturnType<typeof recoveryInventory>>) {
  const current=await recoveryInventory(section);
  if(canonical(current)!==canonical(expected))throw Error("Recovery inventory changed. Nothing removed.");
  const all=await localAssets();
  const assets=all.filter(a=>current.assetIds.includes(a.id));
  const variables=await (api as unknown as Host).variables.getLocalVariablesAsync();
  const ids=new Set<string>([section.id,...current.assetIds]);
  for(const a of assets)if(Array.isArray(a.variableIds))for(const id of a.variableIds as string[])ids.add(id);
  const ownedVariables=new Set<string>();
  for(const a of assets)if(Array.isArray(a.variableIds))for(const id of a.variableIds as string[])ownedVariables.add(id);
  const sectionNode=section as unknown as SceneNode;
  const collect=(n:SceneNode)=>{ids.add(n.id);for(const c of n.children||[])collect(c);};collect(sectionNode);
  const refs=(v:unknown)=>{const text=JSON.stringify(v)||"";for(const id of ids)if(text.includes(id))throw Error("External reference to "+id+". Nothing removed.");};
  const scan=async(n:SceneNode)=>{
    if(n.id===section.id)return;
    for(const k of ["fills","strokes","effects","boundVariables","fillStyleId","strokeStyleId","textStyleId","effectStyleId","gridStyleId","componentProperties"]){
      const v=n[k];if(typeof v==="symbol")throw Error("Mixed properties prevent a complete dependency scan.");
      refs(v);
    }
    if(n.type==="TEXT"){
      const fn=n.getStyledTextSegments as ((fields:string[])=>unknown)|undefined;
      if(!fn)throw Error("Text dependency scan unavailable.");
      refs(fn.call(n,["textStyleId","fillStyleId","fills"]));
    }
    if(n.type==="INSTANCE"){
      const fn=n.getMainComponentAsync as (()=>Promise<{id:string}|null>)|undefined;
      if(!fn)throw Error("Instance dependency scan unavailable.");
      const main=await fn.call(n);if(!main)throw Error("Missing main component.");
      refs(main.id);
    }
    for(const child of n.children||[])await scan(child);
  };
  for(const page of api.root.children){await page.loadAsync();for(const n of page.children)await scan(n as unknown as SceneNode);}
  for(const v of variables)if(!ownedVariables.has(v.id))refs(v.valuesByMode);
  for(const a of all)if(!current.assetIds.includes(a.id))for(const k of ["paints","effects","valuesByMode"])refs(a[k]);
  // Check again after the asynchronous scan. Removal is limited to this journal.
  if(canonical(await recoveryInventory(section))!==canonical(expected))throw Error("Recovery inventory changed during inspection.");
  sectionNode.remove();for(const a of assets)a.remove();
}
