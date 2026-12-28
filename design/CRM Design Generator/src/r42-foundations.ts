import { Scene, Shape, Theme3, Lang } from "./master-scene";
import { primitive as p, semantic, geometry, typography, materials, motion, visualization, reference } from "./visual-spec";
import { lucide } from "./lucide.generated";

export const sections = [
 ["Design System Guide","راهنمای سیستم طراحی"],["Brand Identity","هویت بصری"],
 ["Color & Theme System","رنگ و پوسته"],["Typography","تایپوگرافی"],
 ["Spacing & Sizing","فاصله و اندازه"],["Grid & Responsive Foundations","شبکه و طراحی واکنش‌گرا"],
 ["Radius, Borders & Elevation","گوشه، حاشیه و سایه"],["Background & Ambient Lighting","پس‌زمینه و نور محیطی"],
 ["Glass & Material System","سطوح و شیشه"],["Iconography","شمایل‌نگاری"],
 ["Motion & Animation","حرکت و پویانمایی"],["Semantic States & Feedback","وضعیت‌ها و بازخورد"],
 ["Data Visualization Foundations","مبانی مصورسازی داده"],["Localization & Bidirectionality","زبان و جهت نوشتار"],
 ["Accessibility","دسترس‌پذیری"],["Foundation Application Examples","نمونه‌های کاربردی"],
 ["Developer Handoff","تحویل به توسعه‌دهنده"],["Quality Validation","ارزیابی کیفیت"]
] as const;
export type Theme = Theme3;
export const combinations: {theme:Theme;lang:Lang}[]=[
 {theme:"Dark",lang:"en"},{theme:"Light",lang:"en"},{theme:"Dark",lang:"fa"},{theme:"Light",lang:"fa"}
];
export { roles42, typeAliases } from "./visual-spec";
const names:Record<string,string[]> = {
 solid:["Solid","ماتِ یکپارچه"],frosted:["Frosted","مات"],liquid:["Liquid","مایع"],
 success:["Success","موفق"],error:["Error","خطا"],warning:["Warning","هشدار"],information:["Information","اطلاعات"],
 neutral:["Neutral","خنثی"],loading:["Loading","در حال بارگیری"],progress:["Progress","پیشرفت"],
 partialSuccess:["Partial success","موفقیت نسبی"],actionRequired:["Action required","نیازمند اقدام"],
 selected:["Selected","انتخاب‌شده"],focused:["Focused","دارای تمرکز"],hovered:["Hovered","شناور"],
 pressed:["Pressed","فشرده"],pending:["Pending","در انتظار"],disabled:["Disabled","غیرفعال"]
};
const tr=(s:string,fa:boolean)=>names[s]?.[fa?1:0]??s;
const digits=(s:string,fa:boolean)=>fa?s.replace(/[0-9]/g,n=>"۰۱۲۳۴۵۶۷۸۹"[+n]):s;

