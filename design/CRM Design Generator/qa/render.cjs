// Offline workbench for the R4 specification. Uses installed Edge, no network.
const fs=require("node:fs"),path=require("node:path"),cp=require("node:child_process"),{pathToFileURL}=require("node:url");
const {systemScenes,reference}=require("../.build/src/visual-spec.js");
const out=path.join(__dirname,"output");fs.mkdirSync(out,{recursive:true});
const esc=s=>String(s??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll('"',"&quot;");
function svg(scene){
 let defs='<filter id="shadow" x="-25%" y="-30%" width="150%" height="180%"><feDropShadow dx="0" dy="6" stdDeviation="9" flood-color="#07111F" flood-opacity=".28"/></filter>';
 const shapes=scene.shapes.map((s,i)=>{
  if(s.end)defs+=s.radial?
   '<radialGradient id="g'+i+'"><stop stop-color="'+s.fill+'"/><stop offset="1" stop-color="'+s.end+'" stop-opacity="0"/></radialGradient>':
   '<linearGradient id="g'+i+'" x2="1" y2="1"><stop stop-color="'+s.fill+'"/><stop offset="1" stop-color="'+s.end+'"/></linearGradient>';
  const fill=s.end?"url(#g"+i+")":s.fill||"none";
  const attrs=' fill="'+fill+'" stroke="'+(s.stroke||"none")+'" stroke-width="'+(s.sw||0)+'" opacity="'+(s.opacity??1)+'"';
  if(s.kind==="rect")return '<rect x="'+s.x+'" y="'+s.y+'" width="'+s.w+'" height="'+s.h+'" rx="'+(s.radius||0)+'"'+attrs+(s.shadow?' filter="url(#shadow)"':'')+'/>';
  if(s.kind==="path")return '<path d="'+esc(s.d)+'" transform="translate('+s.x+' '+s.y+')" stroke-linecap="round" stroke-linejoin="round"'+attrs+'/>';
  const x=s.align==="right"?s.x+s.w:s.align==="center"?s.x+s.w/2:s.x;
  let anchor=s.align==="center"?"middle":s.align==="right"?"end":"start";
  if(s.lang==="fa"&&anchor!=="middle")anchor=anchor==="end"?"start":"end";
  return '<text x="'+x+'" y="'+(s.y+s.size*1.04)+'" font-family="'+(s.lang==="fa"?"Vazirmatn, Tahoma, sans-serif":"Geist, Segoe UI, sans-serif")+'" font-size="'+s.size+'" font-weight="'+s.weight+'" letter-spacing="'+(s.letterSpacing||0)+'" fill="'+s.fill+'" direction="'+(s.lang==="fa"?"rtl":"ltr")+'" text-anchor="'+anchor+'">'+esc(s.value)+'</text>';
 }).join("");
 return '<svg xmlns="http://www.w3.org/2000/svg" width="'+scene.width+'" height="'+scene.height+'"><defs>'+defs+'</defs>'+shapes+'</svg>';
}
const edge="C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",manifest=[];
for(const [i,s] of systemScenes().entries()){
 const id=String(i+2).padStart(2,"0"),html=path.join(out,id+".html"),png=path.join(out,id+".png");
 fs.writeFileSync(html,'<!doctype html><meta charset="utf-8"><style>html,body{margin:0;overflow:hidden;background:#07131F}svg{display:block}</style>'+svg(s));
 const r=cp.spawnSync(edge,["--headless","--disable-gpu","--no-first-run","--user-data-dir="+path.join(out,"edge-profile"),"--window-size="+s.width+","+(s.height+80),"--screenshot="+png,pathToFileURL(html).href],{windowsHide:true,timeout:60000});
 if(r.status!==0)throw Error("Edge failed "+id);
 const c=cp.spawnSync("powershell.exe",["-NoProfile","-ExecutionPolicy","Bypass","-File",path.join(__dirname,"crop.ps1"),png,String(s.width),String(s.height)],{windowsHide:true});
 if(c.status!==0)throw Error("Crop failed "+id);
 manifest.push({id,name:s.name,width:s.width,height:s.height,screenshot:id+".png",html:id+".html"});
}
fs.writeFileSync(path.join(out,"manifest.json"),JSON.stringify({reference,render:"Local browser approximation; native Figma pending",boards:manifest},null,2));
console.log("Rendered "+manifest.length+" design foundation boards.");
