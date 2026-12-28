import { api, Component, Container, Instance, Node, Text } from "./api";
import { Context, bindPaint, icon, panel, textAt } from "./design-render";
import { nodeRef } from "./design-ownership";
import { solid } from "./render";
import { hex, Locale, Theme } from "./tokens";

type Spec = { name: string; states: string[]; directional?: boolean; glyph?: string; height?: number; sizes?: boolean };
const specs: Spec[] = [
  {name:"Button",states:["Default","Hover","Focus","Disabled","Loading"],glyph:"plus",sizes:true},
  {name:"IconButton",states:["Default","Hover","Focus","Disabled"],glyph:"settings",sizes:true},
  {name:"Input",states:["Default","Focus","Error","Disabled"],glyph:"contacts",sizes:true},
  {name:"Search",states:["Default","Focus","Disabled"],glyph:"search",sizes:true,directional:true},
  {name:"Textarea",states:["Default","Focus","Error"]},
  {name:"Select",states:["Default","Focus","Disabled"],glyph:"chevron"},
  {name:"Checkbox",states:["Default","Selected","Focus","Disabled"],glyph:"task"},
  {name:"Radio",states:["Default","Selected","Focus","Disabled"]},
  {name:"Switch",states:["Default","Selected","Focus","Disabled"]},
  {name:"Tabs",states:["Default","Selected","Focus"]},
  {name:"Badge",states:["Default","Success","Warning","Error"]},
  {name:"Status",states:["Success","Warning","Error","Information"]},
  {name:"Avatar",states:["Default"]},
  {name:"Card",states:["Default","Selected"],height:128},
  {name:"Progress",states:["Default","Loading"]},
  {name:"Tooltip",states:["Default"]},
  {name:"Dropdown",states:["Default","Selected"],height:128},
  {name:"Dialog",states:["Default","Loading"],height:128},
  {name:"Drawer",states:["Default"],height:128},
  {name:"Toast",states:["Success","Error","Warning","Information","Loading","Partial","Actionable"],glyph:"task",height:76,directional:true},
  {name:"Skeleton",states:["Default"]},
  {name:"Empty",states:["Default"],height:128},
  {name:"Navigation",states:["Default","Active","Focus"],directional:true,glyph:"dashboard"}
];
const statusRole: Record<string, "success"|"warning"|"error"|"info"> = {
  Success:"success", Warning:"warning", Error:"error", Information:"info", Partial:"warning", Actionable:"info", Loading:"info"
};
const navItems=["dashboard","contacts","company","lead","deal","task","calendar"];
function key(name: string, theme: Theme, state: string, direction: "LTR"|"RTL",size="Medium",item="dashboard"): string {
  return ["component",name,theme,state,direction,size,...(name==="Navigation"?[item]:[])].join("/");
}
function decorate(c: Component, ctx: Context, spec: Spec, theme: Theme, state: string, direction: "LTR"|"RTL",item="dashboard"): void {
  const role = statusRole[state];
  const primary = spec.name === "Button" && state !== "Disabled";
  const active = state === "Active" || state === "Selected";
  c.fills = [solid(primary ? hex(theme,"primary") : active ? hex(theme,"selected") : state==="Hover" ? hex(theme,"hover") : hex(theme,"surface"))];
  c.strokes = [solid(state === "Focus" ? hex(theme,"focus") : role ? hex(theme,role) : hex(theme,"border"))];
  c.strokeWeight = state === "Focus" ? 2 : 1; c.cornerRadius = spec.name === "Badge" || spec.name === "Status" ? 24 : 12;
  const locale: Locale = direction === "RTL" ? "fa" : "en";
  const ink = primary ? hex(theme,"onPrimary") : state === "Disabled" ? hex(theme,"muted") : hex(theme,"text");
  if(spec.name==="Dialog" || spec.name==="Drawer") {
    textAt(c,ctx,spec.name==="Dialog"?"Create contact":"Contact details",12,10,204,"heading",theme,"en");
    panel(c,"Divider",12,43,206,1,solid(hex(theme,"border")),0);
    textAt(c,ctx,spec.name==="Dialog"?"Review contact details.":"Northstar · Account",12,50,204,"caption",theme,"en","muted");
    const action=panel(c,"Primary action",112,82,106,32,solid(hex(theme,"primary")),8);
    textAt(action,ctx,state==="Loading"?"Saving…":"Continue",8,6,90,"button",theme,"en","onPrimary");
    return;
  }
  if(spec.name==="IconButton") { icon(c,"settings",103,14,hex(theme,"primary")); return; }
  if(spec.name==="Search" && direction==="RTL") {
    icon(c,"search",194,14,hex(theme,"muted"));
    textAt(c,ctx,"جستجوی سراسری",12,12,174,"input",theme,"fa","muted"); return;
  }
  if(spec.name==="Card") {
    textAt(c,ctx,"Won value",12,12,200,"label",theme,"en","muted");
    textAt(c,ctx,"$327,000",12,40,204,"metric",theme,"en");
    panel(c,"Accent",12,104,64,4,solid(hex(theme,"chartWon")),2); return;
  }
  if(spec.name==="Dropdown") {
    textAt(c,ctx,"Workspace options",12,10,204,"label",theme,"en");
    for(let i=0;i<2;i++) {
      panel(c,"Menu item",8,40+i*40,214,36,solid(hex(theme,i===0 && state==="Selected"?"selected":"elevated")),8);
      textAt(c,ctx,i===0?"Current workspace":"Manage workspace",18,47+i*40,194,"table",theme,"en");
    }
    return;
  }
  if(spec.name==="Empty") {
    icon(c,"contacts",102,10,hex(theme,"primary"));
    textAt(c,ctx,"No contacts yet",12,42,206,"heading",theme,"en");
    textAt(c,ctx,"Create a contact to get started.",12,78,206,"caption",theme,"en","muted"); return;
  }
  if(spec.name==="Badge" || spec.name==="Status") {
    const r=role??"info", label=state==="Default"?"New":state;
    const pill=panel(c,"Content-sized label",12,10,Math.min(190,36+label.length*8),32,solid(hex(theme,r),0.15),16);
    panel(pill,"Status",10,12,8,8,solid(hex(theme,r)),4);
    textAt(pill,ctx,label,24,6,150,"label",theme,"en",r); return;
  }
  if(spec.name==="Tabs") {
    textAt(c,ctx,"Overview",12,12,96,"label",theme,"en");
    textAt(c,ctx,"Details",120,12,96,"label",theme,"en","muted");
    panel(c,"Selected tab indicator",12,44,82,3,solid(hex(theme,"primary")),2); return;
  }
  if(spec.name==="Textarea") {
    textAt(c,ctx,"Add notes about this contact",12,12,204,"input",theme,"en","muted");
    panel(c,"Resize handle",204,42,12,2,solid(hex(theme,"border")),1); return;
  }
  if(spec.name==="Toast" && direction==="RTL") {
    const titles:Record<string,string>={Success:"مخاطب ایجاد شد",Error:"ذخیره انجام نشد",Warning:"تغییرات را بررسی کنید",Information:"به‌روزرسانی در دسترس است",Loading:"در حال ذخیره…",Partial:"ذخیره بخشی از اطلاعات",Actionable:"تلاش دوباره"};
    icon(c,"task",194,14,hex(theme,role ?? "info"));
    textAt(c,ctx,titles[state],12,12,174,"label",theme,"fa");
    textAt(c,ctx,"بستن",12,40,174,"caption",theme,"fa","muted");
    panel(c,"Feedback duration",12,70,190,2,solid(hex(theme,role ?? "info")),1); return;
  }
  if (spec.name === "Navigation") {
    if (state === "Active") panel(c,"Active edge",direction === "RTL" ? 216 : 0,8,4,36,solid(hex(theme,"primary")),2);
    icon(c,item,direction === "RTL" ? 184 : 12,14,hex(theme,"primary"));
    textAt(c,ctx,direction === "RTL" ? "داشبورد" : "Dashboard",direction === "RTL" ? 12 : 44,12,164,"label",theme,locale);
    return;
  }
  if (spec.name === "Progress") {
    panel(c,"Track",12,32,196,6,solid(hex(theme,"border")),3);
    panel(c,"Value",12,32,132,6,solid(hex(theme,"primary")),3);
    textAt(c,ctx,"67% complete",12,4,194,"caption",theme,"en"); return;
  }
  if (spec.name === "Skeleton") {
    panel(c,"Placeholder line",12,12,130,8,solid(hex(theme,"border")),4);
    panel(c,"Placeholder line short",12,28,84,8,solid(hex(theme,"border")),4); return;
  }
  if (spec.name === "Checkbox" || spec.name === "Radio" || spec.name === "Switch") {
    const control = panel(c,"Control",12,12,spec.name === "Switch" ? 36 : 22,22,
      solid(active ? hex(theme,"primary") : hex(theme,"elevated")),spec.name === "Checkbox" ? 4 : 12);
    if (active) panel(control,"Selected",5,5,12,12,solid(hex(theme,"onPrimary")),6);
    textAt(c,ctx,spec.name,58,12,150,"label",theme,"en"); return;
  }
  if (spec.name === "Avatar") {
    const a=panel(c,"Avatar initials",12,6,40,40,solid(hex(theme,"accent")),20);
    textAt(a,ctx,"AM",4,10,32,"label",theme,"en","onPrimary");
    textAt(c,ctx,"Avery Morgan",62,12,146,"label",theme,"en"); return;
  }
  const glyph = spec.glyph;
  if (glyph) icon(c,glyph,12,14,primary ? ink : role ? hex(theme,role) : hex(theme,"muted"));
  else if (role) panel(c,"Status marker",12,20,10,10,solid(hex(theme,role)),5);
  const title = spec.name === "Button" ? (state === "Loading" ? "Creating…" : "Create contact") :
    spec.name === "Toast" ? ({Success:"Contact created",Error:"Save failed",Warning:"Review changes",Information:"Update available",Loading:"Saving…",Partial:"Partially saved",Actionable:"Retry upload"} as Record<string,string>)[state] :
    spec.name === "Input" ? (state === "Error" ? "Invalid email" : "Contact name") :
    spec.name === "Search" ? "Search contacts" : spec.name === "Empty" ? "No contacts yet" : spec.name;
  textAt(c,ctx,title,glyph || role ? 44 : 12,12,glyph || role ? 168 : 196,"label",theme,"en");
  if (spec.name === "Toast") {
    textAt(c,ctx,state==="Actionable"?"Retry  ·  Dismiss":"Dismiss  ×",44,40,168,"caption",theme,"en","muted");
    panel(c,"Feedback duration",12,70,190,2,solid(hex(theme,role ?? "info")),1);
  }
}
export function componentLibrary(section: Container, ctx: Context): void {
  const board = panel(section,"Representative library / local components",24,40,1580,100,solid("#F1F5F9"),24);
  textAt(board,ctx,"CRM / Component library",24,16,700,"page","Light","en");
  textAt(board,ctx,"Editable local variants · visual states for review",24,58,900,"body","Light","en","muted");
  let y=104;
  for (let start=0; start<specs.length; start+=3) {
    const row=specs.slice(start,start+3);
    const rows=Math.max(...row.map(s=>Math.ceil(s.states.length*2*(s.directional?2:1)*(s.sizes?3:1)*(s.name==="Navigation"?navItems.length:1)/2)));
    const cellHeight=Math.max(...row.map(s=>s.height ?? 60))+8;
    const height=54+rows*cellHeight+16;
    row.forEach((spec,col)=>{
      const group=panel(board,spec.name + " / variants",24+col*516,y,500,height,solid("#FFFFFF"));
      textAt(group,ctx,spec.name,12,8,440,"heading","Light","en");
      const components: Component[]=[];
      for (const theme of ["Light","Dark"] as const) for (const state of spec.states)
        for (const direction of (spec.directional ? ["LTR","RTL"] : ["LTR"]) as ("LTR"|"RTL")[])
        for (const size of (spec.sizes ? ["Small","Medium","Large"] : ["Medium"])) {
        for (const item of (spec.name==="Navigation"?navItems:["dashboard"])) {
          const i=components.length, c=api.createComponent(); group.appendChild(c);
          const h=spec.height ?? (size==="Small"?40:size==="Large"?60:52);
          c.resize(230,h); c.x=12+(i%2)*244; c.y=48+Math.floor(i/2)*cellHeight;
          c.name="Theme="+theme+", State="+state+(spec.directional ? ", Direction="+direction : "")+(spec.sizes ? ", Size="+size : "")+(spec.name==="Navigation"?", Item="+item:"");
          decorate(c,ctx,spec,theme,state,direction,item);
          const fill=spec.name==="Button" && state!=="Disabled"?"primary":
            state==="Active" || state==="Selected"?"selected":state==="Hover"?"hover":"surface";
          ctx.pending.push(bindPaint(ctx,c,theme,fill));
          if(!spec.height && size!=="Medium") for(const child of c.children) child.y+=(h-52)/2;
          ctx.refs[key(spec.name,theme,state,direction,size,item)]=c.id; components.push(c);
        }
        }
      const set=api.combineAsVariants(components,group);
      set.name="CRM R2 / "+spec.name; set.x=12; set.y=48;
    });
    y+=height+16;
  }
  board.resize(1580,y+16);
  ctx.refs.componentBoard=board.id;
  const feedback=panel(section,"Feedback / localized examples",24,board.height+64,1580,440,solid("#F1F5F9"),24);
  textAt(feedback,ctx,"Feedback / transient notifications",20,12,1000,"heading","Light","en");
  textAt(feedback,ctx,"Use inline validation for fields and persistent messages for blocking issues.",20,42,1100,"caption","Light","en","muted");
  for(const [row,theme] of (["Light","Dark"] as const).entries()) {
    for(const [col,locale] of (["en","fa"] as const).entries()) {
      const box=panel(feedback,theme+" / "+locale,16+col*780,74+row*180,764,168,solid(hex(theme,"surface")),12);
      const examples=locale==="en"?["Contact created","Save failed","Review changes","Update available"]:
        ["مخاطب ایجاد شد","ذخیره انجام نشد","تغییرات را بررسی کنید","به‌روزرسانی در دسترس است"];
      (["Success","Error","Warning","Information"] as const).forEach((state,i)=>{
        ctx.pending.push(placeComponent(box,ctx,"Toast",theme,state,locale==="fa"?"RTL":"LTR",12+(i%3)*246,8+Math.floor(i/3)*78,examples[i],locale).then(()=>{}));
      });
    }
  }
}
function firstText(n: Node): Text | null {
  if (n.type === "TEXT") return n as Text;
  if ("children" in n) for (const child of (n as Container).children) {
    const t=firstText(child); if(t) return t;
  }
  return null;
}
export async function placeComponent(parent: Container, ctx: Context, name: string, theme: Theme, state: string,
  direction: "LTR"|"RTL", x: number, y: number, copy?: string, locale: Locale=direction==="RTL"?"fa":"en",item="dashboard"): Promise<Instance> {
  const c=await nodeRef<Component>(ctx.refs,key(name,theme,state,direction,"Medium",item),"COMPONENT");
  const instance=c.createInstance(); parent.appendChild(instance); instance.x=x; instance.y=y;
  if(copy) {
    const t=firstText(instance); if(!t) throw Error("Component text missing: "+name);
    const font=ctx.fonts[locale][500];
    t.fontName=font; t.characters=copy; t.textAlignHorizontal=locale==="fa"?"RIGHT":"LEFT";
  }
  return instance;
}
