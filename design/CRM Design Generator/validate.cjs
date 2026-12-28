// Strict offline Plugin API simulation. Desktop behavior remains unverified.
const assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path"),vm=require("node:vm");
const manifest=JSON.parse(fs.readFileSync(path.join(__dirname,"manifest.json"),"utf8"));
assert.equal(manifest.id,"1719141011020941554");
assert.equal(manifest.main,"code.js");
assert.equal(manifest.documentAccess,"dynamic-page");
assert.deepEqual(manifest.networkAccess.allowedDomains,["none"]);
assert.deepEqual(manifest.menu.map(m=>m.command),["system","validate","reset"]);
const script=new vm.Script(fs.readFileSync(path.join(__dirname,manifest.main),"utf8"),{filename:manifest.main});
const target="jDOTB1oPmDsmkWKxMXCGVn";
function mock(options={}) {
 let sequence=0;
 const nodes=new Map(),variables=new Map(),collections=[],styles={paint:[],text:[],effect:[]};
 const events=[],notifications=[],messages=[],logs=[];
 class Data {
  constructor(){this.id="id-"+String(++sequence).padStart(6,"0");this.name="";this.data={};}
  getPluginData(k){return this.data[k]||"";}
  setPluginData(k,v){this.data[k]=v;}
 }
 class Node extends Data {
  constructor(type){super();this.type=type;this.name=type;this.x=0;this.y=0;this.width=100;this.height=100;this.children=[];nodes.set(this.id,this);}
  resize(w,h){assert.ok(w>0&&h>0);this.width=w;this.height=h;}
  remove(){if(this.parent)this.parent.children=this.parent.children.filter(c=>c!==this);const drop=n=>{nodes.delete(n.id);for(const c of n.children)drop(c);};drop(this);}
  appendChild(n){if(n.parent)n.parent.children=n.parent.children.filter(c=>c!==n);this.children.push(n);n.parent=this;}
  async exportAsync(settings){
   assert.equal(settings.format,"JSON_REST_V1");
   const serialize=n=>Object.fromEntries(Object.entries(n).filter(([k,v])=>!["parent","data","children","main"].includes(k)&&typeof v!=="function").concat([["children",n.children.map(serialize)]]));
   return {document:serialize(this)};
  }
  createInstance(){const n=new Node("INSTANCE");n.main=this;return n;}
  async getMainComponentAsync(){return this.main||null;}
  addComponentProperty(name){return name+"#"+this.id;}
  async setReactionsAsync(r){this.reactions=r;}
  async setFillStyleIdAsync(id){this.fillStyleId=id;}
  async setEffectStyleIdAsync(id){this.effectStyleId=id;}
  async setTextStyleIdAsync(id){this.textStyleId=id;}
  getStyledTextSegments(){return [];}
 }
 const page=new Node("PAGE");page.loadAsync=async()=>{};
 const make=type=>{const n=new Node(type);page.appendChild(n);return n;};
 const style=kind=>{const s=new Data();styles[kind].push(s);s.remove=()=>{styles[kind]=styles[kind].filter(x=>x!==s);};return s;};
 const api={
  fileKey:options.noKey?undefined:(options.nativeKey??target),editorType:"figma",command:"system",root:{children:[page]},currentPage:page,
  viewport:{scrollAndZoomIntoView(){}},async setCurrentPageAsync(){},getNodeByIdAsync:async id=>nodes.get(id)||null,
  createSection:()=>make("SECTION"),createFrame:()=>make("FRAME"),createText:()=>make("TEXT"),
  createVector:()=>make("VECTOR"),createComponent:()=>make("COMPONENT"),
  createImage(bytes){assert.ok(bytes.length>100);if(options.noImage)throw Error("Image API unavailable");return {hash:"mock-image"};},
  combineAsVariants(list,parent){const set=make("COMPONENT_SET");parent.appendChild(set);list.forEach(n=>set.appendChild(n));return set;},
  createPaintStyle:()=>style("paint"),createTextStyle:()=>style("text"),createEffectStyle:()=>style("effect"),
  getLocalPaintStylesAsync:async()=>styles.paint,getLocalTextStylesAsync:async()=>styles.text,getLocalEffectStylesAsync:async()=>styles.effect,
  listAvailableFontsAsync:async()=>options.noFonts?[]:["Geist","Vazirmatn","Inter"].flatMap(family=>["Regular","Medium","Semi Bold","Bold"].map(style=>({fontName:{family,style}}))),
  loadFontAsync:async()=>{},
  variables:{
   getLocalVariableCollectionsAsync:async()=>collections,getLocalVariablesAsync:async()=>[...variables.values()],
   getVariableByIdAsync:async id=>variables.get(id)||null,
   createVariableAlias:v=>({type:"VARIABLE_ALIAS",id:v.id}),
   createVariableCollection(name){const c=new Data();c.name=name;c.defaultModeId="default";c.variableIds=[];c.modes=[{modeId:"default",name:"Mode 1"}];
    c.addMode=()=>{throw Error("Starter permits one mode");};
    c.remove=()=>{for(const id of c.variableIds)variables.delete(id);collections.splice(collections.indexOf(c),1);};
    collections.push(c);return c;},
   createVariable(name,c,type){const v=new Data();v.name=name;v.resolvedType=type;v.valuesByMode={};v.setValueForMode=(mode,value)=>{v.valuesByMode[mode]=value;};
    variables.set(v.id,v);c.variableIds.push(v.id);return v;},
   setBoundVariableForPaint(p,_field,v){if(options.failBinding)throw Error("Simulated binding failure");return {...p,boundVariables:{color:{type:"VARIABLE_ALIAS",id:v.id}}};}
  },
  notify(m){notifications.push(m);},
  ui:{onmessage:undefined,postMessage(){},close(){}}
 };
 if(options.noFrame)api.createFrame=undefined;
 // No figma.hideUI exists. The original R4 callback fails on exactly that call.
 function installUI() {
  api.showUI=(html)=>{
   options.lastHtml=html;
   if(html.includes('CRM native validation'))setTimeout(()=>api.ui.onmessage?.({close:true}),0);
   const match=html.match(/<script>([\s\S]*?)<\/script>/);assert.ok(match);
   const elements=new Map();let attempt=0;
   const element=id=>{if(!elements.has(id))elements.set(id,{id,value:"",checked:false,disabled:false,hidden:false,textContent:"",scrollTop:0,scrollHeight:0});return elements.get(id);};
   const frame={document:{getElementById:element},parent:{postMessage({pluginMessage:m}){
    const payload=options.transform&&m.type==="confirm"?options.transform(m,attempt):m;
    if(m.type==="confirm"||m.type==="recover")events.push(m.type);
    setTimeout(()=>api.ui.onmessage?.(payload),0);
    if(options.duplicate&&m.type==="confirm")setTimeout(()=>api.ui.onmessage?.(payload),0);
   }},console,URL,Blob,setTimeout};
   const deliver=m=>{if(typeof frame.onmessage==="function")frame.onmessage({data:{pluginMessage:m}});};
   api.ui.postMessage=m=>{
    messages.push(m);deliver(m);
    const submit=()=>{
     const item=options.attempts?.[attempt++]??{key:options.badKey?"wrong":target,checked:true};
     element("key").value=item.key??"";element("check").checked=item.checked??true;
     element("go").onclick();assert.equal(element("go").disabled,true);element("go").onclick();
    };
    if(m.type==="confirm")setTimeout(submit,0);
    if(m.type==="recovery")setTimeout(()=>{
      element("recoveryKey").value=target;element("backup").value=options.badBackup?"https://www.figma.com/design/"+target:"https://www.figma.com/design/Backup123";
      element("recoveryCheck").checked=true;element("recover").onclick();assert.equal(element("recover").disabled,true);
    },0);
    if(m.type==="validation")setTimeout(()=>{
     assert.equal(element("go").disabled,false);assert.ok(element("validation").textContent);
     if(options.attempts&&attempt<options.attempts.length)submit();
     else if(m.message.includes("backup URL"))element("recoveryCancel").onclick();
     else element("cancel").onclick();
    },0);
    if(m.type==="done")setTimeout(()=>{assert.equal(element("close").disabled,false);element("close").onclick();},0);
   };
   vm.runInNewContext(match[1],frame);
  };
 }
 installUI();
 async function run(command="system"){
  api.command=command;
  await new Promise((resolve,reject)=>{
   const timeout=setTimeout(()=>reject(Error("Mock execution timed out: "+command)),20000);
   api.closePlugin=()=>{clearTimeout(timeout);resolve();};
   try{script.runInNewContext({figma:api,console:{log:(...x)=>logs.push(x),error:(...x)=>logs.push(x)}});}catch(e){clearTimeout(timeout);reject(e);}
  });
 }
 return {page,styles,collections,notifications,run,nodes,variables,api,make,events,messages,logs,options};
}
const failures=m=>m.messages.filter(x=>x.type==="event"&&x.entry.status==="failure").map(x=>x.entry);
(async()=>{
 const exact=mock({noKey:true});
 assert.throws(()=>{const ui=exact.api;ui.hideUI();},TypeError);
 await exact.run();assert.deepEqual(exact.events,["confirm"]);assert.equal(failures(exact).length,0);
 const section=exact.page.children.find(n=>n.type==="SECTION");
 assert.equal(section.getPluginData("crmVisualR4State"),"complete");
 assert.equal(exact.collections.length,7);assert.equal(exact.styles.text.length,34);
 assert.equal(section.children.filter(n=>n.getPluginData("crmR42Foundation")).length,92);
 assert.ok([...exact.nodes.values()].some(n=>n.type==="COMPONENT_SET"));
 assert.ok([...exact.nodes.values()].some(n=>n.reactions?.length));
 section.name="Manual R4 change";const count=exact.nodes.size,vars=exact.variables.size;
 await exact.run();assert.equal(exact.nodes.size,count);assert.equal(exact.variables.size,vars);assert.equal(section.name,"Manual R4 change");
 await exact.run("validate");assert.match(exact.options.lastHtml,/"foundationFrames": 92/);assert.match(exact.options.lastHtml,/"assetAudit"/);assert.match(exact.options.lastHtml,/"warnings": \[\]/);
 const legacy=mock();await legacy.run();const historical=legacy.page.children.find(n=>n.type==="SECTION");
 historical.setPluginData("crmGenerationVersion","R4.1");
 for(const c of [...legacy.collections])if(c.name.startsWith("CRM R4.2 /"))c.remove();
 const priorCount=legacy.styles.text.length;await legacy.run();
 assert.ok(legacy.page.children.includes(historical));assert.equal(legacy.styles.text.length,priorCount);
 assert.equal(legacy.collections.length,7);assert.ok(legacy.messages.some(m=>m.type==="done"&&m.ok));
 const altered=mock();await altered.run();const alteredOld=altered.page.children.find(n=>n.type==="SECTION");
 alteredOld.setPluginData("crmGenerationVersion","R4.1");for(const c of [...altered.collections])if(c.name.startsWith("CRM R4.2 /"))c.remove();
 altered.styles.text[0].fontSize=99;await altered.run();assert.ok(altered.page.children.includes(alteredOld));
 assert.ok(failures(altered).some(e=>/Existing text style differs/.test(e.message)));
 const cases=[
  {key:target,checked:true},
  {key:String.fromCharCode(32,9,160)+target+String.fromCharCode(10,32),checked:true},
  {key:"https://www.figma.com/design/"+target+"/CRM?node-id=1-2",checked:true}
 ];
 for(const item of cases){const m=mock({noKey:true,attempts:[item]});await m.run();assert.equal(failures(m).length,0);assert.ok(m.page.children.some(n=>n.getPluginData("crmVisualR4State")==="complete"));}
 const invalid=[
  [{key:"",checked:true},"R42-023"],
  [{key:target.toLowerCase(),checked:true},"R42-025"],
  [{key:target,checked:false},"R42-026"],
  [{key:"https://www.figma.com.evil.example/design/"+target,checked:true},"R42-024"],
  [{key:"https://figma.com@evil.example/design/"+target,checked:true},"R42-024"],
  [{key:target+String.fromCharCode(0x200b),checked:true},"R42-025"]
 ];
 for(const [item,code] of invalid){
  const m=mock({noKey:true,attempts:[item,{key:target,checked:true}]});await m.run();
  assert.ok(failures(m).some(e=>e.code===code),code);assert.deepEqual(m.events,["confirm","confirm"]);
  assert.equal(m.page.children.filter(n=>n.type==="SECTION").length,1);
 }
 for(const transform of [()=>null,()=>({}),()=>({type:"confirm",key:target}),()=>({type:"confirm",key:target,confirmed:"true"}),()=>({type:"other",key:target,confirmed:true})]){
  const m=mock({noKey:true,attempts:[{key:target},{key:target}],transform:(payload,n)=>n===1?transform():payload});
  await m.run();assert.ok(failures(m).some(e=>e.code==="R42-022"));assert.deepEqual(m.events,["confirm","confirm"]);
 }
 const duplicate=mock({noKey:true,duplicate:true});await duplicate.run();
 assert.deepEqual(duplicate.events,["confirm"]);assert.equal(duplicate.page.children.filter(n=>n.type==="SECTION").length,1);
 const late=mock({noKey:true,transform:payload=>{late.api.fileKey="WrongNativeKey";return payload;}});await late.run();
 assert.ok(failures(late).some(e=>/Native file key mismatch/.test(e.message)));assert.equal(late.page.children.length,0);
 const nativeMismatch=mock({nativeKey:"WrongNativeKey"});await nativeMismatch.run();
 assert.ok(failures(nativeMismatch).some(e=>/Native file key mismatch/.test(e.message)));assert.equal(nativeMismatch.page.children.length,0);
 const wrong=mock({noKey:true,badKey:true});await wrong.run();assert.equal(wrong.page.children.length,0);assert.ok(failures(wrong).some(e=>e.code==="R41-020"));
 const missing=mock({noFrame:true});await missing.run();assert.ok(failures(missing).some(e=>e.operation==="figma.createFrame"&&e.stack));
 const noFonts=mock({noFonts:true});await noFonts.run();assert.equal(noFonts.page.children.length,0);assert.ok(failures(noFonts).some(e=>e.code==="R41-030"));
 const optional=mock();const original=optional.api.createFrame;optional.api.createFrame=()=>{const n=original();n.setReactionsAsync=undefined;return n;};
 await optional.run();assert.ok(failures(optional).every(e=>e.code==="R41-091"));assert.ok(optional.messages.some(m=>m.type==="done"&&m.ok));
 assert.match(optional.page.children.find(n=>n.type==="SECTION").getPluginData("crmVisualR4RuntimeNotes"),/Prototype linking/);
 const retry=mock({failBinding:true,noKey:true});await retry.run();
 const partial=retry.page.children.find(n=>n.type==="SECTION");assert.equal(partial.getPluginData("crmVisualR4State"),"partial");
 retry.options.failBinding=false;await retry.run();
 assert.deepEqual(retry.events,["confirm","recover","confirm"]);assert.ok(!retry.page.children.includes(partial));
 assert.equal(retry.collections.length,7);assert.equal(retry.page.children.find(n=>n.type==="SECTION").getPluginData("crmVisualR4State"),"complete");
 const edited=mock({failBinding:true});await edited.run();const editedSection=edited.page.children.find(n=>n.type==="SECTION");
 editedSection.name="Manual edit";edited.options.failBinding=false;await edited.run();assert.ok(edited.page.children.includes(editedSection));assert.ok(failures(edited).some(e=>/changed/.test(e.message)));
 const unsafe=mock({failBinding:true});await unsafe.run();unsafe.options.failBinding=false;unsafe.options.badBackup=true;
 const kept=unsafe.page.children.find(n=>n.type==="SECTION");await unsafe.run();assert.ok(unsafe.page.children.includes(kept));
 const external=mock({failBinding:true});await external.run();external.options.failBinding=false;
 const ext=external.make("FRAME");ext.fills=[{boundVariables:{color:{type:"VARIABLE_ALIAS",id:[...external.variables.keys()][0]}}}];
 await external.run();assert.ok(failures(external).some(e=>/External reference/.test(e.message)));assert.ok(external.page.children.some(n=>n.type==="SECTION"));
 console.log("R4.2.1 regression passed: exact hideUI failure, real UI confirmation, strict API, one-mode Starter, generation, optional capabilities, diagnostics, scoped recovery, edits, external references, repeat preservation.");
 console.log("Manifest and bundle syntax passed. Native Figma behavior remains unverified.");
})().catch(e=>{console.error(e);process.exitCode=1;});
