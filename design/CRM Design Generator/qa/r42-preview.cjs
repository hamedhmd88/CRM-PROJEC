// Browser approximation of the native R4.2 scene specification.
const fs=require("node:fs"),path=require("node:path"),cp=require("node:child_process");
const {pathToFileURL}=require("node:url");
const {svg}=require("./preview-svg.cjs");
const {foundation42,combinations,sections,palette42,applicationDetails42,responsive42}=require("../.build/src/r42-foundations.js");
const out=path.join(__dirname,"r42-preview");fs.mkdirSync(out,{recursive:true});
const edge="C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe";
const selected=process.argv.includes('--background-only')?[7]:[7,8,15],cards=[];
const profile=fs.mkdtempSync(path.join(require('node:os').tmpdir(),'crm-r42-edge-'));
for(let i=0;i<sections.length;i++)for(const {theme,lang} of combinations){
 const s=foundation42(i,theme,lang),id=String(i+1).padStart(2,"0")+"-"+theme+"-"+lang;
 const file=path.join(out,id+".html");
 fs.writeFileSync(file,'<!doctype html><meta charset="utf-8"><style>html,body{margin:0;overflow:hidden}svg{display:block}</style>'+svg(s));
 cards.push({id,name:s.name});
 if(selected.includes(i)&&!process.argv.includes('--responsive-only')){
  const png=path.join(out,id+".png");
  const r=cp.spawnSync(edge,["--headless","--disable-gpu","--no-first-run","--user-data-dir="+profile,"--window-size=1200,840","--screenshot="+png,pathToFileURL(file).href],{windowsHide:true,timeout:60000});
  if(r.status!==0)throw Error("Edge screenshot failed "+id);
  const c=cp.spawnSync("powershell.exe",["-NoProfile","-ExecutionPolicy","Bypass","-File",path.join(__dirname,"crop.ps1"),png,"1200","760"],{windowsHide:true});
  if(c.status!==0)throw Error("Crop failed "+id);
 }
}
for(const {theme,lang} of combinations){
 const s=palette42(theme,lang);
 fs.writeFileSync(path.join(out,"palette-"+theme+"-"+lang+".html"),'<!doctype html><meta charset="utf-8">'+svg(s));
}
for(const {theme,lang} of combinations){
 const s=applicationDetails42(theme,lang);fs.writeFileSync(path.join(out,"controls-"+theme+"-"+lang+".html"),'<!doctype html><meta charset="utf-8">'+svg(s));
 for(const width of [320,390,600,768,820,1024,1280,1440,1920,2560]){
  const r=responsive42(width,theme,lang);fs.writeFileSync(path.join(out,"responsive-"+width+"-"+theme+"-"+lang+".html"),'<!doctype html><meta charset="utf-8"><style>body{margin:0}</style>'+svg(r));
 }
}
const ref=pathToFileURL(path.resolve(__dirname,"../../../design/references/approved/vr-03-application-shell/VR-03-primary-application-shell.webp")).href;
const html='<!doctype html><meta charset="utf-8"><style>body{background:#101820;color:#eef;font:16px system-ui}section{display:flex;gap:12px}img{width:49%;height:auto;object-fit:contain;align-self:start}a{color:#8ee}li{margin:5px}</style><h1>R4.2 browser review</h1><p>VR-03 and proposed foundation applications. Browser approximation, native rendering pending.</p><section><img src="'+ref+'"><img src="16-Dark-en.png"></section><section><img src="16-Light-en.png"><img src="16-Light-fa.png"></section><h2>All foundation boards</h2><ul>'+cards.map(c=>'<li><a href="'+c.id+'.html">'+c.name+'</a></li>').join("")+'</ul>';
fs.writeFileSync(path.join(out,"review.html"),html);
fs.rmSync(profile,{recursive:true,force:true});
console.log("Prepared "+cards.length+" boards. Close-up capture " +(process.argv.includes('--responsive-only')?'skipped':'complete')+".");
