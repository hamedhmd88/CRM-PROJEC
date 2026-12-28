const assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path");
const spec=require("../.build/src/visual-spec.js");
const {sections,combinations,foundation42,palette42,responsive42,applicationDetails42,roles42,typeAliases}=require("../.build/src/r42-foundations.js");
const boards=sections.flatMap((_,i)=>combinations.map(({theme,lang})=>foundation42(i,theme,lang)));
boards.push(...combinations.map(({theme,lang})=>palette42(theme,lang)));
boards.push(...combinations.map(({theme,lang})=>applicationDetails42(theme,lang)));
const widths=[320,390,600,768,820,1024,1280,1440,1920,2560];
for(const width of widths)for(const {theme,lang} of combinations)boards.push(responsive42(width,theme,lang));
assert.equal(sections.length,18);
for(const [k,v] of Object.entries(roles42))for(const theme of ["Light","Dark"])assert.ok(v in spec.semantic[theme],k);
for(const v of Object.values(typeAliases))assert.ok(v in spec.typography);
const warnings=[];
for(const s of boards)for(const n of s.shapes){
 assert.ok([n.x,n.y,n.w,n.h].every(Number.isFinite),s.name+" / "+n.name);
 assert.ok(n.w>=0&&n.h>=0,s.name+" / "+n.name);
 if(n.x<-.01||n.y<-.01||n.x+n.w>s.width+1||n.y+n.h>s.height+1)warnings.push(s.name+" / "+n.name);
 if(n.kind==="path")assert.ok(n.d&&!/NaN|Infinity|undefined/.test(n.d),n.name);
}
function rgb(h){return [1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255);}
function lum(h){const [r,g,b]=rgb(h).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);return .2126*r+.7152*g+.0722*b;}
function ratio(a,b){const x=lum(a),y=lum(b);return +((Math.max(x,y)+.05)/(Math.min(x,y)+.05)).toFixed(2);}
function blend(a,b,alpha){return "#"+rgb(a).map((v,i)=>Math.round((v*alpha+rgb(b)[i]*(1-alpha))*255).toString(16).padStart(2,"0")).join("");}
const contrast={};
for(const [theme,c] of Object.entries(spec.semantic)){
 contrast[theme]={};
 for(const bg of [c.surface,c.elevated,c.background,blend(c.elevated,c.ambientPurple,.88),blend(c.elevated,c.ambientTeal,.88)]){
  contrast[theme][bg]=ratio(c.foreground,bg);
  assert.ok(ratio(c.foreground,bg)>=4.5,theme+" foreground on "+bg);
 }
 assert.ok(ratio(c.onPrimary,c.primary)>=4.5,theme+" primary label");
 for(const role of ['success','warning','error','information','focus'])assert.ok(ratio(c[role],c.surface)>=4.5,theme+' / '+role);
}
const result={sections:sections.length,foundationBoards:72,paletteBoards:4,responsiveWidths:widths,checkedScenes:boards.length,primitiveColors:Object.keys(spec.primitive).length,tonalFamilies:Object.keys(spec.toneFamilies).length,semanticRoles:Object.keys(spec.semantic.Dark).length,componentAliases:Object.keys(spec.componentTokens).length,contrast,boundsWarnings:warnings,native:"Not executed",approval:"Pending"};
fs.writeFileSync(path.join(__dirname,"r42-quality-results.json"),JSON.stringify(result,null,2));
console.log(JSON.stringify(result,null,2));
if(warnings.length)process.exitCode=1;