// The same scene data drives native layers and the local preview.
export function foundation42(index:number,theme:Theme,lang:Lang):Scene {
 const c=semantic[theme],fa=lang==="fa",dark=theme==="Dark",pick=(en:string,per:string)=>fa?per:en;
 const s:Scene={name:String(index+1).padStart(2,"0")+" / "+sections[index][fa?1:0]+" / "+theme+" / "+lang,width:1200,height:760,shapes:[]};
 const rect=(name:string,x:number,y:number,w:number,h:number,fill:string,r=0,stroke?:string,end?:string,opacity=1,radial=false,shadow=false,blur=0)=>{
  s.shapes.push({kind:"rect",name,x,y,w,h,fill,radius:r,stroke,sw:1,end,opacity,radial,shadow,blur});
 };
 const text=(v:string,x:number,y:number,w:number,size=16,fill:string=c.foreground,weight=400)=>{
  const t:Shape={kind:"text",name:v.slice(0,40),x,y,w,h:Math.ceil(size*1.6)+4,value:v,size,fill,weight,lang,align:fa?"right":"left",lineHeight:Math.ceil(size*1.4)+(fa?2:0),letterSpacing:0};
  s.shapes.push(t);
 };
 const path=(name:string,x:number,y:number,w:number,h:number,d:string,fill?:string,stroke?:string,sw=2,end?:string,opacity=1)=>{
  s.shapes.push({kind:"path",name,x,y,w,h,d,fill,stroke,sw,end,opacity});
 };
 const icon=(name:string,x:number,y:number,color:string,size=24)=>{
  const d=lucide[name];if(!d)throw Error("Missing Lucide "+name);
  const k=size/24;path("Lucide / "+name,x,y,size,size,d.replace(/-?\d+(?:\.\d+)?/g,n=>String(Math.round(+n*k*1000)/1000)),undefined,color,2*k);
 };
 const panel=(name:string,x:number,y:number,w:number,h:number,material:"solid"|"frosted"|"liquid"="frosted")=>{
  const m=materials[material];
  if(material!=="solid")rect(name+" / shadow",x+2,y+5,w,h,dark?"#07131F":"#CBD2E7",17,undefined,undefined,.40);
  rect(name+" / surface",x,y,w,h,material==="solid"?c.surface:c.elevated,16,dark?"#3B5667":"#B8C6DA",
   material==="solid"?undefined:dark?"#102536":"#E3E8F7",m.opacity,false,!!m.shadow,m.blur);
  if(m.highlight){
   rect(name+" / edge light",x+16,y+1,Math.min(120,w-32),2,dark?"#79A6AF":"#FFFFFF",1,undefined,dark?p.violet:p.lavender,m.highlight+.32);
   rect(name+" / reflection",x+3,y+3,Math.min(120,w-6),Math.min(45,h-6),dark?"#34576A":"#FFFFFF",13,undefined,c.surface,.23,true);
  }
 };
 const heading=(en:string,per:string)=>text(pick(en,per),32,0,1136,19,c.foreground,700);
 const note=(en:string,per:string)=>text(pick(en,per),32,706,1136,13,c.muted);
 const mark=(x:number,y:number,color:string)=>path("CRM / temporary symbol",x,y,44,36,"M0 19 C6 4 17 0 25 8 L40 23 C45 30 36 36 29 30 L14 16 C10 12 5 15 0 19 Z M4 25 C11 34 21 38 30 29 L43 16 C49 8 40 2 33 8 L19 21 C13 26 9 28 4 25 Z",color);
 rect("Canvas",0,0,1200,760,c.background,0,undefined,dark?"#10273A":"#E5E8F7");
 rect("Violet ambient",0,0,700,245,c.ambientPurple,0,undefined,c.background,.90,true);
 rect("Emerald ambient",790,0,410,280,c.ambientTeal,0,undefined,c.background,.95,true);
 rect("Lower teal ambient",900,480,300,280,c.ambientTeal,0,undefined,c.background,.72,true);
 path("Curved ambient",0,0,1200,100,"M0 92 C160 120 230 0 410 0 L710 0 C470 12 330 125 0 132 Z",dark?"#45217B":"#DBCEF8",undefined,0,c.background,.24);
 text(sections[index][fa?1:0],32,20,1136,30,c.foreground,700);
 text(pick("CRM / Design foundations · Proposed R4.2","CRM / مبانی طراحی · پیشنهاد R4.2"),32,67,1136,14,c.muted);
 const label=(v:string,x:number,y:number,w:number)=>text(v,x,y,w,14,c.muted,500);
 const swatch=(name:string,x:number,y:number,col:string,w=170)=>{
  rect(name,x,y,w,50,col,10,c.border);text(name,x,y+55,w,13,c.foreground,500);
 };

 const contentStart=s.shapes.length;
 switch(index){
 case 0:
  panel("Guide",32,120,552,520);panel("Governance",608,120,560,520);
  text(pick("Reading this system","راهنمای استفاده"),52,142,510,22,c.foreground,700);
  [pick("01  Foundations and tokens","۰۱  مبانی و توکن‌ها"),pick("02  Reusable assets and examples","۰۲  دارایی‌ها و نمونه‌های قابل استفاده مجدد"),pick("03  Review and approval","۰۳  بازبینی و تأیید")].forEach((v,i)=>text(v,52,208+i*88,510,17));
  text(pick("Ownership and status","مالکیت و وضعیت"),628,142,510,22,c.foreground,700);
  text(pick("VR-03 · Sole visual reference","VR-03 · تنها مرجع بصری"),628,210,510,17);
  text(pick("Values are proposals pending approval.","مقادیر تا زمان تأیید پیشنهادی هستند."),628,270,510,16);
  text(pick("Use logical spacing and semantic roles.","از فاصله‌گذاری منطقی و نقش‌های معنایی استفاده کنید."),628,330,510,16);
  break;
 case 1:
  panel("Symbol",32,120,552,240);panel("Lockup",608,120,560,240);
  mark(64,160,p.emerald);text("CRM Project",128,154,410,28,c.foreground,700);
  text(pick("Temporary wordmark","نشان نوشتاری موقت"),64,242,480,16,c.muted);
  mark(640,160,c.foreground);text(pick("CRM Project","پروژه CRM"),704,154,420,26,c.foreground,700);
  text(pick("Horizontal lockup · clear space ½ symbol","ترکیب افقی · حریم خالی نصف نماد"),640,242,510,15,c.muted);
  ["Mono","Min 24 px","Avoid stretch"].forEach((v,i)=>{
   panel(v,32+i*380,388,356,244,"solid");
   if(i===2)path("Incorrect stretched mark",812,416,110,36,"M0 19 C15 4 43 0 62 8 L100 23 C112 30 90 36 73 30 L35 16 C25 12 12 15 0 19 Z M10 25 C28 34 52 38 75 29 L108 16 C122 8 100 2 82 8 L48 21 C32 26 15 28 10 25 Z",p.emerald);
   else mark(52+i*380,416,i===0?c.foreground:p.emerald);
   text([pick("Monochrome","تک‌رنگ"),pick("Minimum symbol size · 24 px","حداقل اندازه نماد · ۲۴ پیکسل"),pick("Incorrect · distorted symbol","نادرست · تغییر شکل نماد")][i],52+i*380,498,320,16);
   if(i===2)rect("Incorrect distortion",52+i*380,550,110,4,p.coral);
  });break;
 case 2:{
  const entries=Object.entries(c);
  entries.forEach(([key,value],i)=>{const x=32+(i%6)*190,y=124+Math.floor(i/6)*108;
   swatch(key,x,y,value,170);
  });break;}
 case 3:
  Object.entries(typography).forEach(([key,[size,line,weight,tracking]],i)=>{
   const x=32+Math.floor(i/6)*380,y=118+(i%6)*96;
   text(key+" · "+size+"/"+line+" · "+weight,x,y,350,14,c.muted,500);
   text(pick("Overview","نمای کلی"),x,y+21,350,size,c.foreground,weight);
   void tracking;
  });break;
 case 4:
 geometry.space.forEach((v,i)=>{const y=124+i*74;
  text(v+" px",32,y,120,16,c.foreground,600);rect("Spacing "+v,166,y+5,v*6,18,c.primary,5);
 });
 text(pick("Control 40 · touch target 44 · table rows 40 / 48","کنترل ۴۰ · هدف لمسی ۴۴ · ردیف جدول ۴۰ / ۴۸"),650,170,500,18);
 text(pick("Use 16 px card padding and 24 px page gutters.","فاصله داخلی کارت ۱۶ و فاصله صفحه ۲۴ پیکسل."),650,250,500,16,c.muted);
 break;
 case 5:
 [320,390,600,768,820,1024,1280,1440,1920,2560].forEach((v,i)=>{
  const x=32+(i%5)*228,y=130+Math.floor(i/5)*236,cols=v<600?4:v<1024?8:12;
  panel("Viewport",x,y,210,208,"solid");text(v+" px · "+cols,x+12,y+12,186,15);
  for(let k=0;k<cols;k++)rect("Column",x+12+k*(186/cols),y+64,Math.max(3,186/cols-4),102,c.primary,3,undefined,undefined,.45);
 });
 break;
 case 6:
 geometry.radius.forEach((v,i)=>{const x=32+(i%3)*380,y=130+Math.floor(i/3)*250;
  panel("Radius",x,y,350,222,"solid");rect("Radius sample",x+20,y+48,150,108,c.surface,v,c.border,undefined,1,false,true);
  text("R "+v+" px",x+20,y+12,300,16,c.foreground,600);
  text(pick("1 px border · soft elevation","حاشیه ۱ پیکسل · سایه نرم"),x+20,y+170,310,13,c.muted);
 });break;
 case 7:
 [pick("Authenticated shell","پوسته پس از ورود"),pick("Authentication","ورود"),pick("Analytics","تحلیل داده"),pick("Operational content","محتوای عملیاتی")].forEach((v,i)=>{
  const x=32+(i%2)*576,y=124+Math.floor(i/2)*278;
  panel(v,x,y,552,254,"solid");
  rect("Ambient violet",x+8,y+42,280,130,c.ambientPurple,30,undefined,c.background,.85,true);
  rect("Ambient emerald",x+270,y+70,270,160,c.ambientTeal,30,undefined,c.background,.85,true);
  path("Curved light",x+8,y+50,520,120,"M0 70 C100 95 150 0 270 10 C380 20 430 100 520 45 L520 100 C350 150 220 50 0 105 Z",c.ambientPurple,undefined,0,c.ambientTeal,.45);
  text(v,x+16,y+10,520,17,c.foreground,600);
  if(i===0){
   rect("Navigation rail",x+24,y+52,82,180,c.surface,10,c.border);
   for(let k=0;k<4;k++)rect("Navigation item",x+34,y+70+k*36,62,24,k===1?c.selected:c.elevated,6);
   rect("Shell content",x+118,y+52,408,180,c.surface,12,c.border);
   rect("Header",x+130,y+64,384,28,c.elevated,8);
  }else if(i===1){
   rect("Authentication surface",x+145,y+53,262,178,c.elevated,14,c.border);
   text(pick("Sign in","ورود"),x+160,y+63,232,18,c.foreground,700);
   rect("Field",x+163,y+105,226,28,c.surface,7,c.border);
   rect("Action",x+163,y+152,226,32,c.primary,8);
  }else if(i===2){
   for(let k=0;k<3;k++)rect("Metric",x+24+k*169,y+52,155,48,c.elevated,9,c.border);
   rect("Chart surface",x+24,y+112,493,120,c.surface,10,c.border);
   for(let k=0;k<3;k++)path("Series",x+40,y+130+k*15,450,50,"M0 38 C80 42 100 5 180 20 C270 35 360 0 450 8",undefined,visualization.series[k],2);
  }else{
   rect("Operational surface",x+24,y+52,493,180,c.surface,10,c.border);
   for(let k=0;k<4;k++)rect("Data row",x+36,y+66+k*38,469,30,k===0?c.elevated:c.surface,5,c.divider);
  }
 });break;
 case 8:
 (["solid","frosted","liquid"] as const).forEach((m,i)=>{
  const x=32+i*380;rect("Ambient",x,130,352,440,c.ambientPurple,20,undefined,c.ambientTeal);
  panel(m,x+18,200,316,280,m);text(tr(m,fa),x+38,222,272,20,c.foreground,700);
  text(materials[m].opacity+" · "+materials[m].blur+" px",x+38,284,272,16,c.muted);
  text(pick("Opaque fallback for dense data","جایگزین مات برای داده‌های متراکم"),x+38,358,272,14);
 });break;
 case 9:
 Object.keys(lucide).slice(0,40).forEach((v,i)=>{
  const x=32+(i%8)*142,y=125+Math.floor(i/8)*103;
  rect("Icon well",x,y,124,62,c.surface,12,c.border);icon(v,x+48,y+19,c.primary);
  text(v,x,y+64,130,12,c.muted);
 });break;
 case 10:
 Object.entries(motion).slice(0,20).forEach(([key,[ms,ease]],i)=>{
  const x=32+Math.floor(i/10)*570,y=122+(i%10)*53;
  text(key+" · "+ms+" ms",x,y,250,15,c.foreground,600);
  text(String(ease),x+250,y,300,12,c.muted);
 });break;
 case 11:
 ["success","error","warning","information","neutral","loading","progress","partialSuccess","actionRequired","selected","focused","hovered","pressed","pending","disabled"].forEach((key,i)=>{
  const x=32+(i%3)*380,y=122+Math.floor(i/3)*105;
  const col=key==="error"?c.error:key==="success"?c.success:key==="warning"?c.warning:key==="information"?c.information:c.primary;
  panel(key,x,y,354,90,"frosted");rect("Status icon well",x+12,y+20,42,42,c.surface,12,c.border);
  icon(key==="error"?"circle-x":key==="warning"?"triangle-alert":key==="success"?"circle-check":"info",x+21,y+29,col);
  text(tr(key,fa),x+68,y+22,270,16,col,600);
 });break;

 case 12:{
 const charts=[
  ["Line","خط"],["Area","مساحت"],["Multi-series","چند سری"],["Bar","میله‌ای"],
  ["Horizontal bar","میله افقی"],["Stacked","انباشته"],["Donut / goal","حلقه هدف"],["Heatmap","نقشه حرارتی"],
  ["Scatter","پراکندگی"],["Funnel","قیف"],["Progress","پیشرفت"],["Geographic","جغرافیایی"]
 ];
 charts.forEach(([en,per],i)=>{
  const x=32+i%4*285,y=120+Math.floor(i/4)*176,w=270;
  panel(en,x,y,w,162,"solid");text(fa?per:en,x+12,y+8,w-24,15,c.foreground,600);
  for(let k=0;k<3;k++)rect("Grid",x+16,y+57+k*29,236,1,c.divider);
  const colors=visualization.series;
  if(i<3){
   const d="M0 68 C20 64 30 42 54 48 C80 57 98 18 124 30 C152 43 180 4 232 8";
   if(i===1)path("Area",x+18,y+47,232,72,d+" L232 76 L0 76 Z",colors[0],undefined,0,undefined,.23);
   path("Series",x+18,y+47,232,72,d,undefined,colors[0],2.5);
   if(i===2)for(let k=1;k<3;k++)path("Series",x+18,y+47+k*12,232,72,d,undefined,colors[k],2);
  }else if(i===3||i===5){
   for(let k=0;k<6;k++){const h=22+(k*17)%65;
    rect("Bar",x+22+k*38,y+136-h,24,h,colors[k],3);
    if(i===5)rect("Stack",x+22+k*38,y+136-h-12,24,12,colors[(k+2)%6],2);
   }
  }else if(i===4||i===9||i===10){
   for(let k=0;k<3;k++){const w=205-k*48;rect("Value",x+22+(i===9?(205-w)/2:0),y+53+k*28,w,15,colors[k],5);}
  }else if(i===6){
   path("Goal ring",x+95,y+44,76,76,"M38 0 C59 0 76 17 76 38 C76 59 59 76 38 76 C17 76 0 59 0 38 C0 17 17 0 38 0",undefined,colors[0],7);
   text("65%",x+107,y+65,65,16,c.foreground,600);
  }else if(i===7){
   for(let k=0;k<24;k++)rect("Heat cell",x+20+k%8*29,y+49+Math.floor(k/8)*28,24,23,colors[k%6],3,undefined,undefined,.35+(k%4)*.18);
  }else if(i===8){
   for(let k=0;k<16;k++)rect("Point",x+22+(k*41)%220,y+46+(k*23)%80,7,7,colors[k%3],4);
  }else{
   path("Schematic geography",x+22,y+48,220,82,"M0 22 L24 4 L62 12 L78 32 L58 42 L36 32 L22 54 L8 44 Z M92 16 L126 4 L166 18 L200 12 L220 32 L194 42 L166 34 L146 68 L124 56 L116 32 Z",c.divider);
   for(const [dx,dy] of [[42,25],[125,22],[165,34]])rect("Country marker",x+22+dx,y+48+dy,8,8,colors[1],4);
  }
 });break;}
 case 13:
 panel("Logical direction",32,120,552,510);panel("Formatting",608,120,560,510);
 text(pick("Logical start and end","آغاز و پایان منطقی"),52,142,510,22,c.foreground,700);
 text(pick("Navigation at start · actions at end","ناوبری در آغاز · اقدام‌ها در پایان"),52,205,510,16);
 rect("Navigation",52,270,120,180,c.selected,12,c.border);rect("Content",188,270,362,180,c.surface,12,c.border);
 text(pick("Navigation","ناوبری"),62,280,100,14);text(pick("Content","محتوا"),202,280,330,16);
 text(pick("Mirror arrows only. Keep search and URLs unchanged.","فقط پیکان‌ها قرینه شوند. جستجو و نشانی‌ها ثابت بمانند."),52,494,510,15,c.muted);
 text(pick("Dates and mixed content","تاریخ و متن ترکیبی"),628,142,510,22,c.foreground,700);
 [pick("June 1, 2026","۱۱ خرداد ۱۴۰۵"),digits("1,234.50",fa),digits("65%",fa),"sales@example.com","CRM-1042"].forEach((v,i)=>text(v,628,212+i*64,510,17,c.foreground,500));
 break;
 case 14:
 panel("Focus",32,120,552,510);panel("Contrast",608,120,560,510);
 text(pick("Visible focus","تمرکز قابل مشاهده"),52,142,510,22,c.foreground,700);
 rect("Focus ring",70,222,210,56,c.focus,14);rect("Button",72,224,206,52,c.surface,12);
 text(pick("Continue","ادامه"),88,236,174,17);text(pick("2 px ring · 44 px touch target","حاشیه ۲ پیکسل · هدف لمسی ۴۴ پیکسل"),52,318,510,16);
 text(pick("Keyboard order follows reading order.","ترتیب صفحه‌کلید از ترتیب خواندن پیروی می‌کند."),52,382,510,15);
 text(pick("Contrast and feedback","کنتراست و بازخورد"),628,142,510,22,c.foreground,700);
 [pick("Text ≥ 4.5:1 · large text ≥ 3:1","متن ≥ ۴٫۵:۱ · متن بزرگ ≥ ۳:۱"),pick("Controls and focus ≥ 3:1","کنترل و تمرکز ≥ ۳:۱"),pick("Use icon + label for status","برای وضعیت از شمایل و متن استفاده شود"),pick("Reduced motion: 0 ms","حرکت کاهش‌یافته: ۰ میلی‌ثانیه")].forEach((v,i)=>text(v,628,214+i*78,510,16));
 break;
 case 15:
 [pick("KPI card","کارت شاخص"),pick("Toast","پیام گذرا"),pick("Navigation","ناوبری"),pick("Dialog surface","سطح گفت‌وگو")].forEach((v,i)=>{
  const x=32+i%2*576,y=120+Math.floor(i/2)*278;
  if(i===1){
   rect("Toast ambient",x,y,552,252,c.ambientPurple,18,undefined,c.ambientTeal);
   panel(v,x+22,y+54,508,142,"liquid");
   rect("Success icon well",x+38,y+74,44,44,c.selected,12,c.border);icon("circle-check",x+48,y+84,c.success);
   text(pick("Changes saved","تغییرات ذخیره شد"),x+96,y+69,350,18,c.foreground,700);
   text(pick("Contact details were updated.","جزئیات مخاطب به‌روز شد."),x+96,y+104,350,15,c.muted);
   icon("x",x+490,y+74,c.muted,20);
   return;
  }
  panel(v,x,y,552,252,i===0||i===3?"liquid":"frosted");
  if(i===0){
   rect("Metric icon well",x+20,y+22,44,44,c.selected,12,c.border);icon("layers",x+30,y+32,c.primary);
   text(pick("Won deal value","ارزش معاملات موفق"),x+80,y+22,440,17,c.muted,500);
   text(digits("$327,000",fa),x+20,y+95,280,34,c.foreground,700);
   text(pick("+12.8% vs previous period","+۱۲٫۸٪ نسبت به دوره قبل"),x+20,y+161,300,14,c.success,600);
   path("Sparkline",x+305,y+98,220,95,"M0 86 C35 88 60 40 95 54 C140 68 175 10 220 4",undefined,c.primary,3);
  }else if(i===2){
   text(pick("Workspace navigation","ناوبری فضای کاری"),x+20,y+16,510,18,c.foreground,700);
   [pick("Dashboard","داشبورد"),pick("Contacts","مخاطبان"),pick("Companies","شرکت‌ها")].forEach((v,j)=>{
    if(j===1)rect("Selected navigation",x+16,y+60+j*48,520,42,c.selected,10,c.border);
    icon(["house","users","building-2"][j],x+28,y+69+j*48,j===1?c.primary:c.muted,22);
    text(v,x+64,y+65+j*48,450,16,j===1?c.primary:c.foreground,600);
   });
  }else{
   text(pick("Confirm changes","تأیید تغییرات"),x+20,y+20,500,22,c.foreground,700);
   text(pick("Review the details before continuing.","پیش از ادامه جزئیات را بررسی کنید."),x+20,y+68,500,16,c.muted);
   rect("Divider",x+20,y+122,510,1,c.divider);
   rect("Cancel",x+20,y+156,130,44,c.surface,10,c.border);text(pick("Cancel","انصراف"),x+34,y+163,102,15);
   rect("Confirm",x+360,y+156,170,44,c.primary,10);text(pick("Confirm","تأیید"),x+376,y+163,140,15,c.onPrimary,600);
  }
 });break;
 case 16:
 case 17:
 panel("Handoff",32,120,1136,510);
 text(index===16?pick("Implementation mapping","نگاشت پیاده‌سازی"):pick("Validation checklist","فهرست ارزیابی"),52,140,1090,22,c.foreground,700);
 (index===16?[
  pick("Tokens → CSS custom properties · System resolves to Light or Dark","توکن‌ها به متغیرهای CSS نگاشت می‌شوند · پوسته سیستم به روشن یا تیره تبدیل می‌شود"),
  pick("Glass → backdrop-filter with opaque fallback","شیشه با backdrop-filter و جایگزین مات"),
  pick("Motion → CSS transitions · ECharts for charts · respect reduced motion","حرکت با CSS و نمودار با ECharts · رعایت کاهش حرکت"),
  pick("Layout → logical CSS properties · isolate identifiers with bidi isolation","چیدمان با ویژگی‌های منطقی CSS · جداسازی جهت شناسه‌ها")
 ]:[
  pick("Reference hash and ownership verified locally","هش مرجع و مالکیت به‌صورت محلی بررسی می‌شود"),
  pick("Review native bindings, fonts and effects in Figma","اتصال‌ها، فونت‌ها و جلوه‌ها را در فیگما بررسی کنید"),
  pick("Check both themes and locales at all validation widths","هر دو پوسته و زبان را در عرض‌های آزمون بررسی کنید"),
  pick("Native review and Product Owner approval remain pending","بازبینی بومی و تأیید مالک محصول در انتظار است")
 ]).forEach((v,i)=>{rect("Row divider",52,205+i*96,1090,1,c.divider);text(v,64,222+i*96,1060,17,c.foreground);});
 break;
 default: throw Error("Unknown foundation index");
 }
 if(fa&&index!==12){for(const shape of s.shapes.slice(contentStart))shape.x=1200-shape.x-shape.w;}
 note("Proposed foundation · inspect native rendering and interaction before approval.","مبنای پیشنهادی · پیش از تأیید، نمایش و تعامل در فیگما بررسی شود.");
 return s;
}
export function foundations42():Scene[]{return sections.flatMap((_,i)=>combinations.map(({theme,lang})=>foundation42(i,theme,lang)));}

