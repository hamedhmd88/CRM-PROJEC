// Offline responsive foundation checks using the installed Edge and its DevTools protocol.
const fs=require("node:fs"),path=require("node:path"),cp=require("node:child_process"),{pathToFileURL}=require("node:url");
const spec=require("../.build/src/visual-spec.js");
const out=path.join(__dirname,"responsive-output"),profile=path.join(__dirname,"../.build/edge-responsive-"+process.pid);
fs.mkdirSync(out,{recursive:true});fs.mkdirSync(profile,{recursive:true});
const css=[
"*{box-sizing:border-box}html,body{margin:0;min-height:100%;font-family:Geist,'Segoe UI',sans-serif}",
"body{background:radial-gradient(ellipse at 28% 0%,var(--purple),transparent 42%),radial-gradient(ellipse at 100% 80%,var(--teal),transparent 36%),var(--bg);color:var(--fg);padding:24px}",
"html[lang=fa] body{font-family:Vazirmatn,Tahoma,sans-serif}",
"main{max-width:1180px;margin:auto}h1{font-size:28px;line-height:1.35;margin:0 0 16px}p{margin:0;color:var(--muted);line-height:1.6}",
".row{display:flex;gap:12px;align-items:center;flex-wrap:wrap;margin:20px 0}.control,button{font:inherit;border:1px solid var(--border);border-radius:12px;padding:12px 16px;min-height:44px;background:var(--surface);color:var(--fg)}",
"input::placeholder{color:var(--muted);opacity:1}button{background:var(--primary);color:var(--on);font-weight:600;cursor:pointer}button:focus-visible,input:focus-visible{outline:2px solid var(--focus);outline-offset:2px}",
".control{min-width:0;flex:1}.grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px}",
".card{min-width:0;border:1px solid var(--border);border-radius:16px;padding:16px;background:linear-gradient(145deg,color-mix(in srgb,var(--surface) 90%,var(--accent) 10%),color-mix(in srgb,var(--surface) 94%,transparent));backdrop-filter:blur(16px);box-shadow:inset 0 1px 0 color-mix(in srgb,var(--accent) 28%,transparent),0 6px 12px #07131f35;overflow-wrap:anywhere}",
".well{display:inline-grid;place-items:center;width:36px;height:36px;border-radius:10px;background:var(--well);color:var(--accent);margin-bottom:12px}",
"strong{font-size:26px;display:block;margin:6px 0}small{color:var(--primary)}.feedback{margin-top:16px;display:flex;gap:12px;align-items:center}",
"@media(max-width:1023px){.grid{grid-template-columns:repeat(2,minmax(0,1fr))}}",
"@media(max-width:599px){body{padding:16px}.row{align-items:stretch}.control{flex-basis:100%}.grid{gap:12px}}",
"@media(max-width:359px){.grid{grid-template-columns:1fr}}",
"@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}"
].join("");
const themes=JSON.stringify(spec.semantic);
const icons=JSON.stringify(require("../.build/src/lucide.generated.js").lucide);
const html='<!doctype html><meta charset="utf-8"><style>'+css+'</style><main><h1 id="title"></h1><p id="subtitle"></p><div class="row"><input class="control" id="search"><button id="action"></button></div><div class="grid" id="cards"></div><div class="card feedback"><span class="well">✓</span><p id="notice"></p></div></main><script>'+
"const themes="+themes+";const icons="+icons+";"+
"const p=new URLSearchParams(location.search),fa=p.get('lang')==='fa',c=themes[p.get('theme')];document.documentElement.lang=fa?'fa':'en';document.documentElement.dir=fa?'rtl':'ltr';"+
"const vars={bg:c.background,fg:c.foreground,muted:c.muted,surface:c.surface,border:c.border,primary:c.primary,on:c.onPrimary,focus:c.focus,purple:c.ambientPurple,teal:c.ambientTeal,accent:c.accent,well:c.overlay};for(const [k,v] of Object.entries(vars))document.documentElement.style.setProperty('--'+k,v);"+
"const labels=fa?['ارزش معاملات موفق','خط فروش','نرخ موفقیت','مخاطبان فعال']:['Won deal value','Weighted pipeline','Win rate','Active contacts'];const nums=fa?['۳۲۷٬۰۰۰ دلار','۱۲۸٬۴۰۰ دلار','۳۲٫۴٪','۱٬۲۸۴']:['$327,000','$128,400','32.4%','1,284'];"+
"document.getElementById('title').textContent=fa?'نمونه کنترل‌های CRM':'CRM foundation controls';document.getElementById('subtitle').textContent=fa?'بررسی چیدمان و خوانایی':'Layout and readability review';document.getElementById('search').placeholder=fa?'جستجوی مخاطبان':'Search contacts';document.getElementById('search').setAttribute('aria-label',fa?'جستجوی مخاطبان':'Search contacts');document.getElementById('action').textContent=fa?'ایجاد مخاطب':'Create contact';document.getElementById('notice').textContent=fa?'تغییرات با موفقیت ذخیره شد.':'Changes saved successfully.';"+
"labels.forEach((v,i)=>{const a=document.createElement('article');a.className='card';const well=document.createElement('span');well.className='well';const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('width','20');svg.setAttribute('height','20');const path=document.createElementNS('http://www.w3.org/2000/svg','path');path.setAttribute('d',icons[['layers','filter','target','users'][i]]);path.setAttribute('fill','none');path.setAttribute('stroke','currentColor');path.setAttribute('stroke-width','2');path.setAttribute('stroke-linecap','round');path.setAttribute('stroke-linejoin','round');svg.append(path);well.append(svg);well.setAttribute('aria-hidden','true');const label=document.createElement('p');label.textContent=v;const value=document.createElement('strong');value.textContent=nums[i];const trend=document.createElement('small');trend.textContent=fa?'↑ ۱۲٫۸٪':'↑ 12.8%';a.append(well,label,value,trend);document.getElementById('cards').append(a);});</script>";
const file=path.join(out,"foundation.html");fs.writeFileSync(file,html);
const edge="C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe";
const child=cp.spawn(edge,["--headless","--disable-gpu","--no-first-run","--remote-debugging-port=0","--user-data-dir="+profile,"about:blank"],{windowsHide:true,stdio:"ignore"});
const pause=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{
 let port;for(let i=0;i<100;i++){try{port=Number(fs.readFileSync(path.join(profile,"DevToolsActivePort"),"utf8").split(/\r?\n/)[0]);if(port)break;}catch{}await pause(100);}
 if(!port)throw Error("Edge DevTools did not start.");
 console.log("Edge DevTools ready");
 const pages=await (await fetch("http://127.0.0.1:"+port+"/json/list")).json();
 const ws=new WebSocket(pages.find(p=>p.type==="page").webSocketDebuggerUrl);
 await new Promise((resolve,reject)=>{ws.onopen=resolve;ws.onerror=reject;setTimeout(()=>reject(Error("WebSocket connection timed out")),10000).unref();});
 console.log("DevTools connected");
 let seq=0;const pending=new Map(),events=new Map();
 ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id){const p=pending.get(m.id);pending.delete(m.id);if(m.error)p.reject(Error(m.error.message));else p.resolve(m.result);}else if(events.has(m.method)){events.get(m.method)();events.delete(m.method);}};
 const send=(method,params={})=>new Promise((resolve,reject)=>{const id=++seq;const timer=setTimeout(()=>reject(Error("Protocol timeout "+method)),30000);pending.set(id,{resolve:v=>{clearTimeout(timer);resolve(v);},reject:e=>{clearTimeout(timer);reject(e);}});ws.send(JSON.stringify({id,method,params}));});
 const event=method=>new Promise((resolve,reject)=>{const timer=setTimeout(()=>reject(Error("Event timeout "+method)),10000);events.set(method,()=>{clearTimeout(timer);resolve();});});
 await send("Page.enable");await send("Page.bringToFront");
 const results=[];
 for(const width of spec.geometry.breakpoints)for(const lang of ["en","fa"])for(const theme of ["Light","Dark"]){
  const height=650;await send("Emulation.setDeviceMetricsOverride",{width,height,deviceScaleFactor:1,mobile:false});
  const url=pathToFileURL(file).href+"?lang="+lang+"&theme="+theme;
  const nav=await send("Page.navigate",{url});if(nav.errorText)throw Error(nav.errorText);
  let ready=false;for(let attempt=0;attempt<100;attempt++){
   try{const r=await send("Runtime.evaluate",{expression:"location.href === "+JSON.stringify(url)+" && document.readyState === 'complete'",returnByValue:true});if(r.result.value){ready=true;break;}}catch{}
   await pause(50);
  }
  if(!ready)throw Error("Navigation timed out: "+url);
  await send("Runtime.evaluate",{expression:"document.fonts.ready",awaitPromise:true});
  const check=await send("Runtime.evaluate",{expression:"JSON.stringify({width:innerWidth,client:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth,dir:document.documentElement.dir,columns:getComputedStyle(document.querySelector('.grid')).gridTemplateColumns.split(' ').length})",returnByValue:true});
  const data=JSON.parse(check.result.value);
  await pause(100);
  const shot=await send("Page.captureScreenshot",{format:"png",captureBeyondViewport:false,fromSurface:true});
  const name=width+"-"+lang+"-"+theme+".png";fs.writeFileSync(path.join(out,name),Buffer.from(shot.data,"base64"));
  const tab=async()=>{await send("Input.dispatchKeyEvent",{type:"keyDown",key:"Tab",code:"Tab",windowsVirtualKeyCode:9});await send("Input.dispatchKeyEvent",{type:"keyUp",key:"Tab",code:"Tab",windowsVirtualKeyCode:9});return (await send("Runtime.evaluate",{expression:"document.activeElement.id",returnByValue:true})).result.value;};
  const firstFocus=await tab(),secondFocus=await tab();
  await send("Emulation.setEmulatedMedia",{features:[{name:"prefers-reduced-motion",value:"reduce"}]});
  const reduced=(await send("Runtime.evaluate",{expression:"matchMedia('(prefers-reduced-motion: reduce)').matches",returnByValue:true})).result.value;
  await send("Emulation.setEmulatedMedia",{features:[]});
  console.log(width,lang,theme,firstFocus,secondFocus,reduced);
  results.push({...data,lang,theme,screenshot:name,firstFocus,secondFocus,reduced,pass:data.width===width&&data.scroll===data.client&&data.dir===(lang==="fa"?"rtl":"ltr")&&firstFocus==="search"&&secondFocus==="action"&&reduced===true});
 }
 fs.writeFileSync(path.join(out,"results.json"),JSON.stringify(results,null,2));
 ws.close();if(results.some(r=>!r.pass))throw Error("Responsive overflow or direction check failed.");
 console.log("Responsive foundation checks:",results.length,"screenshots.");
})().catch(e=>{console.error(e);process.exitCode=1;}).finally(()=>child.kill());
