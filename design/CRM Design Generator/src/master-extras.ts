import { ink, Lang, Scene, sceneBuilder, Theme3 } from "./master-scene";
export function contacts(theme:Theme3,lang:Lang,width=1440):Scene {
  const c=ink[theme], fa=lang==="fa", mobile=width<600, stacked=width<1024, side=mobile?0:stacked?64:232, pad=mobile?16:24;
  const b=sceneBuilder("CRM / Contacts and filters / "+theme+" / "+lang,width,stacked?1300:850);
  const {rect,text,icon,path}=b;
  rect("Canvas",0,0,width,b.s.height,c.bg,0,theme==="Dark"?"#20364A":"#E3E9F8");
  const x=side+pad, full=width-side-pad*2, w=stacked?full:full-360;
  if(side){
    rect("Navigation",8,12,side-16,820,c.nav,18,undefined,c.edge,1,true);
    if(!stacked)text("CRM Project",20,24,side-40,18,c.text,700,lang);
    (fa?["داشبورد","مخاطبان","شرکت‌ها","سرنخ‌ها","معاملات"]:["Dashboard","Contacts","Companies","Leads","Deals"]).forEach((v,i)=>{
      if(i===1)rect("Selected navigation",16,83+i*42,side-32,38,c.emerald,10,undefined,undefined,.22);
      icon(["dashboard","contacts","company","lead","deal"][i],24,92+i*42,.7,i===1?c.emerald:c.muted);
      if(!stacked)text(v,50,87+i*42,side-76,13,i===1?c.emerald:c.text,600,lang);
    });
  }
  rect("Top bar",x,16,full,54,c.surface,14,undefined,c.edge,1,true);
  icon("search",x+14,31,.7,c.muted);
  text(fa?"جستجوی سراسری":"Search everything...",x+40,28,220,13,c.muted,500,lang);
  text(fa?"مخاطبان":"Contacts",x,96,w,28,c.text,700,lang);
  text(fa?"مخاطبان مجاز فضای کاری":"Contacts in your authorized workspace",x,139,w,14,c.muted,400,lang);
  rect("Table surface",x,180,w,510,c.surface,18,undefined,c.edge,1,true);
  rect("Local search",x+14,196,Math.min(w-28,245),36,c.nav,10,undefined,c.edge);
  icon("search",x+24,205,.65,c.muted);
  text(fa?"جستجوی مخاطبان":"Search contacts",x+47,202,180,13,c.muted,400,lang);
  const fy=244, fx=x+14;
  ["Status","Owner"].forEach((v,i)=>{
    const label=fa?["وضعیت","مالک"][i]:v;
    rect("Quick filter",fx+i*100,fy,92,34,c.card,10,undefined,c.edge);
    text(label,fx+8+i*100,fy+5,76,13,c.text,600,lang,"center");
  });
  const headY=290;
  rect("Active filter chip",x+14,headY,116,26,c.teal,13,undefined,undefined,.18);
  text(fa?"فعال ×":"Active ×",x+22,headY+3,100,12,c.teal,600,lang);
  text(fa?"۶ نتیجه":"6 results",x+140,headY+3,100,12,c.muted,500,lang);
  const ty=headY+42;
  rect("Table header",x+12,ty,w-24,34,c.nav,8);
  text(fa?"نام مخاطب":"Contact name",x+24,ty+5,mobile?w-48:w*.35,12,c.muted,700,lang);
  if(!mobile) {
    text(fa?"شرکت":"Company",x+w*.38,ty+5,w*.22,12,c.muted,700,lang);
    text(fa?"وضعیت":"Status",x+w*.62,ty+5,w*.15,12,c.muted,700,lang);
    text(fa?"مالک":"Owner",x+w*.79,ty+5,w*.18,12,c.muted,700,lang);
  }
  const names=fa?["آوا رضایی","نیما احمدی","سارا کریمی","امیر نوری","لیلا مرادی","آرمان سهرابی"]:
    ["Ava Morgan","Noah Patel","Maya Chen","Sam Rivera","Leila Park","Alex Reed"];
  names.forEach((v,i)=>{
    const yy=ty+38+i*48;
    rect("Avatar",x+24,yy+7,28,28,[c.teal,c.violet,c.indigo][i%3],14,undefined,undefined,.22);
    icon("contacts",x+30,yy+13,.65,[c.teal,c.violet,c.indigo][i%3]);
    text(v,x+60,yy+8,mobile?w-84:w*.29,13,c.text,600,lang);
    if(!mobile){
      text(["Northstar","Atlas","Meridian"][i%3],x+w*.38,yy+8,w*.22,13,c.muted,400,"en");
      rect("Status",x+w*.62,yy+8,68,24,c.emerald,12,undefined,undefined,.18);
      text(fa?"فعال":"Active",x+w*.62+6,yy+10,56,11,c.emerald,600,lang,"center");
      text(fa?"تیم فروش":"Sales team",x+w*.79,yy+8,w*.18,12,c.muted,400,lang);
    }
    rect("Row divider",x+16,yy+46,w-32,1,c.edge,0,undefined,undefined,.6);
  });
  text(fa?"صفحه ۱ از ۱":"Page 1 of 1",x+24,ty+340,160,12,c.muted,500,lang);
  const fw=stacked?w:340, fx2=stacked?x:width-pad-fw, fy2=stacked?830:95, fh=stacked?400:480;
  rect("Advanced filter / sheet",fx2,fy2,fw,fh,c.surface,18,undefined,c.edge,1,true);
  text(fa?"فیلترهای پیشرفته":"Advanced filters",fx2+16,fy2+12,fw-48,18,c.text,700,lang);
  icon("close",fx2+fw-32,fy2+18,.65,c.muted);
  text(fa?"وضعیت":"Status",fx2+16,fy2+55,fw-32,13,c.text,600,lang);
  rect("Multi-select",fx2+16,fy2+80,fw-32,36,c.nav,9,undefined,c.edge);
  text(fa?"فعال، در انتظار":"Active, Pending",fx2+26,fy2+86,fw-52,13,c.text,500,lang);
  text(fa?"مالک":"Owner",fx2+16,fy2+128,fw-32,13,c.text,600,lang);
  rect("Owner select",fx2+16,fy2+153,fw-32,36,c.nav,9,undefined,c.edge);
  text(fa?"تیم فروش":"Sales team",fx2+26,fy2+159,fw-52,13,c.text,500,lang);
  text(fa?"بازه زمانی":"Date range",fx2+16,fy2+202,fw-32,13,c.text,600,lang);
  rect("Date range",fx2+16,fy2+226,fw-32,36,c.nav,9,undefined,c.edge);
  text(fa?"۱ تا ۳۰ خرداد ۱۴۰۵":"Jun 1 – Jun 30, 2026",fx2+26,fy2+232,fw-52,13,c.text,500,lang);
  text(fa?"نمای ذخیره‌شده":"Saved view",fx2+16,fy2+276,fw-32,13,c.text,600,lang);
  text(fa?"مخاطبان فعال":"Active contacts",fx2+16,fy2+300,fw-32,13,c.muted,400,lang);
  rect("Apply",fx2+fw-122,fy2+fh-48,106,32,c.emerald,9);
  text(fa?"اعمال":"Apply",fx2+fw-116,fy2+fh-43,94,13,c.onPrimary,700,lang,"center");
  text(fa?"پاک کردن":"Clear",fx2+16,fy2+fh-43,80,13,c.muted,600,lang);
  if(fa) for(const shape of b.s.shapes) shape.x=width-shape.x-shape.w;
  void path; return b.s;
}
export function feedback(theme:Theme3,lang:Lang):Scene {
  const c=ink[theme],fa=lang==="fa",b=sceneBuilder("CRM / Feedback / "+theme+" / "+lang,1080,730);
  const {rect,text,icon}=b,l=(en:string,ps:string)=>fa?ps:en;
  rect("Ambient background",0,0,1080,730,c.bg,0,theme==="Dark"?"#203B50":"#D7E8F4");
  text(l("Feedback & overlays","بازخورد و پنجره‌ها"),24,18,1032,24,c.text,700,lang);
  const names=fa?["مخاطب ایجاد شد","ذخیره انجام نشد","تغییرات را بررسی کنید","اطلاعات به‌روز شد","در حال ذخیره","ذخیره بخشی از اطلاعات","گزارش آماده است","بازگردانی تغییر"]:["Contact created","Save failed","Review changes","Update available","Saving changes","Partially saved","Report ready","Undo change"];
  const descriptions=fa?["مخاطب به فضای کاری اضافه شد","برای تلاش دوباره جزئیات را بررسی کنید","پیش از ادامه اطلاعات را بررسی کنید","نمای فضای کاری به‌روز شد","لطفاً تا پایان عملیات منتظر بمانید","برخی رکوردها نیاز به بررسی دارند","گزارش در دسترس است","بازگردانی در صورت مجاز بودن"]:
    ["Added to the workspace","Review details before retrying","Check the information before continuing","Workspace view refreshed","Please wait for completion","Some records need review","Your report is available","Available when reversal is permitted"];
  const colors=[c.emerald,c.coral,c.amber,c.indigo,c.teal,c.violet,c.emerald,c.indigo];
  const glyphs=["check","close","warning","info","layers","task","check","chart"];
  names.forEach((v,i)=>{
    const x=24+(i%2)*520,y=72+Math.floor(i/2)*94;
    rect("Toast / glass",x,y,500,82,theme==="Dark"?"#214051":"#F9FCFF",16,theme==="Dark"?"#182A38":"#E0EAFB",c.edge,.96,true);
    b.s.shapes[b.s.shapes.length-1].blur=16;
    rect("Toast / edge light",x+18,y+1,108,2,colors[i],1,undefined,undefined,.55);
    const ix=fa?x+446:x+14,tx=fa?x+46:x+66;
    rect("Semantic icon well",ix,y+17,40,40,colors[i],12,undefined,undefined,.17);
    icon(glyphs[i],ix+10,y+27,.85,colors[i]);
    text(v,tx,y+10,388,16,c.text,700,lang);
    text(descriptions[i],tx,y+39,388,12,c.muted,400,lang);
    icon("close",fa?x+14:x+468,y+15,.65,c.muted);
    if(i===4){rect("Progress track",tx,y+68,360,3,c.edge,2);rect("Progress value",tx,y+68,170,3,colors[i],2);}
  });
  const panels=[l("Dialog","گفتگو"),l("Drawer","پنل جانبی"),l("Dropdown","فهرست")];
  panels.forEach((title,i)=>{
    const x=24+i*348,y=465;
    rect("Preview stage",x,y,328,242,c.nav,16,c.card,c.edge);
    text(title,x+12,y+7,304,13,c.muted,600,lang);
    if(i===0){
      const xx=x+20,yy=y+49;
      rect("Modal scrim",x+8,y+30,312,202,c.bg,12,undefined,undefined,.65);
      rect("Confirmation dialog",xx,yy,288,154,c.surface,15,c.card,c.edge,1,true);
      text(l("Confirm changes","تأیید تغییرات"),xx+14,yy+10,236,16,c.text,700,lang);
      icon("close",xx+258,yy+15,.65,c.muted);
      text(l("Save this contact?","این مخاطب ذخیره شود؟"),xx+14,yy+44,260,13,c.muted,400,lang);
      rect("Cancel",xx+14,yy+106,88,32,c.nav,8,undefined,c.edge);
      text(l("Cancel","انصراف"),xx+18,yy+111,80,12,c.text,600,lang,"center");
      rect("Confirm",xx+148,yy+106,126,32,c.emerald,8);
      text(l("Save changes","ذخیره تغییرات"),xx+152,yy+111,118,12,c.onPrimary,700,lang,"center");
    }else if(i===1){
      const xx=x+114,yy=y+32;
      rect("Drawer",xx,yy,208,204,c.surface,12,c.card,c.edge,1,true);
      text(l("Contact details","جزئیات مخاطب"),xx+12,yy+10,164,15,c.text,700,lang);
      icon("close",xx+179,yy+15,.6,c.muted);
      rect("Divider",xx+12,yy+40,184,1,c.edge);
      [l("Overview","نمای کلی"),l("Recent activity","فعالیت‌های اخیر"),l("Owner","مالک")].forEach((v,j)=>{
        icon(["contacts","task","info"][j],xx+14,yy+55+j*42,.65,c.teal);
        text(v,xx+38,yy+51+j*42,154,13,c.text,600,lang);
      });
    }else{
      const xx=x+58,yy=y+64;
      rect("Menu trigger",xx,y+31,160,29,c.surface,8,undefined,c.edge);
      text(l("Workspace menu","فهرست فضای کاری"),xx+8,y+35,144,12,c.text,600,lang);
      rect("Dropdown menu",xx,yy,210,160,c.surface,12,c.card,c.edge,1,true);
      [l("Sales team","تیم فروش"),l("Customer team","تیم مشتریان"),l("Operations team","تیم عملیات")].forEach((v,j)=>{
        if(j===0)rect("Selected option",xx+8,yy+8+j*48,194,42,c.teal,8,undefined,undefined,.16);
        icon("company",xx+16,yy+17+j*48,.65,c.teal);
        text(v,xx+40,yy+13+j*48,160,13,c.text,600,lang);
      });
    }
  });
  return b.s;
}
