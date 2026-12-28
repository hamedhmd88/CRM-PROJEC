import { catalog } from "./catalog.generated";
import { ink, ring, Scene, sceneBuilder } from "./master-scene";
import { motion, typeRoles, geometry } from "./tokens";
export function foundationsScene():Scene {
  const b=sceneBuilder("CRM R3 / Visual foundations",1440,1210),{rect,text,icon,path}=b;
  rect("Canvas",0,0,1440,1210,"#101820",0,"#263950");
  text("CRM Project / Visual foundations",28,16,1300,26,"#F1F6FF",700);
  text("Proposed R3 · reference-led visual system",28,60,1300,14,"#A9BDD1",400);
  for(const [row,theme] of (["Light","Dark"] as const).entries()){
    const c=ink[theme],y=100+row*218;
    rect(theme+" foundation",24,y,1392,202,c.bg,18,c.card,c.edge,1,true);
    text(theme+" / brand and semantic color",42,y+12,900,18,c.text,700);
    path("Interlocking symbol",44,y+60,38,28,"M0 13 C4 3 12 0 18 6 L27 15 C31 20 25 25 20 21 L10 12 C7 9 4 11 0 13 Z M3 18 C8 24 15 26 21 20 L30 11 C34 6 28 1 23 5 L13 14 C9 18 6 19 3 18 Z",c.emerald);
    text("CRM Project",92,y+58,180,18,c.text,700);
    const colors=[c.emerald,c.teal,c.violet,c.indigo,c.amber,c.coral,c.bg,c.surface,c.edge];
    const labels=["Emerald","Teal","Violet","Indigo","Amber","Coral","Canvas","Surface","Border"];
    colors.forEach((v,i)=>{
      const x=260+i*125;
      rect(labels[i],x,y+52,112,68,v,12,c.card,c.edge,1,true);
      text(labels[i],x,y+125,112,12,c.text,600);
      text(v,x,y+146,112,11,c.muted);
    });
  }
  rect("Typography",24,544,690,300,"#1A2835",18,undefined,"#385369",1,true);
  text("Typography / contextual scale",42,556,640,18,"#F1F6FF",700);
  text("Sales dashboard",42,594,310,28,"#F1F6FF",700);
  text("داشبورد فروش",360,594,330,28,"#F1F6FF",700,"fa");
  text("Won deal value  ·  $327,000",42,644,310,16,"#A9BDD1",600);
  text("ارزش فروش موفق  ·  ۳۲۷٬۰۰۰ دلار",360,644,330,16,"#A9BDD1",600,"fa");
  text("Contact name / Search contacts",42,686,310,14,"#F1F6FF",500);
  text("نام مخاطب / جستجوی مخاطبان",360,686,330,14,"#F1F6FF",500,"fa");
  text("Geist · 400 / 500 / 600 / 700",42,742,310,12,"#A9BDD1");
  text("Vazirmatn · 400 / 500 / 600 / 700",360,742,330,12,"#A9BDD1",400,"en");
  text("Helper, error and chart labels · 12 px",42,790,640,12,"#A9BDD1");
  rect("Materials",730,544,686,300,"#192635",18,undefined,"#385369",1,true);
  text("Material levels",748,556,650,18,"#F1F6FF",700);
  ["Solid","Frosted","Liquid"].forEach((v,i)=>{
    const x=748+i*218;
    rect(v,x,602,204,150,["#22303C","#245463","#473C81"][i],16,["#22303C","#25404E","#174C54"][i],"#648199",1,true);
    if(i>0)rect("Refraction highlight",x+8,610,140,60,i===1?"#26C9D5":"#B28AFF",16,"#192635",undefined,.36,false,true);
    icon("layers",x+14,620,.8,["#A9BDD1","#26C9D5","#B28AFF"][i]);
    text(v,x+14,696,175,16,"#F1F6FF",700);
  });
  text("Opaque data · selective glass · reduced transparency fallback",748,770,650,12,"#A9BDD1");
  rect("Geometry",24,860,1392,234,"#1A2835",18,undefined,"#385369",1,true);
  text("Geometry, iconography & motion",42,874,1300,18,"#F1F6FF",700);
  text("4 / 8 / 12 / 16 / 24 / 32 px spacing · 8 / 12 / 16 / 24 px radius · 44 px touch target",42,908,1320,14,"#A9BDD1");
  text("Grid 4 / 8 / 12 columns · 64 px rail · 232 px sidebar · 72 px header",42,938,1320,14,"#A9BDD1");
  ["contacts","search","bell","filter","target","warning","check","info"].forEach((v,i)=>icon(v,46+i*52,976,.9,["#19D8A5","#26C9D5","#B28AFF"][i%3]));
  text("Hover 120 ms · Press 80 ms · Overlay 240 ms · Toast 180 ms · Charts 480 ms · Reduced motion 0 ms",510,986,880,13,"#A9BDD1");
  text("Auto Layout / responsive controls",42,1100,900,16,"#F1F6FF",700);
  const from=b.s.shapes.length, group="AutoLayout/controls";
  b.s.groups![group]={x:42,y:1134,w:464,h:52};
  ["All contacts","Active","Archived"].forEach((v,i)=>{
    const x=42+i*156;
    rect("Auto cell",x,1134,144,52,"#203B4C",12,undefined,"#385369");
    text(v,x+12,1148,120,14,"#F1F6FF",600);
  });
  for(let i=from;i<b.s.shapes.length;i++)b.s.shapes[i].group=group;
  return b.s;
}
export function specimen(id:string,name:string,state="Default"):Scene {
  const c=ink.Dark,b=sceneBuilder(id+" / "+name+" / "+state,300,142),{rect,text,icon,path}=b;
  const n=Number(id.slice(-3)), dim=state==="Disabled", accent=state==="Focus"?c.violet:c.emerald;
  rect("Specimen",0,0,300,142,c.surface,14,c.card,c.edge);
  text(id,12,7,60,11,c.teal,600);
  const title=name.length>34?name.slice(0,32)+"…":name;
  text(title,12,24,276,13,c.text,600);
  const box=(x:number,y:number,w:number,h:number,fill:string=c.nav)=>rect("Control surface",x,y,w,h,fill,9,undefined,state==="Focus"?c.violet:c.edge);
  const label=(v:string,x:number,y:number,w:number)=>text(v,x,y,w,12,dim?c.muted:c.text,600);
  if(n<=7){
    if(n===2){box(14,62,38,38);icon("settings",23,71,.8,c.text);}
    else if(n===3){for(let i=0;i<3;i++){box(14+i*88,62,84,38,i===0?c.card:c.nav);label(["List","Board","Calendar"][i],21+i*88,72,72);}}
    else if(n===4){box(14,62,142,38,c.card);box(158,62,38,38,c.card);label("Create",26,72,110);icon("plus",167,71,.7,c.text);}
    else if(n===5){box(14,66,54,30,c.card);rect("Toggle thumb",39,70,22,22,accent,11);label("Enabled",80,72,150);}
    else {box(14,62,146,38,n===6?c.nav:c.card);label(n===6?"View contact":"Create contact",26,72,126);}
  }else if(n<=22){
    if(n===11||n===12||n===13){
      for(let i=0;i<(n===13?1:2);i++){const y=60+i*32;
        rect("Choice",14,y,22,22,c.nav,n===12?11:5,undefined,c.edge);
        if(i===0)icon("check",18,y+4,.55,accent);
        label(i?"Pending":"Active",46,y,180);}
    }else if(n===16){box(14,76,260,8);rect("Range",75,72,130,16,c.teal,8);rect("Handle",68,67,24,24,accent,12);rect("Handle",193,67,24,24,accent,12);}
    else if(n===19){box(14,62,272,42);rect("Tag",22,69,100,28,c.card,14);label("Enterprise",30,74,85);icon("plus",136,72,.6,c.muted);}
    else {text(n===10?"Amount":n===17?"Date range":n===18?"Attachment":n===21?"Contact name":"Contact",14,53,270,11,c.muted,500);
      box(14,74,272,38);label(n===10?"$120.00":n===17?"Jun 1 – Jun 30":n===18?"Choose a file":n===15?"Select owners":n===21?"Required field":n===8?"Search contacts":"Ava Morgan",24,82,224);
      if(n===14||n===15||n===17)icon("filter",258,84,.6,c.muted);
      if(n===21)text("Enter a contact name",14,115,270,11,c.coral);
    }
  }else if(n<=32){
    if(n===23){rect("Status",14,66,78,26,c.emerald,13,undefined,undefined,.22);text("Active",24,69,60,12,c.emerald,600);}
    else if(n===24){for(let i=0;i<3;i++){rect("Avatar",14+i*34,62,34,34,[c.teal,c.violet,c.indigo][i],17);text(["A","S","J"][i],14+i*34,68,34,14,c.bg,700,"en","center");}}
    else if(n===28||n===29){rect("Track",14,78,190,10,c.edge,5);rect("Progress",14,78,137,10,accent,5);text("72%",216,69,68,17,c.text,700);}
    else if(n===30){for(let i=0;i<2;i++){rect("Event",16,62+i*34,10,10,c.teal,5);label(i?"Task completed":"Contact created",36,55+i*34,240);}}
    else if(n===32)rect("Separator",14,80,272,1,c.edge);
    else {box(14,58,272,60);icon(n===25?"layers":"target",24,72,.8,c.teal);label(n===26?"$327,000":n===27?"Owner · Sales team":n===31?"Details": "Contact details",54,70,220);}
  }else if(n<=44){
    if(n===39){for(let i=0;i<3;i++){box(14+i*46,64,40,36);label(String(i+1),26+i*46,72,20);}}
    else if(n===41){box(14,58,272,42);icon("search",24,68,.7,c.muted);label("Search workspace",52,69,220);}
    else {for(let i=0;i<2;i++){const y=57+i*32; if(i===0)rect("Selected item",14,y,272,30,c.teal,8,undefined,undefined,.18);
      icon(i?"contacts":"dashboard",24,y+5,.65,i?c.muted:c.teal);label(i?"Contacts":"Dashboard",50,y+5,220);}}
  }else if(n<=57){
    if(n===54){rect("Skeleton",14,64,180,12,c.edge,6);rect("Skeleton",14,84,240,12,c.edge,6);}
    else if(n===49||n===48||n===33){box(14,56,200,70);label("View details",26,62,174);label("Open record",26,92,174);}
    else {rect("Feedback surface",14,58,272,65,c.card,12,c.surface,c.edge,1,true);
      icon(n===53?"warning":n===55?"info":n===56?"close":"check",24,75,.85,n===56?c.coral:c.teal);
      label(n===45||n===46?"Confirm changes":n===47?"Contact details":n===55?"No access":"Operation status",56,64,220);
      text(n===45||n===46?"Cancel · Save":"Review details",56,88,220,11,c.muted);}
  }else if(n<=67){
    box(14,56,272,70);rect("Header",18,60,264,22,c.card,5);
    text(n===60?"Status ×   Owner ×":n===62?"2 selected":"Name             Status",24,62,250,11,c.muted,600);
    text("Ava Morgan",24,88,150,12,c.text,600);text("Active",194,88,84,11,c.emerald,600);
    rect("Divider",22,110,256,1,c.edge);
  }else if(n<=76){
    if(n===72){ring(b,18,57,34,.68,c.violet,c.edge);text("68%",18,80,68,13,c.text,700,"en","center");}
    else if(n===70||n===71){path("Trend",18,62,256,50,"M0 43 C32 38 38 16 69 26 C95 38 115 12 144 19 C178 29 202 4 256 2",undefined,c.teal,3);}
    else {for(let i=0;i<3;i++){rect("Track",72,64+i*19,194,7,c.edge,4);rect("Value",72,64+i*19,194*[.8,.58,.35][i],7,[c.teal,c.violet,c.amber][i],4);text(["Won","Open","Review"][i],16,56+i*19,54,10,c.muted);}}
  }else if(n<=83){
    box(14,56,272,70);icon(n===79?"calendar":n===78?"layers":"task",24,72,.8,c.teal);
    label(n===79?"Discovery meeting":n===82?"Due tomorrow":"Review proposal",54,63,224);
    text("Sales team · Assigned",54,88,224,11,c.muted);
  }else{
    box(14,56,272,70);icon(n<=91?"layers":n<=95?"contacts":"task",24,72,.8,c.teal);
    label(n<=91?"Q-1042 · Northstar":n<=95?"Ava Morgan":"Record updated",54,63,224);
    text(n<=91?"Draft · $240":n<=95?"Sales team":"Workspace · Today",54,88,224,11,c.muted);
  }
  return b.s;
}
export function patternScene(id:string,name:string):Scene {
  const c=ink.Dark,b=sceneBuilder(id+" / "+name,480,220),{rect,text,icon}=b;
  rect("Pattern surface",0,0,480,220,c.surface,16,c.card,c.edge);
  text(id,16,10,440,12,c.teal,600);text(name,16,34,448,18,c.text,700);
  const kind=/feedback|notice|error|state|recovery/i.test(name)?"info":/filter|search|selection/i.test(name)?"filter":/form|edit/i.test(name)?"task":/navigation/i.test(name)?"layers":"target";
  rect("Example region",16,75,448,126,c.nav,12,undefined,c.edge);
  icon(kind,30,91,.9,c.teal);
  text("Scoped interaction",62,88,380,14,c.text,600);
  const record=catalog.patterns.find(p=>p.id===id) as {Interaction?:string;Verification?:string}|undefined;
  const wrap=(value:string,y:number)=>{
    const words=value.split(/\s+/);let line="",row=0;
    for(const word of words){if((line+" "+word).length>58){text(line,30,y+row++*17,416,11,c.muted);line="";}line+=(line?" ":"")+word;if(row>=2)break;}
    if(line&&row<2)text(line,30,y+row*17,416,11,c.muted);
  };
  wrap(record?.Interaction??"Apply the owning feature's current access and state.",124);
  text("Verification follows the linked pattern contract",30,174,416,11,c.teal,600);
  return b.s;
}
export function templateScene(id:string,name:string):Scene {
  const c=ink.Light,b=sceneBuilder(id+" / "+name,480,240),{rect,text}=b;
  rect("Template",0,0,480,240,c.bg,16,c.surface,c.edge);
  text(id+" / "+name,16,10,448,18,c.text,700);
  rect("Header region",16,52,448,32,c.nav,8);text("Header / actions",26,55,400,12,c.text,600);
  rect("Primary region",16,96,288,126,c.surface,8,undefined,c.edge);text(name+" / primary",26,104,268,13,c.text,600);
  rect("Context region",316,96,148,126,c.card,8,undefined,c.edge);text("Context / state",324,104,136,12,c.muted,500);
  const record=catalog.templates.find(t=>t.id===id) as {Regions?:string}|undefined;
  const words=(record?.Regions??"Scoped content and independent states").split(/\s+/);let line="",row=0;
  for(const word of words){if((line+" "+word).length>36){text(line,26,132+row++*18,268,11,c.muted);line="";}line+=(line?" ":"")+word;if(row>=3)break;}
  if(line&&row<3)text(line,26,132+row*18,268,11,c.muted);
  return b.s;
}
export const motionNotes=motion;
export const geometrySpec=geometry;
export const typographySpec=typeRoles;