export function palette42(theme:Theme,lang:Lang):Scene{
 const {toneFamilies,toneSteps,toneColor}=requireSpec();
 const c=semantic[theme],fa=lang==="fa";
 const s:Scene={name:"03 / "+(fa?"مقیاس رنگ":"Tonal scales")+" / "+theme+" / "+lang,width:1200,height:760,shapes:[]};
 const rect=(name:string,x:number,y:number,w:number,h:number,fill:string)=>s.shapes.push({kind:"rect",name,x,y,w,h,fill,radius:5});
 const text=(v:string,x:number,y:number,w:number,size:number)=>s.shapes.push({kind:"text",name:v,x,y,w,h:size*2,value:v,fill:c.foreground,size,weight:500,lang,align:fa?"right":"left"});
 rect("Canvas",0,0,1200,760,c.background);text(fa?"مقیاس‌های رنگ پیشنهادی":"Proposed tonal scales",32,20,1136,28);
 Object.entries(toneFamilies).forEach(([name,base],i)=>{
  const x=32+Math.floor(i/5)*380,y=100+(i%5)*126;
  text(name,x,y,340,15);toneSteps.forEach((v,j)=>{rect(name+"/"+v,x+j*68,y+30,62,48,toneColor(base,v));text(String(v),x+j*68,y+82,62,12);});
 });
 return s;
}
import { toneFamilies, toneSteps, toneColor } from "./visual-spec";
function requireSpec(){return {toneFamilies,toneSteps,toneColor};}

