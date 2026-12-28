const assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path");
require("./references.cjs");
const s=require("../.build/src/visual-spec.js");
const boards=s.systemScenes(),warnings=[];
for(const board of boards)for(const a of board.shapes){
 assert.ok([a.x,a.y,a.w,a.h].every(Number.isFinite),board.name+" / "+a.name);
 assert.ok(a.w>=0&&a.h>=0,board.name+" / "+a.name);
 if(a.kind==="path")assert.ok(a.d&&!/NaN|Infinity|undefined/.test(a.d),a.name);
 if(a.kind==="text"&&(a.x<0||a.y<0||a.x+a.w>board.width+1||a.y+a.h>board.height+1))warnings.push(board.name+" / "+a.name);
}
function lum(h){const a=h.slice(1).match(/../g).map(v=>parseInt(v,16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);return a[0]*.2126+a[1]*.7152+a[2]*.0722;}
function ratio(a,b){const x=lum(a),y=lum(b);return +((Math.max(x,y)+.05)/(Math.min(x,y)+.05)).toFixed(2)}
const contrasts={},stateContrast={};
for(const [theme,c] of Object.entries(s.semantic)){
 contrasts[theme]={textSurface:ratio(c.foreground,c.surface),mutedSurface:ratio(c.muted,c.surface),primaryLabel:ratio(c.onPrimary,c.primary)};
 assert.ok(Object.values(contrasts[theme]).every(v=>v>=4.5),theme+" contrast");
 stateContrast[theme]=Object.fromEntries(["success","warning","error","information","focus"].map(k=>[k,ratio(c[k],c.surface)]));
 assert.ok(Object.values(stateContrast[theme]).every(v=>v>=4.5),theme+" state contrast");
 // Check representative translucent surfaces over both ambient extremes.
 for(const bg of [c.background,c.ambientPurple,c.ambientTeal]){
  const blend=(a,b)=>"#"+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*.88+parseInt(b.slice(i,i+2),16)*.12).toString(16).padStart(2,"0")).join("");
  assert.ok(ratio(c.foreground,blend(c.surface,bg))>=4.5,theme+" liquid contrast");
 }
}
for(const role of Object.values(s.componentTokens))assert.ok(role in s.semantic.Light&&role in s.semantic.Dark,"Unknown component role "+role);
const result={boards:boards.length,shapes:boards.reduce((n,b)=>n+b.shapes.length,0),componentAliases:Object.keys(s.componentTokens).length,contrasts,stateContrast,textBoundsWarnings:warnings};
fs.writeFileSync(path.join(__dirname,"quality-results.json"),JSON.stringify(result,null,2));console.log(result);
if(warnings.length)process.exitCode=1;
