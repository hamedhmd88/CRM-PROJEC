import { Scene, Shape } from "./master-scene";
import { lucide } from "./lucide.generated";

// Proposed reconstruction from the single raster authority. Values require approval.
export const reference = {
  path:"design/references/approved/vr-03-application-shell/VR-03-primary-application-shell.webp",
  sha256:"96dbe7c18a7abc419eb4f54f3985c3ec9ea78f37bd862fd2040cb7011ef49271",
  width:1194,height:688
} as const;
export const primitive = {
  graphite:"#07131F", midnight:"#0C1928", navy:"#122439", slate:"#1B3041",
  steel:"#294659", mist:"#AFC4D6", ice:"#EAF4FF", white:"#FFFFFF",
  emerald:"#00D5A1", teal:"#10C5CE", violet:"#A46CFF", indigo:"#7084FF",
  amber:"#FFC45A", coral:"#FF638F", mint:"#D4F5EA", lavender:"#E8DFFF",
  deepGreen:"#006B56", deepTeal:"#006E78", deepViolet:"#6840B2", deepIndigo:"#4255B6",
  deepAmber:"#875000", deepCoral:"#A82B52", pale:"#F3F4FC", line:"#C1CDDF"
} as const;
const p=primitive;
export const semantic = {
  Light:{
    background:p.pale,foreground:"#122039",muted:"#495C72",surface:"#F8F9FF",elevated:p.white,
    overlay:"#F0F1FB",border:p.line,divider:"#D6DDE9",primary:p.deepGreen,secondary:p.deepTeal,
    accent:p.deepViolet,onPrimary:p.white,focus:p.deepViolet,hover:"#E1E9F4",pressed:"#BCE9DB",
    active:p.deepGreen,selected:p.mint,disabled:"#CDD5E1",success:p.deepGreen,warning:p.deepAmber,
    error:p.deepCoral,information:p.deepIndigo,ambientPurple:p.lavender,ambientTeal:p.mint
  },
  Dark:{
    background:p.graphite,foreground:p.ice,muted:p.mist,surface:p.midnight,elevated:p.slate,
    overlay:p.navy,border:p.steel,divider:"#22394A",primary:p.emerald,secondary:p.teal,
    accent:p.violet,onPrimary:p.graphite,focus:p.violet,hover:"#233D4F",pressed:"#075B50",
    active:p.emerald,selected:"#075B50",disabled:"#34495A",success:p.emerald,warning:p.amber,
    error:p.coral,information:p.indigo,ambientPurple:"#45217B",ambientTeal:"#005D57"
  }
} as const;
type SemanticRole = keyof typeof semantic.Light;
const componentFamilies:Record<string,Record<string,SemanticRole>> = {
  "button": {
    "primary": "primary",
    "label": "onPrimary",
    "hover": "hover",
    "pressed": "pressed",
    "focus": "focus",
    "disabled": "disabled",
    "secondary": "surface",
    "border": "border"
  },
  "icon-button": {
    "default": "muted",
    "hover": "hover",
    "active": "active",
    "focus": "focus",
    "disabled": "disabled"
  },
  "input": {
    "surface": "surface",
    "border": "border",
    "focus": "focus",
    "text": "foreground",
    "placeholder": "muted",
    "invalid": "error",
    "disabled": "disabled"
  },
  "form": {
    "label": "foreground",
    "helper": "muted",
    "error": "error",
    "required": "error"
  },
  "select": {
    "surface": "surface",
    "border": "border",
    "selected": "selected",
    "focus": "focus"
  },
  "combobox": {
    "surface": "surface",
    "option": "foreground",
    "hover": "hover",
    "selected": "selected"
  },
  "checkbox": {
    "checked": "primary",
    "mark": "onPrimary",
    "border": "border",
    "focus": "focus"
  },
  "radio": {
    "checked": "primary",
    "mark": "onPrimary",
    "border": "border",
    "focus": "focus"
  },
  "switch": {
    "on": "primary",
    "off": "border",
    "thumb": "elevated",
    "focus": "focus"
  },
  "slider": {
    "track": "border",
    "value": "primary",
    "thumb": "elevated",
    "focus": "focus"
  },
  "tabs": {
    "label": "muted",
    "active": "primary",
    "indicator": "primary",
    "focus": "focus"
  },
  "badge": {
    "default": "overlay",
    "success": "success",
    "warning": "warning",
    "error": "error",
    "information": "information",
    "disabled": "disabled"
  },
  "avatar": {
    "surface": "overlay",
    "label": "foreground",
    "presence": "success",
    "border": "border"
  },
  "chip": {
    "surface": "overlay",
    "label": "foreground",
    "selected": "selected",
    "remove": "muted"
  },
  "card": {
    "surface": "surface",
    "border": "border",
    "title": "foreground",
    "description": "muted"
  },
  "glass": {
    "surface": "elevated",
    "border": "border",
    "highlight": "ambientPurple"
  },
  "navigation": {
    "selected": "selected",
    "label": "foreground",
    "icon": "muted",
    "active": "active",
    "hover": "hover"
  },
  "dropdown": {
    "surface": "overlay",
    "border": "border",
    "hover": "hover",
    "selected": "selected"
  },
  "popover": {
    "surface": "overlay",
    "border": "border",
    "text": "foreground"
  },
  "tooltip": {
    "surface": "elevated",
    "text": "foreground",
    "border": "border"
  },
  "dialog": {
    "surface": "overlay",
    "title": "foreground",
    "scrim": "background",
    "border": "border"
  },
  "drawer": {
    "surface": "overlay",
    "title": "foreground",
    "border": "border"
  },
  "toast": {
    "surface": "overlay",
    "success": "success",
    "error": "error",
    "warning": "warning",
    "information": "information",
    "text": "foreground"
  },
  "alert": {
    "success": "success",
    "error": "error",
    "warning": "warning",
    "information": "information"
  },
  "loading": {
    "indicator": "primary",
    "track": "border",
    "label": "muted"
  },
  "skeleton": {
    "base": "overlay",
    "highlight": "hover"
  },
  "empty": {
    "surface": "surface",
    "title": "foreground",
    "description": "muted"
  },
  "error-state": {
    "surface": "surface",
    "icon": "error",
    "label": "foreground"
  },
  "permission": {
    "surface": "surface",
    "icon": "warning",
    "label": "foreground"
  },
  "file-upload": {
    "surface": "surface",
    "border": "border",
    "active": "primary",
    "error": "error"
  },
  "calendar": {
    "surface": "surface",
    "today": "primary",
    "selected": "selected",
    "disabled": "disabled"
  },
  "date-picker": {
    "surface": "overlay",
    "focus": "focus",
    "selected": "selected"
  },
  "table": {
    "surface": "surface",
    "header": "elevated",
    "divider": "divider",
    "selected": "selected",
    "hover": "hover",
    "text": "foreground"
  },
  "filter": {
    "surface": "overlay",
    "active": "primary",
    "chip": "selected",
    "border": "border"
  },
  "pagination": {
    "active": "selected",
    "label": "foreground",
    "disabled": "disabled"
  },
  "chart": {
    "surface": "surface",
    "axis": "muted",
    "grid": "divider",
    "selection": "primary",
    "tooltip": "overlay"
  },
  "geography": {
    "surface": "surface",
    "marker": "accent",
    "selection": "primary",
    "label": "foreground"
  },
  "widget": {
    "surface": "elevated",
    "title": "foreground",
    "value": "foreground",
    "trend": "success"
  },
  "workflow": {
    "active": "primary",
    "complete": "success",
    "pending": "muted",
    "error": "error"
  }
};
export const componentTokens:Record<string,SemanticRole> = Object.fromEntries(
 Object.entries(componentFamilies).flatMap(([family,roles])=>Object.entries(roles).map(([name,role])=>[family+"/"+name,role]))
);
export const visualization = {
  series:[p.violet,p.teal,p.amber,p.indigo,p.emerald,p.coral],
  sequential:["#092C39","#006E78","#10C5CE","#B9F5F0"],
  diverging:["#A82B52","#FF9DB8","#DDE6F4","#56D6D2","#006E78"],
  gradientStart:p.violet,gradientEnd:p.indigo,gridDark:"#294659",gridLight:"#D6DDE9",
  axisDark:p.mist,axisLight:"#495C72",selection:p.emerald
} as const;
export const geometry = {
  space:[4,8,12,16,24,32,48,64],radius:[4,8,12,16,20,24],border:1,focus:2,
  icon:[16,20,24],stroke:2,touch:44,control:40,tableCompact:40,tableComfortable:48,
  sidebar:232,rail:64,header:64,contentMax:1600,gutter:24,grid:[4,8,12],
  breakpoints:[320,390,600,768,820,1024,1280,1440,1920]
} as const;
export const typography = {
  display:[40,48,700,-0.8],page:[32,40,700,-0.5],section:[24,32,600,-0.3],
  heading:[20,28,600,-0.2],body:[16,24,400,0],label:[14,20,600,0],
  caption:[12,16,400,0],helper:[12,18,400,0],error:[12,18,500,0],
  button:[14,20,600,0],input:[14,20,400,0],tableHeader:[12,18,600,0],
  tableCell:[14,20,400,0],navigation:[14,20,500,0],kpi:[32,40,700,-0.5],
  metric:[24,32,600,-0.2],chart:[12,16,500,0]
} as const;
export const materials = {
  solid:{opacity:1,blur:0,border:1,highlight:0,inner:0,shadow:0,grain:0},
  frosted:{opacity:0.94,blur:16,border:1,highlight:0.18,inner:0,shadow:12,grain:0},
  liquid:{opacity:0.88,blur:24,border:1,highlight:0.32,inner:2,shadow:20,grain:0.025}
} as const;
export const motion = {
  hover:[120,"cubic-bezier(.2,0,0,1)"],press:[80,"cubic-bezier(.2,0,0,1)"],
  focus:[0,"linear"],navigation:[180,"cubic-bezier(.2,0,0,1)"],collapse:[220,"cubic-bezier(.16,1,.3,1)"],
  dropdown:[150,"cubic-bezier(.16,1,.3,1)"],popover:[150,"cubic-bezier(.16,1,.3,1)"],
  tooltip:[150,"ease-out"],modal:[240,"cubic-bezier(.16,1,.3,1)"],drawer:[240,"cubic-bezier(.16,1,.3,1)"],
  toast:[180,"cubic-bezier(.2,0,0,1)"],loading:[0,"linear"],skeleton:[0,"linear"],
  progress:[480,"cubic-bezier(.16,1,.3,1)"],chart:[480,"cubic-bezier(.16,1,.3,1)"],
  theme:[180,"cubic-bezier(.2,0,0,1)"],page:[180,"ease-out"],spring:[0,"optional spring, no overshoot"],
  delay:[80,"linear"],stagger:[24,"linear"],reduced:[0,"linear"]
} as const;