export function responsive42(width:number,theme:Theme,lang:Lang):Scene{
 const c=semantic[theme],fa=lang==="fa",mobile=width<600,tablet=width<1024;
 const s:Scene={name:"06 / "+width+" / "+theme+" / "+lang,width,height:640,shapes:[],groups:{}};
 const rect=(name:string,x:number,y:number,w:number,h:number,fill:string,r=0,stroke?:string)=>s.shapes.push({kind:"rect",name,x,y,w,h,fill,radius:r,stroke,sw:1});
 const txt=(v:string,x:number,y:number,w:number,size:number,color:string=c.foreground)=>s.shapes.push({kind:"text",name:v,x,y,w,h:size*2,value:v,size,weight:500,fill:color,lang,align:fa?"right":"left"});
 const side=mobile?0:tablet?64:200,pad=mobile?16:24;
 const start=fa?pad:side+pad,available=width-side-2*pad;
 rect("Canvas",0,0,width,640,c.background);
 s.shapes.push({kind:"rect",name:"Violet ambient",x:0,y:0,w:width*.62,h:126,fill:c.ambientPurple,end:c.background,radial:true,opacity:.85});
 s.shapes.push({kind:"rect",name:"Emerald ambient",x:width*.58,y:0,w:width*.42,h:190,fill:c.ambientTeal,end:c.background,radial:true,opacity:.85});
 if(side){const x=fa?width-side:0;rect("Navigation",x+4,8,side-8,624,c.surface,16,c.border);
  rect("Selected navigation",x+8,78,side-16,40,c.selected,10);
  txt(tablet?"CRM":"CRM Project",x+12,18,side-24,16);
  txt(tablet?"●":fa?"مخاطبان":"Contacts",x+12,86,side-24,14,c.primary);
 }else{rect("Navigation trigger",fa?width-60:16,14,44,44,c.surface,12,c.border);s.shapes.push({kind:"path",name:"Lucide / menu",x:fa?width-50:26,y:24,w:24,h:24,d:lucide.menu,stroke:c.foreground,sw:2});}
 rect("Header",start,mobile?74:16,available,48,c.elevated,12,c.border);
 txt(fa?"جستجوی مخاطبان":"Search contacts",start+12,mobile?82:24,available-24,15,c.muted);
 const y=mobile?138:84;
 txt(fa?"نمای کلی مشتریان":"Customer overview",start,y,available,22);
 const cols=mobile?1:2,gap=12,cell=(available-(cols-1)*gap)/cols;
 for(let i=0;i<2;i++){
  const x=start+(i%cols)*(cell+gap),yy=y+48+Math.floor(i/cols)*116;
  const from=s.shapes.length,key="Responsive/card/"+i;
  rect("Metric card",x,yy,cell,104,c.elevated,16,c.border);
  s.groups![key]={x,y:yy,w:cell,h:104};
  txt(i?(fa?"مخاطبان فعال":"Active contacts"):(fa?"ارزش معاملات":"Deal value"),x+14,yy+12,cell-28,15,c.muted);
  txt(i?(fa?"۱۲۸":"128"):(fa?"۳۲۷٬۰۰۰":"327,000"),x+14,yy+40,cell-28,25);
  for(const shape of s.shapes.slice(from))shape.group=key;
 }
 const yy=y+48+Math.ceil(2/cols)*116;
 rect("Content surface",start,yy,available,Math.min(190,624-yy),c.surface,16,c.border);
 txt(fa?"فعالیت‌های اخیر":"Recent activity",start+14,yy+14,available-28,17);
 rect("Activity divider",start+14,yy+51,available-28,1,c.divider);
 rect("Status",fa?start+available-32:start+14,yy+70,16,16,c.primary,8);
 txt(fa?"تغییرات مخاطب ذخیره شد":"Contact changes saved",fa?start+14:start+40,yy+62,available-56,14,c.muted);
 return s;
}

