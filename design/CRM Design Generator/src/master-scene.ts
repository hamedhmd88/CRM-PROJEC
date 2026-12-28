// Shared, deterministic scene specification. Coordinates are CSS/Figma pixels.
export type Theme3 = "Light"|"Dark";
export type Lang = "en"|"fa";
export type Shape = { kind:"rect"|"path"|"text"; name:string; x:number; y:number; w:number; h:number;
  fill?:string; end?:string; radial?:boolean; opacity?:number; stroke?:string; sw?:number; radius?:number;
  d?:string; value?:string; lineHeight?:number; letterSpacing?:number; size?:number; weight?:number; group?:string; align?:"left"|"right"|"center"; lang?:Lang; shadow?:boolean; blur?:number };
export type Scene = { name:string; width:number; height:number; shapes:Shape[]; groups?:Record<string,{x:number;y:number;w:number;h:number}> };
export const ink = {
  Light:{bg:"#E9EFF9",surface:"#F8FBFF",card:"#F4F8FF",edge:"#B8CBDD",text:"#17243C",muted:"#53647B",
    emerald:"#00866E",teal:"#007F89",violet:"#7545D4",indigo:"#485FD4",amber:"#A35B00",coral:"#C73562",nav:"#E0EAF6",focus:"#7545D4",selected:"#C5EFE5",hover:"#E1EBF7",pressed:"#B5E4D9",disabled:"#CBD5E1",onPrimary:"#FFFFFF",success:"#00866E",warning:"#A35B00",error:"#B91C1C",info:"#1D4ED8",chartExtra:"#485FD4"},
  Dark:{bg:"#0C1925",surface:"#152B38",card:"#193445",edge:"#36596A",text:"#F1F6FF",muted:"#ADC4D7",
    emerald:"#19D8A5",teal:"#26C9D5",violet:"#B28AFF",indigo:"#879BFF",amber:"#F5B845",coral:"#FF719A",nav:"#10252F",focus:"#B28AFF",selected:"#075D51",hover:"#214051",pressed:"#075D51",disabled:"#385369",onPrimary:"#101820",success:"#19D8A5",warning:"#F5B845",error:"#FCA5A5",info:"#93C5FD",chartExtra:"#879BFF"}
} as const;
const icons:Record<string,string>={
  moon:"M20 15 C14 17 7 11 9 4 C3 7 2 14 6 19 C11 24 18 22 22 17 Z",
  coins:"M3 7 C3 1 21 1 21 7 C21 13 3 13 3 7 Z M3 7 L3 17 C3 23 21 23 21 17 L21 7 M3 12 C3 18 21 18 21 12",
  file:"M5 2 L15 2 L21 8 L21 22 L5 22 Z M15 2 L15 8 L21 8 M8 13 L17 13 M8 17 L17 17",
  order:"M3 7 L21 7 L21 22 L3 22 Z M7 7 L7 3 L17 3 L17 7 M8 13 L16 13",
  dashboard:"M2 2 L10 2 L10 10 L2 10 Z M14 2 L22 2 L22 10 L14 10 Z M2 14 L10 14 L10 22 L2 22 Z M14 14 L22 14 L22 22 L14 22 Z",
  contacts:"M12 12 C5 12 5 2 12 2 C19 2 19 12 12 12 M2 22 C2 14 22 14 22 22",
  company:"M3 22 L3 3 L15 3 L15 22 M15 9 L21 9 L21 22 M1 22 L23 22 M7 7 L11 7 M7 11 L11 11 M7 15 L11 15",
  lead:"M2 3 L22 3 L14 13 L14 22 L10 19 L10 13 Z",
  deal:"M2 9 L7 4 L12 7 L17 4 L22 9 L18 16 L12 21 L5 16 Z M7 12 L12 8 L16 12 L19 12",
  task:"M3 3 L21 3 L21 21 L3 21 Z M7 12 L11 16 L18 8",
  calendar:"M2 5 L22 5 L22 22 L2 22 Z M2 10 L22 10 M7 2 L7 8 M17 2 L17 8",
  search:"M10 2 C0 2 0 18 10 18 C20 18 20 2 10 2 M16 16 L22 22",
  bell:"M3 18 L21 18 L18 14 L18 9 C18 1 6 1 6 9 L6 14 Z M9 21 L15 21",
  target:"M12 2 C-1 2 -1 22 12 22 C25 22 25 2 12 2 M12 7 C5 7 5 17 12 17 C19 17 19 7 12 7",
  layers:"M2 8 L12 2 L22 8 L12 14 Z M2 12 L12 18 L22 12 M2 16 L12 22 L22 16",
  warning:"M12 2 L23 22 L1 22 Z M12 8 L12 14 M12 17 L12 19",
  check:"M2 12 L9 19 L22 4",
  info:"M12 2 C-1 2 -1 22 12 22 C25 22 25 2 12 2 M12 10 L12 17 M12 6 L12 8",
  close:"M4 4 L20 20 M20 4 L4 20",
  plus:"M12 2 L12 22 M2 12 L22 12",
  settings:"M12 2 L15 7 L21 8 L19 14 L21 19 L15 19 L12 22 L8 19 L3 19 L5 13 L3 8 L9 7 Z",
  filter:"M2 4 L22 4 M5 10 L19 10 M9 16 L15 16 M12 16 L12 22",
  globe:"M12 2 C-1 2 -1 22 12 22 C25 22 25 2 12 2 M2 12 L22 12 M12 2 C5 8 5 16 12 22 C19 16 19 8 12 2",
  chart:"M2 22 L2 2 M2 22 L22 22 M5 16 L10 10 L15 13 L22 4"
};
export function sceneBuilder(name:string,width:number,height:number) {
  const s:Scene={name,width,height,shapes:[],groups:{}};
  const rect=(name:string,x:number,y:number,w:number,h:number,fill:string,r=0,end?:string,stroke?:string,opacity=1,shadow=false,radial=false)=>
    s.shapes.push({kind:"rect",name,x,y,w,h,fill,radius:r,end,stroke,sw:1,opacity,shadow,radial});
  const path=(name:string,x:number,y:number,w:number,h:number,d:string,fill?:string,stroke?:string,sw=2,opacity=1)=>
    s.shapes.push({kind:"path",name,x,y,w,h,d,fill,stroke,sw,opacity});
  const text=(value:string,x:number,y:number,w:number,size:number,fill:string,weight=400,lang:Lang="en",align?:"left"|"right"|"center")=>
    s.shapes.push({kind:"text",name:value.slice(0,30),x,y,w,h:Math.ceil(size*1.65),value,size,fill,weight,lang,align:align??(lang==="fa"?"right":"left")});
  const icon=(name:string,x:number,y:number,scale:number,color:string)=>
    path("Outline / "+name,x,y,24*scale,24*scale,scalePath(icons[name]??icons.info,scale),undefined,color,1.8*scale);
  return {s,rect,path,text,icon};
}
function scalePath(d:string,k:number):string { return d.replace(/-?\d+(?:\.\d+)?/g,n=>String(Math.round(Number(n)*k*100)/100)); }
const faDigits=(v:string)=>v.replace(/[0-9]/g,n=>"۰۱۲۳۴۵۶۷۸۹"[Number(n)]);
export function master(theme:Theme3,lang:Lang,width=1440):Scene {
  const c=ink[theme], fa=lang==="fa", dark=theme==="Dark", mobile=width<600, tablet=width>=600&&width<1024;
  const side=mobile?0:tablet?64:232, pad=mobile?16:24, main=width-side, start=fa?pad:side+pad;
  const usable=main-pad*2, cols=width<=360?1:mobile?2:tablet?2:4, gap=16, kw=(usable-gap*(cols-1))/cols;
  const kY=190, kh=mobile?154:132, chartY=kY+Math.ceil(4/cols)*(kh+gap)+8;
  const split=usable>=930, chartW=split?Math.floor((usable-gap)*0.63):usable, rightW=split?usable-gap-chartW:usable;
  const chartH=mobile?248:292, rightY=split?chartY:chartY+chartH+gap;
  const rowY=rightY+(split?0:0)+292+gap;
  const lowY=rowY+(mobile?3:1)*142+(mobile?3:1)*gap, height=lowY+236+24;
  const b=sceneBuilder("CRM / Master / "+theme+" / "+lang+" / "+width,width,height);
  const {rect,path,text,icon}=b;
  const group=(key:string,from:number,x:number,y:number,w:number,h:number)=>{
    b.s.groups![key]={x,y,w,h};for(let j=from;j<b.s.shapes.length;j++)b.s.shapes[j].group=key;
  };
  rect("Graphite / canvas",0,0,width,height,c.bg,0,dark?"#192437":"#E3E9F8");
  const ribbon=(name:string,x:number,y:number,w:number,h:number,d:string,a:string,z:string,opacity:number)=>{
    path(name,x,y,w,h,d,a,undefined,0,opacity); b.s.shapes[b.s.shapes.length-1].end=z;
  };
  ribbon("Ambient / upper silk",0,0,width,150,
    "M0 64 C"+width*.24+" 130 "+width*.28+" 0 "+width*.48+" 0 C"+width*.68+" 0 "+width*.81+" 115 "+width+" 8 L"+width+" 105 C"+width*.75+" 175 "+width*.6+" 25 "+width*.43+" 65 C"+width*.2+" 150 70 105 0 110 Z",
    dark?"#00A783":"#A5EAD9",dark?"#7541B9":"#D5C9F5",dark?0.14:0.20);
  ribbon("Ambient / lower silk",0,height-94,width,94,
    "M0 50 C"+width*.25+" 95 "+width*.4+" 0 "+width*.62+" 20 C"+width*.8+" 45 "+width*.9+" 80 "+width+" 0 L"+width+" 94 L0 94 Z",
    dark?"#6C3DAD":"#C6B9F0",dark?"#00B68A":"#A2E7D7",0.20);
  rect("Ambient violet",Math.max(0,side-30),0,Math.min(490,width),220,dark?"#8346C6":"#C9B5FF",60,c.bg,undefined,0.9,false,true);
  rect("Ambient emerald",Math.max(0,width-520),0,Math.min(520,width),260,dark?"#008D70":"#A7EBD8",60,c.bg,undefined,0.9,false,true);
  rect("Ambient lower",Math.max(0,width-520),height-230,Math.min(520,width),230,dark?"#007E64":"#B4ECD7",60,c.bg,undefined,0.85,false,true);
  const glass=(name:string,x:number,y:number,w:number,h:number,r=18)=>{
    rect(name+" / shadow",x,y,w,h,dark?"#214051":"#F9FCFF",r,dark?"#142635":"#E5EDF9",c.edge,.96,true);
    b.s.shapes[b.s.shapes.length-1].blur=16;
    rect(name+" / highlight",x+Math.min(20,w*.1),y+1,Math.min(w-40,100),2,dark?"#65A9AC":"#FFFFFF",1,dark?"#8460BB":"#D8E5FC",undefined,0.65);
    rect(name+" / reflected light",x+3,y+4,Math.min(w-6,70),Math.min(h-8,32),dark?"#36546A":"#FFFFFF",12,dark?"#182735":"#E5EDF9",undefined,.32,true,true);
  };
  const navX=fa?width-side:0;
  if(side){
    rect("Navigation / glass",navX+8,12,side-16,height-24,c.nav,20,dark?"#14232D":"#DCE7F5",c.edge,1,true);
    const bx=navX+(fa?side-52:22);
    path("CRM / interlocking mark",bx,29,30,25,"M0 13 C4 3 12 0 18 6 L27 15 C31 20 25 25 20 21 L10 12 C7 9 4 11 0 13 Z M3 18 C8 24 15 26 21 20 L30 11 C34 6 28 1 23 5 L13 14 C9 18 6 19 3 18 Z",c.emerald);
    if(!tablet){
      text("CRM Project",navX+(fa?16:60),24,side-80,17,c.text,700,lang);
      text(fa?"مدیریت ارتباط با مشتری":"Customer relationship management",navX+18,57,side-36,10,c.muted,400,lang);
    }
    const navNames=fa?["داشبورد","مخاطبان","شرکت‌ها","سرنخ‌ها","معاملات","خط فروش","پیش‌فاکتورها","سفارش‌ها","وظایف","تقویم","فعالیت‌ها","گزارش‌ها","تنظیمات","کاربران","نقش‌ها","تیم‌ها"]:
      ["Dashboard","Contacts","Companies","Leads","Deals","Pipeline","Quotes","Orders","Tasks","Calendar","Activity","Reports","Settings","Users","Roles","Teams"];
    const navIcons=["dashboard","contacts","company","lead","deal","layers","file","order","task","calendar","chart","chart","settings","contacts","target","company"];
    let ny=94;
    navNames.forEach((v,i)=>{
      if([8,11,12].includes(i)){ if(!tablet)text(i===8?(fa?"بهره‌وری":"Productivity"):i===11?(fa?"تحلیل و گزارش":"Analytics"):(fa?"مدیریت":"Administration"),navX+22,ny,side-44,10,c.muted,600,lang); ny+=23; }
      const from=b.s.shapes.length;
      if(i===0){rect("Active navigation",navX+14,ny,side-28,38,dark?"#075D51":"#BCEFE3",11,dark?"#087D6B":"#D2F8EB",c.emerald);}
      const ix=navX+(fa?side-44:24);
      icon(navIcons[i],ix,ny+9,0.8,i===0?c.emerald:c.muted);
      if(!tablet)text(v,navX+(fa?22:54),ny+8,side-76,13,i===0?c.emerald:c.text,i===0?700:500,lang);
      if(!tablet)group("Nav/"+theme+"/"+lang+"/"+i,from,navX+8,ny,side-16,38);
      ny+=39;
    });
    if(!tablet){
      rect("Workspace footer",navX+16,height-74,side-32,54,c.surface,12,undefined,c.edge);
      icon("contacts",navX+27,height-59,.8,c.teal);
      text(fa?"فضای کاری فروش":"Sales workspace",navX+54,height-60,side-74,13,c.text,600,lang);
    }
  }
  const headerX=fa?12:side+12;
  rect("Header / frosted",headerX,12,main-24,60,c.surface,18,dark?"#1D3040":"#E1ECFA",c.edge,0.92,true);
  const searchW=mobile?Math.min(170,main-110):Math.min(340,main*0.32);
  const sx=mobile?headerX+18:fa?headerX+Math.max(145,main-searchW-160):headerX+Math.max(18,(main-searchW-340)/2);
  rect("Global search",sx,24,searchW,36,c.nav,11,undefined,c.edge);
  icon("search",fa?sx+searchW-27:sx+10,33,0.72,c.muted);
  text(fa?"جستجوی سراسری":"Search everything...",sx+(fa?8:31),31,searchW-42,12,c.muted,500,lang);
  const actionX=fa?Math.max(headerX+10,sx-104):Math.min(sx+searchW+12,width-190);
  if(!mobile){
    rect("Create action",actionX,24,92,36,dark?"#076B56":"#007A64",11,dark?"#0B8B70":"#008C70");
    icon("plus",actionX+9,33,0.65,"#FFFFFF");
    text(fa?"ایجاد":"Create",actionX+29,31,57,12,"#FFFFFF",700,lang);
  }
  const hx=fa?headerX+16:headerX+main-105;
  if(!mobile&&!tablet){
    const tx=fa?hx+84:hx-170, lx=fa?hx+124:hx-130;
    rect("Theme selector",tx,27,34,32,c.nav,10,undefined,c.edge);
    icon("moon",tx+9,35,.65,c.muted);
    rect("Language selector",lx,27,72,32,c.nav,10,undefined,c.edge);
    text(fa?"FA":"EN",lx+8,33,56,12,c.text,600,"en","center");
  }
  icon("bell",hx,29,0.85,c.muted);
  rect("Unread",hx+15,26,6,6,c.coral,3);
  rect("Profile avatar",hx+35,23,38,38,c.violet,19,dark?"#5E3D99":"#7465BC");
  text("A",hx+35,29,38,16,"#FFFFFF",700,"en","center");
  const tx=start;
  text(fa?"فضای کاری  /  داشبورد":"Workspace  /  Dashboard",tx,87,usable,11,c.muted,500,lang);
  text(fa?"داشبورد فروش":"Sales dashboard",tx,108,usable,27,c.text,700,lang);
  text(fa?"خلاصه عملکرد فروش در فضای کاری شما":"Your sales workspace at a glance.",tx,149,usable,14,c.muted,400,lang);
  if(!mobile){
    const fx=fa?start:start+usable-230;
    rect("Period filter",fx,108,136,32,c.surface,10,undefined,c.edge);
    icon("calendar",fx+9,116,0.65,c.muted);
    text(fa?"ژانویه تا ژوئن":"Jan – Jun 2026",fx+29,114,104,11,c.text,600,lang);
    rect("Customize",fx+144,108,86,32,c.nav,10,undefined,c.edge);
    text(fa?"سفارشی‌سازی":"Customize",fx+150,114,74,10,c.text,600,lang,"center");
  }
  const kpis=fa?["ارزش فروش موفق","ارزش وزنی خط فروش","نرخ موفقیت","ارزش سفارش تأییدشده"]:["Won deal value","Weighted pipeline","Win rate","Confirmed order value"];
  const values=fa?["۳۲۷٬۰۰۰ دلار","۱۲۸٬۴۰۰ دلار","۳۲٫۴٪","۱۸۴٬۶۰۰ دلار"]:["$327,000","$128,400","32.4%","$184,600"];
  const accents=[c.emerald,c.violet,c.coral,c.indigo], ik=["coins","filter","target","order"];
  const changes=fa?["۱۲٫۸٪ رشد","۶٫۴٪ رشد","۲٫۱ واحد افت","۸٫۷٪ رشد"]:["+12.8%","+6.4%","−2.1 pp","+8.7%"];
  for(let i=0;i<4;i++){
    const col=i%cols, x=start+(fa?cols-1-col:col)*(kw+gap), y=kY+Math.floor(i/cols)*(kh+gap);
    const from=b.s.shapes.length;
    glass("KPI / "+kpis[i],x,y,kw,kh,16);
    rect("Semantic icon",fa?x+kw-38:x+14,y+14,32,32,accents[i],10,undefined,undefined,0.17);
    icon(ik[i],fa?x+kw-38:x+21,y+21,0.75,accents[i]);
    text(kpis[i],x+(mobile?10:fa?10:54),y+(mobile?48:15),mobile?kw-20:kw-64,mobile?11:11,c.muted,600,lang);
    text(values[i],x+14,y+(mobile?76:51),kw-28,mobile?17:23,c.text,700,lang);
    text(changes[i],fa?x+kw*.48:x+14,y+(mobile?119:91),kw*.48-12,11,accents[i],700,lang);
    const sw=Math.min(100,kw*0.38), xx=fa?x+12:x+kw-sw-12, yy=y+(mobile?119:92);
    let coordinate=0;
    const spark=["M0 23 C12 22 16 12 27 16 C39 21 47 7 58 11 C69 14 77 3 90 2","M0 22 C14 11 19 24 31 16 C42 7 51 18 62 10 C75 4 80 10 90 2","M0 4 C12 1 17 13 29 9 C40 6 50 22 64 16 C76 11 80 25 90 22","M0 22 C10 19 18 14 28 17 C40 19 46 8 56 10 C71 13 79 5 90 3"][i].replace(/-?\d+(?:\.\d+)?/g,n=>String(Number(n)*(coordinate++%2===0?sw/90:1)));
    path("Sparkline",xx,yy,sw,26,spark,undefined,accents[i],2);
    path("Sparkline / fill",xx,yy,sw,26,spark+" L"+sw+" 26 L0 26 Z",accents[i],undefined,0,.14);
    group("KPI/"+theme+"/"+lang+"/"+width+"/"+i,from,x,y,kw,kh);
  }
  const cy=chartY, cx=start+(fa&&split?rightW+gap:0);
  glass("Sales value trend",cx,cy,chartW,chartH);
  text(fa?"روند ارزش فروش":"Sales value trend",cx+16,cy+13,chartW-32,16,c.text,700,lang);
  text(fa?"ارزش معاملات موفق · دلار":"Won deal value · USD",cx+16,cy+40,chartW-32,11,c.muted,400,lang);
  const px=cx+44, py=cy+82, pw=chartW-64, ph=chartH-134;
  for(let i=0;i<5;i++){
    rect("Grid",px,py+i*ph/4,pw,1,c.edge,0,undefined,undefined,0.65);
    text(String(100-i*25)+"k",cx+4,py+i*ph/4-8,38,9,c.muted,400,"en","right");
  }
  const lines=[
    {v:[.58,.65,.51,.54,.20,.25],color:c.violet},
    {v:[.72,.66,.68,.59,.57,.48],color:c.teal}
  ];
  const legend=fa?["نیمه اول ۲۰۲۶","نیمه اول ۲۰۲۵"]:["Jan–Jun 2026","Jan–Jun 2025"];
  legend.forEach((v,i)=>{
    const xx=cx+16+i*Math.min(90,(chartW-32)/3);
    rect("Legend",xx,cy+58,7,7,lines[i].color,4);
    text(v,xx+11,cy+50,82,10,c.muted,500,lang);
  });
  lines.forEach(({v,color},idx)=>{
    let d="M0 "+(v[0]*ph);
    for(let i=1;i<v.length;i++){
      const a=(i-1)*pw/5,z=i*pw/5,mid=(a+z)/2;
      d+=" C"+mid+" "+v[i-1]*ph+" "+mid+" "+v[i]*ph+" "+z+" "+v[i]*ph;
    }
    if(idx<2){path("Area",px,py,pw,ph,d+" L"+pw+" "+ph+" L0 "+ph+" Z",color,undefined,0,0.19);b.s.shapes[b.s.shapes.length-1].end=c.surface;}
    path("Series glow",px,py,pw,ph,d,undefined,color,5,0.18);path("Series",px,py,pw,ph,d,undefined,color,2.4);
  });
  const months=fa?["ژان","فور","مار","آور","مه","ژوئن"]:["Jan","Feb","Mar","Apr","May","Jun"];
  months.forEach((m,i)=>text(m,px+i*(pw-28)/5,cy+chartH-34,28,10,c.muted,500,lang,"center"));
  const rx=split?(fa?start:start+chartW+gap):start;
  glass("Pipeline summary",rx,rightY,rightW,292);
  text(fa?"مراحل خط فروش":"Pipeline by stage",rx+16,rightY+14,rightW-32,16,c.text,700,lang);
  text(fa?"ارزش باز به تفکیک مرحله":"Open value by stage · USD",rx+16,rightY+42,rightW-32,11,c.muted,400,lang);
  const stages=fa?["واجد شرایط","پیشنهاد","مذاکره","بررسی"]:["Qualified","Proposal","Negotiation","Review"];
  const sc=[c.emerald,c.teal,c.violet,c.amber];
  stages.forEach((v,i)=>{
    const yy=rightY+76+i*49, ww=Math.min(88,rightW*0.29);
    const fw=Math.max(24,ww-i*12);
    ribbon("Funnel / "+v,rx+18+i*6,yy,fw,32,"M0 3 C"+fw*.25+" 0 "+fw*.75+" 0 "+fw+" 3 L"+fw*.85+" 26 C"+fw*.6+" 30 "+fw*.4+" 30 "+fw*.15+" 26 Z",sc[i],dark?"#24415E":"#467DAC",1);
    path("Funnel highlight",rx+18+i*6,yy,fw,8,"M0 3 C"+fw*.25+" 0 "+fw*.75+" 0 "+fw+" 3",undefined,"#FFFFFF",1,.45);
    text(v,rx+Math.min(115,rightW*0.4),yy+4,rightW-Math.min(115,rightW*0.4)-62,12,c.text,600,lang);
    text(fa?["۵۴٬۰۰۰","۳۶٬۰۰۰","۲۴٬۰۰۰","۱۴٬۴۰۰"][i]:["$54k","$36k","$24k","$14.4k"][i],rx+rightW-56,yy+4,42,12,c.muted,600,lang,"center");
  });
  const smallW=(usable-gap*2)/3;
  const cards=mobile?1:3;
  const cardW=mobile?usable:smallW;
  const finalRow=rowY+(mobile?2*(142+gap):0);
  for(let i=0;i<3;i++){
    const xx=start+(mobile?0:(fa?2-i:i)*(cardW+gap)), yy=rowY+(mobile?i*(142+gap):0);
    const titles=fa?["نرخ موفقیت","عملکرد تیم","پیش‌بینی وزنی"]:["Win rate","Team performance","Weighted forecast"];
    glass(titles[i],xx,yy,cardW,142);
    text(titles[i],xx+14,yy+12,cardW-28,14,c.text,700,lang);
    if(i===2){
      text(fa?"ارزش وزنی · دلار":"Weighted value · USD",xx+14,yy+42,cardW-28,11,c.muted);
      rect("Forecast track",xx+14,yy+78,cardW-28,10,c.edge,5);
      rect("Forecast value",xx+14,yy+78,(cardW-28)*.64,10,c.teal,5);
      text(fa?"۱۲۸٬۴۰۰ دلار":"$128,400",xx+14,yy+98,cardW-28,14,c.text,700,lang);
    }else if(i===0){
      const size=64, ox=xx+18, oy=yy+48, col=i===0?c.violet:c.emerald;
      ring(b,ox,oy,size/2, i===0?0.324:0.72,col,c.edge);
      text(i===0?(fa?"۳۲٫۴٪":"32.4%"):(fa?"۷۲٪":"72%"),ox,oy+22,size,11,c.text,700,lang,"center");
      text(i===0?(fa?"۲۴ از ۷۴":"24 of 74"):(fa?"۳۶ از ۵۰":"36 of 50"),ox+80,oy+17,cardW-106,12,c.muted,500,lang);
    }else{
      [0.86,0.65,0.48].forEach((v,j)=>{
        text(["A. Morgan","S. Reed","J. Ellis"][j],xx+14,yy+46+j*27,70,10,c.muted,600,"en");
        rect("Team track",xx+88,yy+52+j*27,Math.max(20,cardW-160),6,c.edge,3);
        rect("Team value",xx+88,yy+52+j*27,Math.max(20,cardW-160)*v,6,[c.emerald,c.violet,c.amber][j],3);
        text(["$98,400","$76,200","$54,600"][j],xx+cardW-68,yy+46+j*27,56,10,c.text,600,"en","right");
      });
    }
  }
  const by=finalRow+142+gap, bw=split?Math.floor((usable-gap)*0.62):usable, bh=236;
  glass("Geographic intelligence",start,by,bw,bh);
  text(fa?"هوش جغرافیایی":"Geographic intelligence",start+16,by+12,bw-32,16,c.text,700,lang);
  text(fa?"ارزش سفارش تأییدشده · نمونه":"Confirmed order value · sample countries",start+16,by+39,bw-32,10,c.muted,400,lang);
  // Schematic country indicators, explicitly illustrative. No geographic movement is implied.
  const mapW=bw>=520?Math.min(300,bw*.48):0;
  if(mapW>125) {
    const k=mapW/300, mapX=start+16, mapY=by+78;
    const land:number[][][]=[
      [[1,24],[14,15],[29,14],[38,7],[52,10],[62,17],[72,12],[88,20],[98,19],[91,28],[78,32],[72,41],[63,44],[58,52],[50,51],[46,45],[36,43],[30,35],[18,33],[10,28]],
      [[58,48],[67,52],[72,58],[80,60],[84,66],[77,65],[68,59],[63,56]],
      [[79,60],[93,65],[99,75],[95,83],[90,89],[86,100],[79,111],[75,105],[76,93],[70,81],[72,70]],
      [[91,5],[104,2],[110,7],[106,16],[98,20],[94,14]],
      [[119,28],[126,22],[133,22],[138,15],[146,17],[150,22],[157,21],[161,27],[152,33],[143,34],[137,39],[130,36],[123,39]],
      [[127,40],[140,37],[154,40],[161,49],[167,55],[159,67],[154,80],[148,89],[140,87],[134,77],[130,65],[123,56],[120,46]],
      [[151,22],[160,14],[174,16],[184,9],[200,10],[210,14],[224,12],[238,17],[251,16],[263,21],[280,23],[293,31],[285,37],[271,36],[263,42],[255,39],[250,47],[240,49],[232,56],[224,52],[220,46],[212,48],[208,59],[200,65],[194,55],[190,48],[180,48],[175,43],[166,40],[157,34]],
      [[239,53],[246,56],[252,65],[248,69],[242,64]],[[260,75],[274,70],[287,75],[296,84],[291,93],[282,94],[271,89],[263,90],[257,84]],
      [[172,83],[175,88],[172,96],[168,91]]
    ];
    const inside=(x:number,y:number,p:number[][])=>{let hit=false;for(let i=0,j=p.length-1;i<p.length;j=i++){
      if((p[i][1]>y)!==(p[j][1]>y)&&x<(p[j][0]-p[i][0])*(y-p[i][1])/(p[j][1]-p[i][1])+p[i][0])hit=!hit;
    }return hit;};
    let dots="";for(let yy=2;yy<112;yy+=3)for(let xx=1;xx<300;xx+=3)if(land.some(p=>inside(xx,yy,p))){
      const a=xx*k,z=yy*k,rr=.75*k;dots+="M"+a+" "+z+" L"+(a+rr)+" "+z+" L"+(a+rr)+" "+(z+rr)+" L"+a+" "+(z+rr)+" Z ";
    }
    path("Schematic land / fine vector stipple",mapX,mapY,mapW,112*k,dots,dark?"#64A4AE":"#719CB7",undefined,0,.85);
    text(fa?"نمای شماتیک":"Schematic view",mapX,by+197,mapW,9,c.muted,400,lang);
  }
  const country=fa?["آلمان","کانادا","ایران"]:["Germany","Canada","Iran"];
  const listX=start+(mapW>125?mapW+30:18), listW=bw-(listX-start)-16;
  country.forEach((v,i)=>{
    rect("Country marker",listX,by+72+i*42,10,10,[c.emerald,c.violet,c.amber][i],5);
    text(v,listX+16,by+68+i*42,listW*.40,12,c.text,600,lang);
    text(["$84,200","$62,500","$37,900"][i],listX+listW*.60,by+68+i*42,listW*.38,11,c.muted,600,"en");
  });
  if(split){
    const ax=start+bw+gap, aw=usable-bw-gap;
    glass("Recent activity",ax,by,aw,bh);
    text(fa?"فعالیت‌های اخیر":"Recent activity",ax+16,by+12,aw-32,16,c.text,700,lang);
    const act=fa?["مخاطب ایجاد شد","پیشنهاد ارسال شد","وظیفه تکمیل شد"]:["Contact created","Proposal sent","Task completed"];
    act.forEach((v,i)=>{
      rect("Activity icon",ax+16,by+51+i*51,28,28,[c.emerald,c.violet,c.teal][i],8,undefined,undefined,0.2);
      icon(["contacts","layers","check"][i],ax+22,by+57+i*51,0.65,[c.emerald,c.violet,c.teal][i]);
      text(v,ax+54,by+55+i*51,aw-70,12,c.text,600,lang);
    });
  }
  return b.s;
}
export function ring(b:ReturnType<typeof sceneBuilder>,x:number,y:number,r:number,f:number,color:string,track:string):void {
  const segment=(fraction:number)=>{
    const points:number[][]=[], n=Math.max(8,Math.ceil(fraction*80));
    for(let i=0;i<=n;i++){const a=-Math.PI/2+fraction*2*Math.PI*i/n;points.push([r+r*Math.cos(a),r+r*Math.sin(a)]);}
    for(let i=n;i>=0;i--){const a=-Math.PI/2+fraction*2*Math.PI*i/n;points.push([r+r*0.76*Math.cos(a),r+r*0.76*Math.sin(a)]);}
    return points.map((p,i)=>(i?"L":"M")+p[0].toFixed(3)+" "+p[1].toFixed(3)).join(" ")+" Z";
  };
  b.path("Ring track",x,y,2*r,2*r,segment(0.99999),track);
  b.path("Ring value",x,y,2*r,2*r,segment(f),color);
}