export function systemScenes():Scene[] {
 const result:Scene[]=[];
 const board=(name:string,h:number,theme:"Light"|"Dark"="Dark")=>{
  const c=semantic[theme],s:Scene={name,width:1200,height:h,shapes:[],groups:{}};
  const add=(a:Shape)=>s.shapes.push(a);
  const rect=(name:string,x:number,y:number,w:number,h:number,fill:string,r=0,end?:string,stroke?:string,opacity=1,shadow=false,radial=false,blur=0)=>{
   add({kind:"rect",name,x,y,w,h,fill,radius:r,end,stroke,sw:1,opacity,shadow,radial,blur:blur||undefined});
  };
  const path=(name:string,x:number,y:number,w:number,h:number,d:string,fill?:string,stroke?:string,sw=2,end?:string,opacity=1)=>{
   add({kind:"path",name,x,y,w,h,d,fill,stroke,sw,end,opacity});
  };
  const text=(v:string,x:number,y:number,w:number,size:number,color:string=c.foreground,weight=400,lang:"en"|"fa"="en",align:"left"|"right"|"center"=lang==="fa"?"right":"left",lineHeight?:number,letterSpacing=0)=>{
   add({kind:"text",name:v.slice(0,40),x,y,w,h:Math.ceil((lineHeight??size*1.5)+4),value:v,size,fill:color,weight,lang,align,lineHeight,letterSpacing});
  };
  const icon=(name:string,x:number,y:number,size:number,color:string)=>{
   const d=lucide[name];if(!d)throw Error("Unknown Lucide "+name);
   let i=0;const k=size/24;
   path("Lucide / "+name,x,y,size,size,d.replace(/-?\d+(?:\.\d+)?/g,n=>String(Math.round(Number(n)*k*1000)/1000)),undefined,color,2*k);
  };
  const ambient=()=>{
   const dark=theme==="Dark";
   rect("Graphite canvas",0,0,1200,h,c.background,0,dark?"#10273A":"#E5E8F7");
   rect("Purple ambient",120,0,480,170,dark?"#6632A9":"#C5ADFA",0,c.background,undefined,.8,false,true);
   rect("Teal ambient",930,0,270,210,dark?"#006C61":"#B1EEDB",0,c.background,undefined,.86,false,true);
   rect("Lower emerald ambient",900,h-230,300,230,dark?"#006354":"#C5F2E4",0,c.background,undefined,.8,false,true);
   path("Curved light / upper",0,0,1200,145,"M0 85 C180 90 200 3 400 0 L710 0 C460 12 330 108 0 145 Z",dark?"#45217B":"#DBCEF8",undefined,0,dark?"#0C1928":"#F1F1FA",.23);
   path("Curved light / lower",850,h-125,350,125,"M0 125 C120 120 210 0 350 0 L350 125 Z",dark?"#163A55":"#D7D8F4",undefined,0,dark?"#00795E":"#B9EBDD",.36);
  };
  const panel=(name:string,x:number,y:number,w:number,h:number,material:"solid"|"frosted"|"liquid"="frosted")=>{
   const m=materials[material],dark=theme==="Dark";
   rect(name+" / surface",x,y,w,h,dark?c.elevated:c.surface,16,dark?c.surface:"#E9EDF9",c.border,m.opacity,true,false,m.blur);
   if(m.highlight)rect(name+" / edge",x+16,y+1,Math.min(w-32,108),2,dark?"#6B8C9D":p.white,1,dark?p.violet:p.lavender,undefined,m.highlight+.22);
   if(material==="liquid")rect(name+" / reflection",x+3,y+3,Math.min(w-6,100),38,dark?"#316876":"#FFFFFF",14,c.surface,undefined,.28,false,true);
  };
  const title=(title:string,sub:string)=>{text(title,28,20,1140,26,c.foreground,700);text(sub,28,61,1140,14,c.muted);};
  result.push(s);return {s,c,rect,path,text,icon,ambient,panel,title};
 };
 const mark=(b:ReturnType<typeof board>,x:number,y:number,size:number,color:string)=>{
  const k=size/32,d="M0 14 C4 4 12 1 18 7 L28 16 C32 21 25 27 20 22 L10 13 C7 10 4 12 0 14 Z M3 19 C8 25 15 27 21 21 L31 12 C35 7 28 2 23 6 L13 15 C9 19 6 20 3 19 Z";
  b.path("Proposed interlocking mark",x,y,size,size,d.replace(/-?\d+(?:\.\d+)?/g,n=>String(Number(n)*k)),color);
 };
 const a=board("02 Brand and background",620);a.ambient();a.title("CRM Project","Single visual authority · reconstructed brand and ambient layers");
 a.panel("Brand lockup",28,116,540,186,"liquid");mark(a,52,146,52,p.emerald);
 a.text("CRM Project",120,143,400,26,a.c.foreground,700);a.text("Customer Relationship Management",120,182,410,13,a.c.muted);
 a.rect("Compact mark field",52,231,44,44,p.deepGreen,12);mark(a,60,238,28,p.emerald);
 a.text("Compact mark / favicon · 8 px clear space",112,239,420,13,a.c.muted);
 a.panel("Navigation fragment",592,116,580,186,"frosted");
 a.icon("search",614,140,20,a.c.muted);a.text("Search everything…",646,137,360,15,a.c.muted);
 a.rect("Active navigation",612,180,260,40,a.c.selected,10,undefined,a.c.primary);
 a.icon("house",624,190,20,a.c.primary);a.text("Dashboard",656,187,190,15,a.c.foreground,600);
 a.icon("users",624,242,20,a.c.muted);a.text("Contacts",656,239,190,15,a.c.foreground,500);
 a.panel("Light counterpart",28,328,1144,260,"liquid");
 a.rect("Light canvas",44,350,520,220,semantic.Light.background,16,"#E6E7F5");
 a.rect("Lavender illumination",44,350,260,120,"#D0B9FA",20,semantic.Light.background,undefined,.75,false,true);
 a.rect("Mint illumination",330,440,234,130,"#A7E9D1",20,semantic.Light.background,undefined,.8,false,true);
 a.rect("Light surface",64,388,464,120,"#F8F9FF",14,"#E5E9F7",semantic.Light.border,.95,true,false,16);
 a.text("Light / same identity",82,404,420,20,semantic.Light.foreground,700);
 a.text("Opaque data surfaces retain readable contrast.",82,445,420,14,semantic.Light.muted);
 a.text("Dark source · graphite base, curved violet light, teal edge glow",592,380,550,16,a.c.foreground,600);
 a.text("Gradient layers remain editable. Texture is optional and omitted from data surfaces.",592,427,550,14,a.c.muted);
 a.rect("Light brand lockup",584,482,400,72,semantic.Light.surface,12,undefined,semantic.Light.border);
 a.rect("Light mark field",592,492,50,50,semantic.Light.selected,12);
 mark(a,602,502,30,primitive.deepGreen);a.text("CRM Project",656,498,300,20,semantic.Light.foreground,700);
 const f=board("03 Design foundations",590);f.ambient();f.title("Design foundations","Shared visual values · semantic roles · reusable interaction primitives");
 for(const [i,[name,detail]] of [["Identity","VR-03 · graphite, emerald, teal and violet"],["Semantics","Primitive values resolve through Light and Dark roles"],["Materials","Solid data surfaces · frosted navigation · selective liquid"],["Composition","Reusable controls and logical layout support both languages"]].entries()){
  const x=28+(i%2)*576,y=114+Math.floor(i/2)*220;
  f.panel(name,x,y,552,194,"frosted");f.text(name,x+18,y+18,510,20,f.c.foreground,700);
  f.text(detail,x+18,y+64,510,15,f.c.muted);
  f.rect("Foundation accent",x+18,y+120,110,8,[primitive.emerald,primitive.teal,primitive.violet,primitive.indigo][i],4);
 }
 const b=board("04 Color and theme",780);b.ambient();b.title("Color & theme","Proposed values · separate semantic collections for Light and Dark");
 let yy=112;
 for(const [name,value] of Object.entries(primitive)){
  const i=Object.keys(primitive).indexOf(name),x=28+(i%7)*164,y=yy+Math.floor(i/7)*90;
  b.rect(name,x,y,150,46,value,10,undefined,b.c.border);b.text(name+" "+value,x,y+49,156,11,b.c.muted,600);
 }
 yy=480;
 for(const theme of ["Light","Dark"] as const){
  b.text(theme+" semantic",28,yy,160,15,b.c.foreground,700);let i=0;
  for(const name of ["background","surface","elevated","overlay","primary","secondary","accent","focus","success","warning","error","information"] as const){
   const x=184+(i%6)*162,y=yy+Math.floor(i/6)*46;
   b.rect(name,x,y,24,24,semantic[theme][name],6,undefined,b.c.border);
   b.text(name,x+30,y+1,126,11,b.c.foreground,500);i++;
  }yy+=104;
 }
 const t=board("05 Typography",1100);t.ambient();t.title("Typography","Geist · Vazirmatn · weights 400 / 500 / 600 / 700");
 let ty=110;
 for(const [role,[size,line,weight,tracking]] of Object.entries(typography)){
  if(ty>1050)break;
  t.text(role+" · "+size+"/"+line+" · "+weight,28,ty+3,220,12,t.c.muted,600);
  t.text(({display:"Customer intelligence",page:"Sales dashboard",section:"Recent activity",heading:"Pipeline overview",body:"Review the latest account changes.",label:"Contact owner",caption:"Updated 10 minutes ago",helper:"Use your work email.",error:"Enter a valid email address.",button:"Create contact",input:"Search contacts",tableHeader:"Contact name",tableCell:"Avery Morgan",navigation:"Sales pipeline",kpi:"$327,000",metric:"32.4%",chart:"Jan · Feb · Mar"})[role]||role,260,ty,450,size,t.c.foreground,weight,"en","left",line,tracking);
  t.text(({display:"هوش مشتریان",page:"داشبورد فروش",section:"فعالیت‌های اخیر",heading:"نمای کلی خط فروش",body:"تغییرات اخیر حساب را بررسی کنید.",label:"مالک مخاطب",caption:"۱۰ دقیقه پیش به‌روز شد",helper:"از ایمیل کاری استفاده کنید.",error:"ایمیل معتبر وارد کنید.",button:"ایجاد مخاطب",input:"جستجوی مخاطبان",tableHeader:"نام مخاطب",tableCell:"اوری مورگان",navigation:"خط فروش",kpi:"۳۲۷٬۰۰۰ دلار",metric:"۳۲٫۴٪",chart:"ژانویه · فوریه"})[role]||role,750,ty,420,size,t.c.foreground,weight,"fa","right",line+2,0);
  ty+=Math.max(34,line+10);
 }
 const g=board("06 Geometry and layout",600);g.ambient();g.title("Geometry & layout","Spacing, radii, density and responsive dimensions");
 g.panel("Spacing",28,110,550,210);
 geometry.space.forEach((v,i)=>{g.rect("Space "+v,46+i*65,164,v,70,g.c.primary,3);g.text(String(v),46+i*65,244,56,12,g.c.muted);});
 g.panel("Radius",602,110,570,210);
 geometry.radius.forEach((v,i)=>{g.rect("Radius "+v,620+i*88,164,68,60,g.c.selected,v,undefined,g.c.primary);g.text(String(v),620+i*88,240,68,12,g.c.muted);});
 g.panel("Layout",28,346,1144,220);
 g.text("Sidebar 232 · rail 64 · header 64 · gutter 24 · 4 / 8 / 12 columns",48,366,1080,17,g.c.foreground,600);
 g.text("Controls 40 px · touch targets 44 px · table rows 40 / 48 px · border 1 px · focus 2 px",48,406,1080,15,g.c.muted);
 g.text("Breakpoints 320 / 390 / 600 / 768 / 820 / 1024 / 1280 / 1440 / 1920",48,448,1080,15,g.c.muted);
 g.text("Logical start and end govern reflow. Dense tables become lists or scroll within their region.",48,490,1080,14,g.c.muted);
 const m=board("07 Materials and background",660);m.ambient();m.title("Materials & background","Selective depth · opaque fallback for data and reduced transparency");
 (["solid","frosted","liquid"] as const).forEach((v,i)=>{
  const x=28+i*388;m.panel(v,x,120,366,260,v);m.text(v.toUpperCase(),x+18,138,326,18,m.c.foreground,700);
  m.icon(i===0?"database":i===1?"layers":"target",x+18,180,24,m.c.primary);
  const v2=materials[v];m.text("Fill "+v2.opacity+" · blur "+v2.blur+" px",x+18,226,326,14,m.c.muted);
  m.text("Border "+v2.border+" · shadow "+v2.shadow+" px",x+18,255,326,14,m.c.muted);
  m.text("Highlight "+v2.highlight+" · grain "+v2.grain,x+18,284,326,14,m.c.muted);
  m.rect("Material study / underlay",x+18,316,330,48,p.violet,8,p.teal);
  m.rect("Material study / overlay",x+30,322,306,36,m.c.surface,7,m.c.elevated,m.c.border,v2.opacity,!!v2.shadow,false,v2.blur);
 });
 m.panel("Material rules",28,406,1144,220);
 m.text("Background layers",48,424,1080,18,m.c.foreground,700);
 m.text("Graphite base → purple upper light → teal edge → curved lower region",48,460,1080,15,m.c.muted);
 m.text("Frosted navigation and overlays · selective liquid highlights · solid forms and tables",48,494,1080,15,m.c.muted);
 m.text("Native background blur and drop shadow are editable. Fine grain is a proposed CSS texture, omitted in native samples.",48,528,1080,14,m.c.muted);
 m.text("Reduced transparency and high contrast use opaque surfaces. Avoid continuous glow animation.",48,560,1080,14,m.c.muted);
 const ic=board("08 Iconography",800);ic.ambient();ic.title("Iconography","Lucide 0.468.0 · ISC / applicable Feather MIT · 24-unit viewBox");
 const names=["house","users","building-2","filter","handshake","workflow","file-text","package","list-todo","calendar-days","activity","chart-no-axes-combined","settings","shield","search","bell","user-round","moon","sun","monitor","circle-check","circle-x","triangle-alert","info","loader-circle","x","plus","layers","target","database","list-filter","panel-right","menu","command","globe","check","clock","sliders-horizontal","circle-help","log-out","chevron-down","chevrons-left","chevrons-right"];
 names.forEach((n,i)=>{
  const x=28+i%7*164,y=112+Math.floor(i/7)*96,col=visualization.series[i%6];
  ic.rect("Semantic icon well",x,y,40,40,col,12,undefined,undefined,.2);
  ic.icon(n,x+10,y+10,20,col);ic.text(n,x,y+45,156,11,ic.c.muted,500);
 });
 const mo=board("09 Motion",810);mo.ambient();mo.title("Motion","Proposed timing in milliseconds · reduced motion resolves immediately");
 let j=0;for(const [name,[duration,ease]] of Object.entries(motion)){
  const x=28+Math.floor(j/10)*384,y=110+(j%10)*65;
  mo.rect("Motion row",x,y,366,58,mo.c.surface,9,undefined,mo.c.border);
  mo.text(name+" · "+duration+" ms",x+12,y+5,340,14,mo.c.foreground,600);
  mo.text(ease,x+12,y+28,340,11,mo.c.muted);j++;
 }
 const v=board("10 Visualization",690);v.ambient();v.title("Visualization foundations","Meaningful series · labeled scales · solid chart backing");
 v.panel("Series",28,112,550,240,"solid");v.text("Series and gradients",46,126,510,18,v.c.foreground,700);
 visualization.series.forEach((c,i)=>v.rect("Series "+i,46+i*84,168,70,42,c,9));
 v.rect("Gradient",46,232,500,48,p.violet,10,p.indigo);
 v.panel("Sequential",602,112,570,240,"solid");v.text("Sequential / diverging",620,126,530,18,v.c.foreground,700);
 for(const [r,colors] of [visualization.sequential,visualization.diverging].entries())
  colors.forEach((c,i)=>v.rect("Scale",620+i*100,168+r*66,94,42,c,8,undefined,v.c.border));
 v.panel("Chart anatomy",28,380,1144,280,"solid");v.text("Trend / USD · illustrative data",46,396,1080,18,v.c.foreground,700);
 for(let i=0;i<4;i++){v.rect("Grid",84,456+i*48,1030,1,v.c.border);v.text(String(300-i*100)+"k",46,448+i*48,36,11,v.c.muted);}
 v.path("Won series",84,450,1030,150,"M0 110 C100 112 160 60 250 76 C350 94 410 24 515 42 C650 67 730 11 820 28 C910 43 960 3 1030 8",undefined,p.violet,3);
 v.path("Pipeline series",84,450,1030,150,"M0 136 C120 128 160 99 250 112 C380 130 430 74 515 84 C650 100 730 57 820 65 C920 84 960 42 1030 45",undefined,p.teal,3);
 v.text("● Won     ● Pipeline · direct labels and accessible data table required",84,620,1030,13,v.c.muted);
 const l=board("11 Localization and accessibility",580);l.ambient();l.title("Localization & accessibility","Logical layout · WCAG 2.2 AA target · reduced motion and opaque fallbacks");
 l.panel("LTR",28,114,550,220);l.text("English / LTR",48,130,490,17,l.c.foreground,700);
 l.icon("search",48,181,20,l.c.muted);l.text("Search contacts",80,175,450,16,l.c.foreground,500);
 l.text("June 1, 2026 · ID-1042",48,235,490,15,l.c.muted);
 l.panel("RTL",602,114,570,220);l.text("فارسی / راست به چپ",620,130,530,17,l.c.foreground,700,"fa");
 l.icon("search",1130,181,20,l.c.muted);l.text("جستجوی مخاطبان",620,175,500,16,l.c.foreground,500,"fa");
 l.text("۱۱ خرداد ۱۴۰۵ · ID-1042",620,235,530,15,l.c.muted,400,"fa");
 l.panel("Accessibility",28,360,1144,190,"solid");
 l.text("Focus 2 px · text 4.5:1 · large text 3:1 · non-text controls 3:1 · touch 44 px",48,380,1080,16,l.c.foreground,600);
 l.text("Keyboard order follows reading order. Preserve focus on close. Status includes a label and icon.",48,418,1080,14,l.c.muted);
 l.text("Mirror directional icons only. Keep URLs, email and technical IDs LTR. Reduced motion uses 0 ms.",48,451,1080,14,l.c.muted);
 const r=board("12 Representative controls",940);r.ambient();r.title("Representative component samples","Foundations only · future library and product screens remain deferred");
 const samples=[["Primary action","plus"],["Icon button","settings"],["Search input","search"],["Status","circle-check"],["Toast","triangle-alert"],["Dropdown","chevron-down"],["Dialog","shield"],["Progress","loader-circle"]];
 samples.forEach(([name,ic],i)=>{
  const x=28+i%4*288,y=112+Math.floor(i/4)*270;r.panel(name,x,y,270,244,i===4||i===6?"liquid":"frosted");
  r.text(name,x+14,y+12,240,15,r.c.foreground,700);
  if(i===7){r.rect("Track",x+16,y+102,230,8,r.c.border,4);r.rect("Value",x+16,y+102,150,8,r.c.primary,4);r.text("65%",x+16,y+126,220,14,r.c.muted);}
  else if(i===4){r.rect("Icon well",x+14,y+68,40,40,p.amber,12,undefined,undefined,.22);r.icon(ic,x+24,y+78,20,p.amber);
   r.text("Review changes",x+64,y+65,190,14,r.c.foreground,600);r.text("Check before continuing",x+64,y+91,190,11,r.c.muted);}
  else{r.rect("Control",x+14,y+68,i===1?40:238,42,i===0?r.c.primary:r.c.surface,10,undefined,r.c.border);
   r.icon(ic,x+24,y+79,20,i===0?r.c.onPrimary:r.c.primary);
   if(i!==1)r.text(["Create","","Search contacts","Active","","Options","Confirm changes"][i],x+54,y+77,190,13,i===0?r.c.onPrimary:r.c.foreground,600);}
  r.text("State / focus / disabled",x+14,y+186,242,11,r.c.muted);
 });
 r.panel("KPI sample",28,672,366,220,"liquid");
 r.rect("KPI icon well",46,692,36,36,p.violet,10,undefined,undefined,.22);r.icon("layers",54,700,20,p.violet);
 r.text("Won deal value",46,740,260,14,r.c.muted,500);r.text("$327,000",46,762,220,28,r.c.foreground,700);
 r.text("+12.8% vs previous period",46,810,270,13,r.c.primary,600);
 r.path("KPI sparkline",238,780,136,68,"M0 58 C14 62 22 40 36 44 C52 48 60 22 76 29 C96 41 110 8 136 4",undefined,p.emerald,3);
 r.panel("Notification sample",416,672,756,220,"frosted");
 r.text("Notifications",438,690,460,18,r.c.foreground,700);
 r.rect("Status well",438,734,40,40,p.violet,12,undefined,undefined,.22);r.icon("target",448,744,20,p.violet);
 r.text("Deal won",490,731,420,15,r.c.foreground,600);
 r.text("Harbor Systems · $54,600",490,755,470,14,r.c.muted);
 r.rect("Divider",438,790,706,1,r.c.border);
 r.text("View all notifications",438,814,440,14,r.c.accent,600);
 return result;
}

