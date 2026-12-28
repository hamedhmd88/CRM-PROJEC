import { Container, Frame } from "./api";
import { Context, bindPaint, brand, gradient, icon, panel, textAt } from "./design-render";
import { placeComponent } from "./components-r2";
import { dashboard } from "./dashboard";
import { elevated } from "./materials";
import { direction, words } from "./localization";
import { solid } from "./render";
import { hex, Locale, Theme } from "./tokens";

export function shell(parent: Container,ctx: Context,t: Theme,loc: Locale,width: number): number {
  const fa=loc==="fa", a=words(loc), desktop=width>=1024, tablet=width>=768;
  const sidebar=desktop?256:tablet?64:0, header=desktop?72:64, margin=desktop?24:16;
  const root=panel(parent,"Shell / "+width+" / "+loc+" / "+t,0,0,width,120,
    gradient(hex(t,"background"),t==="Dark"?"#182C30":"#E5EAF6"),0);
  const navX=fa?width-sidebar:0, mainX=fa?0:sidebar;
  if(sidebar) {
    const nav=panel(root,"Navigation / "+(desktop?"expanded":"collapsed"),navX,0,sidebar,120,solid(hex(t,"surface")),0);
    ctx.pending.push(bindPaint(ctx,nav,t,"surface"));
    brand(nav,desktop?(fa?198:20):12,22,hex(t,"primary"));
    if(desktop) {
      textAt(nav,ctx,"CRM Project",fa?20:70,22,166,"heading",t,loc);
      textAt(nav,ctx,a.workspace,16,92,224,"caption",t,loc,"muted");
    }
    const items=[["dashboard",a.dashboard],["contacts",a.contacts],["company",a.companies],["lead",a.leads],
      ["deal",a.deals],["task",a.tasks],["calendar",a.calendar]];
    items.forEach(([glyph,label],i)=>{
      const y=desktop?126+i*56+(i>=3?30:0):98+i*54;
      if(desktop) {
        ctx.pending.push(placeComponent(nav,ctx,"Navigation",t,i===0?"Active":"Default",direction(loc),13,y,label,loc,glyph).then(()=>{}));
      } else {
        const cell=panel(nav,label,10,y,44,44,solid(hex(t,i===0?"selected":"surface")),12);
        icon(cell,glyph,10,10,hex(t,i===0?"primary":"muted"));
      }
    });
    if(desktop) {
      textAt(nav,ctx,fa?"فروش":"Sales",16,290,224,"caption",t,loc,"muted");
      textAt(nav,ctx,fa?"فضای کاری تیم فروش":"Sales workspace",16,574,224,"caption",t,loc,"muted");
    }
  }
  const mainW=width-sidebar;
  const top=panel(root,"Header / translucent surface",mainX,0,mainW,header,solid(hex(t,"surface"),0.92),0);
  top.effects=[{type:"BACKGROUND_BLUR",blurType:"NORMAL",radius:12,visible:true}];
  if(desktop) {
    textAt(top,ctx,fa?"فضای کاری  /  داشبورد":"Workspace  /  Dashboard",fa?mainW-270:20,24,250,"label",t,loc,"muted");
    const searchX=fa?160:mainW-510;
    ctx.pending.push(placeComponent(top,ctx,"Search",t,"Default",direction(loc),searchX,10,a.search,loc).then(()=>{}));
    icon(top,"bell",fa?104:mainW-260,24,hex(t,"muted"));
    const av=panel(top,"Profile",fa?16:mainW-218,14,44,44,solid(hex(t,"accent")),22);
    textAt(av,ctx,fa?"ا":"A",7,9,30,"label",t,loc,"onPrimary");
    textAt(top,ctx,fa?"اوری مورگان":"Avery Morgan",fa?64:mainW-166,24,140,"label",t,loc);
  } else {
    icon(top,"menu",fa?mainW-42:16,20,hex(t,"primary"));
    textAt(top,ctx,"CRM",fa?mainW-110:48,19,62,"heading",t,loc);
    icon(top,"search",fa?56:mainW-76,20,hex(t,"muted"));
    icon(top,"bell",fa?20:mainW-40,20,hex(t,"muted"));
  }
  const content=panel(root,"Dashboard preview / reflow",mainX+margin,header+24,mainW-2*margin,100,
    solid(hex(t,"background"),0),0);
  content.clipsContent=false;
  const h=dashboard(content,ctx,t,loc,mainW-2*margin);
  content.resize(mainW-2*margin,h);
  const total=header+24+h+32;
  root.resize(width,total);
  top.constraints={horizontal:"STRETCH",vertical:"MIN"};
  content.constraints={horizontal:"STRETCH",vertical:"MIN"};
  if(sidebar) {
    // Resize the navigation background after the dashboard height is known.
    const n=root.children.find(c=>c.name.startsWith("Navigation /"));
    if(n && n.type==="FRAME") {
      (n as Frame).resize(sidebar,total);
      (n as Frame).constraints={horizontal:fa?"MAX":"MIN",vertical:"STRETCH"};
    }
  }
  return total;
}

export function desktopShells(section: Container,ctx: Context): void {
  let y=40;
  for(const loc of ["en","fa"] as const) {
    let rowH=0;
    for(const [i,t] of (["Light","Dark"] as const).entries()) {
      const holder=panel(section,"Desktop / "+loc+" / "+t,24+i*1480,y,1440,100,solid(hex(t,"background")),16);
      const h=shell(holder,ctx,t,loc,1440); holder.resize(1440,h); rowH=Math.max(rowH,h);
    }
    y+=rowH+32;
  }
  const controls=panel(section,"Shell controls / open states",24,y,1440,640,solid("#19232D"),20);
  textAt(controls,ctx,"Application shell / controls",24,16,800,"section","Dark","en");
  const groups=[
    {label:"Command palette",name:"Search",copy:"Search contacts, deals or tasks",rows:["Contacts  /  Northstar team","Deals  /  Renewal proposal","Tasks  /  Follow-up"]},
    {label:"Notification center",name:"Select",copy:"Notifications",rows:["Proposal approved · 10:42","Contact assigned · 09:18","View all notifications"]},
    {label:"Profile menu",name:"Select",copy:"Avery Morgan",rows:["Sales workspace","Profile settings","Sign out"]},
    {label:"Appearance",name:"Select",copy:"Dark",rows:["Light","Dark  ✓","System"]},
    {label:"Language",name:"Select",copy:"English / فارسی",rows:["English  ✓","فارسی","Language applies to this workspace"]},
    {label:"Responsive navigation",name:"Select",copy:"Workspace",rows:["Dashboard","Contacts","Deals and tasks"]}
  ] as const;
  groups.forEach(({label,name,copy,rows},i)=>{
    const x=24+(i%3)*472, yy=66+Math.floor(i/3)*280;
    const box=panel(controls,label,x,yy,448,260,gradient("#22303C","#1B2934"),16);
    elevated(box,"Dark");
    textAt(box,ctx,label,16,10,410,"heading","Dark","en");
    ctx.pending.push(placeComponent(box,ctx,name,"Dark","Default","LTR",16,48,copy).then(()=>{}));
    rows.forEach((s,j)=>{
      panel(box,"Menu divider",16,110+j*44,414,1,solid(hex("Dark","border")),0);
      textAt(box,ctx,s,24,116+j*44,396,"table","Dark",s==="فارسی"?"fa":"en","muted");
    });
  });
  ctx.refs.shellControls=controls.id;
}