export function applicationDetails42(theme:Theme,lang:Lang):Scene{
 const c=semantic[theme],fa=lang==="fa",s:Scene={name:"16 / Controls and feedback / "+theme+" / "+lang,width:1200,height:760,shapes:[]};
 const rect=(name:string,x:number,y:number,w:number,h:number,fill:string,r=0,stroke?:string)=>s.shapes.push({kind:"rect",name,x,y,w,h,fill,radius:r,stroke,sw:1});
 const txt=(v:string,x:number,y:number,w:number,size:number,color:string=c.foreground,weight=500)=>s.shapes.push({kind:"text",name:v,x,y,w,h:size*2,value:v,size,weight,fill:color,lang,align:fa?"right":"left"});
 const icon=(name:string,x:number,y:number,color:string)=>{
  const d=lucide[name];if(!d)throw Error(name);
  s.shapes.push({kind:"path",name:"Lucide / "+name,x,y,w:24,h:24,d,stroke:color,sw:2});
 };
 rect("Canvas",0,0,1200,760,c.background);
 s.shapes.push({kind:"rect",name:"Ambient",x:0,y:0,w:600,h:110,fill:c.ambientPurple,end:c.background,radial:true,opacity:.85});
 txt(fa?"کنترل‌ها و بازخورد":"Controls & feedback",32,18,1136,28,c.foreground,700);
 txt(fa?"نمونه‌های مشترک · داده آزمایشی":"Shared examples · synthetic data",32,66,1136,14,c.muted);
 const examples=[
  ["Primary button","دکمه اصلی","Create contact","ایجاد مخاطب","plus"],
  ["Secondary button","دکمه دوم","Cancel","انصراف","x"],
  ["Input","ورودی","Contact name","نام مخاطب","user-round"],
  ["Search","جستجو","Search contacts","جستجوی مخاطبان","search"],
  ["Icon button","دکمه شمایلی","Settings","تنظیمات","settings"],
  ["Filter trigger","فیلتر","Filter","فیلتر","filter"],
  ["Filter popover","پنجره فیلتر","Status · Active","وضعیت · فعال","list-filter"],
  ["Dropdown","فهرست","Select owner","انتخاب مالک","chevron-down"],
  ["Tooltip","راهنمای شناور","More details","جزئیات بیشتر","circle-help"],
  ["Status badge","نشان وضعیت","Active","فعال","circle-check"],
  ["Notification item","اعلان","Changes saved","تغییرات ذخیره شد","bell"],
  ["Progress","پیشرفت","65%","۶۵٪","activity"]
 ];
 const from=s.shapes.length;
 examples.forEach(([en,per,label,faLabel,ic],i)=>{
  const x=32+i%3*380,y=120+Math.floor(i/3)*150;
  rect(en+" / surface",x,y,356,136,c.elevated,16,c.border);
  txt(fa?per:en,x+16,y+10,324,15,c.muted);
  const primary=i===0,well=i===9?c.selected:primary?c.primary:c.surface;
  rect(en+" / control",x+16,y+52,324,62,well,12,c.border);
  icon(ic,x+28,y+70,primary?c.onPrimary:c.primary);
  txt(fa?faLabel:label,x+64,y+66,260,17,primary?c.onPrimary:c.foreground,600);
  if(i===11)rect("Progress fill",x+30,y+103,180,4,c.primary,2);
  if(i===6||i===7)rect("Overlay divider",x+64,y+103,230,1,c.divider);
  if(i===8)rect("Tooltip pointer",x+150,y+110,12,8,c.surface,3,c.border);
 });
 if(fa)for(const shape of s.shapes.slice(from))shape.x=1200-shape.x-shape.w;
 return s;
}