// R4.2 proposed tonal scales derived from the approved visual direction.
// Mix in sRGB for deterministic design proposals. Each tone is shown in the palette foundation.
export const toneSteps = [100,300,500,700,900] as const;
export const toneFamilies:Record<string,string> = {
 neutral:primitive.mist,graphite:primitive.graphite,emerald:primitive.emerald,teal:primitive.teal,
 cyan:"#38BDF8",violet:primitive.violet,indigo:primitive.indigo,blue:"#467BDF",
 green:"#26966C",amber:primitive.amber,orange:"#E87930",red:"#D94750",pink:primitive.coral,
 white:primitive.white,black:"#000000"
};
export function toneColor(base:string,step:number):string {
 const amount=step===500?0:step<500?(500-step)/500:(step-500)/650;
 const target=step<500?255:0;
 return "#"+[1,3,5].map(i=>Math.round(parseInt(base.slice(i,i+2),16)*(1-amount)+target*amount).toString(16).padStart(2,"0")).join("").toUpperCase();
}

// R4.2 semantic and typography aliases share the visual token authority.
export const roles42: Record<string,keyof typeof semantic.Dark> = {
 canvas:"background",backgroundElevated:"elevated",surfaceSecondary:"surface",surfaceInteractive:"hover",
 surfaceSelected:"selected",surfaceDisabled:"disabled",textPrimary:"foreground",textSecondary:"muted",
 textMuted:"muted",textDisabled:"muted",textInverse:"onPrimary",borderDefault:"border",
 borderSubtle:"divider",borderStrong:"muted",borderInteractive:"focus",secondary:"secondary",
 selection:"selected",scrim:"background",neutral:"muted",loading:"primary",progress:"primary",
 partialSuccess:"warning",actionRequired:"warning",pending:"muted",hovered:"hover",pressed:"pressed",focused:"focus",
 successForeground:"success",successBackground:"selected",successBorder:"success",successIcon:"success",
 errorForeground:"error",errorBackground:"overlay",errorBorder:"error",errorIcon:"error",
 warningForeground:"warning",warningBackground:"overlay",warningBorder:"warning",warningIcon:"warning",
 informationForeground:"information",informationBackground:"overlay",informationBorder:"information",informationIcon:"information"
};
export const typeAliases:Record<string,keyof typeof typography>={
 dialogTitle:"heading",heading1:"page",heading2:"section",heading3:"heading",bodyLarge:"body",
 bodySmall:"caption",placeholder:"input",notificationTitle:"heading",notificationDescription:"body",
 numeric:"metric",tabular:"tableCell",chartAxis:"chart",chartTooltip:"helper"
};
