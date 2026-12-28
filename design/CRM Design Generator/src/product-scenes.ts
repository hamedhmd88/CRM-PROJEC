import { catalog } from "./catalog.generated";
import { workflow } from "./workflows";
import { ink, Lang, Scene, sceneBuilder, Theme3 } from "./master-scene";
export type PageRecord=(typeof catalog.pages)[number];
const faNames=["ورود","داشبورد","مخاطبان","جزئیات مخاطب","شرکت‌ها","جزئیات شرکت","سرنخ‌ها","معاملات","تابلوی خط فروش","محصولات","پیش‌فاکتورها","پیش‌فاکتور جدید","سفارش‌ها","وظایف","تقویم","فعالیت‌ها","تحلیل‌ها","گزارش‌ها","کاربران","نقش‌ها","تیم‌ها","گزارش ممیزی","تنظیمات","نمایه","پذیرش دعوت","بازیابی گذرواژه","وضعیت ورود","جزئیات سرنخ","جزئیات معامله","خدمات و قیمت‌گذاری","جزئیات پیش‌فاکتور","جزئیات سفارش","مرکز اعلان‌ها","تنظیمات مدیریتی","سابقه ورود داده","جستجو و فرمان‌ها"];
const sample:Record<string,string[]>={
  "MOD-03":["Ava Morgan","Noah Patel","Maya Chen","Sam Rivera","Leila Park"],
  "MOD-04":["Northstar","Atlas","Meridian","Cedar","Horizon"],
  "MOD-05":["Northstar inquiry","Atlas discovery","Meridian inquiry","Cedar referral","Horizon inquiry"],
  "MOD-06":["Northstar renewal","Atlas expansion","Meridian services","Cedar onboarding","Horizon renewal"],
  "MOD-07":["Enterprise pipeline","Partner pipeline","Regional pipeline"],
  "MOD-08":["Workspace license","Implementation service","Support service","Training session"],
  "MOD-09":["Q-1042 · Northstar","Q-1041 · Atlas","Q-1040 · Meridian"],
  "MOD-10":["ORD-2042 · Northstar","ORD-2041 · Atlas","ORD-2040 · Meridian"],
  "MOD-11":["Review proposal","Contact follow-up","Prepare meeting","Review account"],
  "MOD-12":["Account review","Discovery meeting","Proposal review"],
  "MOD-13":["Won deal value","Weighted pipeline","Win rate"],
  "MOD-14":["Avery Morgan","Sam Reed","Jordan Ellis"],
  "MOD-15":["Sales reviewer","Workspace administrator","Sales member"],
  "MOD-16":["Sales team","Customer team","Operations team"],
  "MOD-17":["Proposal updated","Contact assigned","Meeting reminder"],
  "MOD-18":["Record viewed","Role updated","Session started"],
  "MOD-19":["Workspace settings","Notification settings","Security settings"],
  "MOD-20":["Avery Morgan","Appearance","Language"],
  "MOD-21":["Contacts","Deals","Tasks"],
  "MOD-22":["Import run 1042","Import run 1041","Import run 1040"]
};
export function productPage(p:PageRecord,theme:Theme3,lang:Lang,width=1440):Scene {
  const fa=lang==="fa",c=ink[theme],mobile=width<600,side=mobile?0:width<1024?64:232;
  const name=fa?(faNames[Number(p.id.slice(-3))-1]??p.name):p.name;
  const h=width<1024?980:820,b=sceneBuilder(p.id+" / "+name+" / "+theme+" / "+lang+" / "+width,width,h);
  const {rect,text,icon}=b;
  rect("Canvas",0,0,width,h,c.bg,0,theme==="Dark"?"#20364A":"#E3E9F8");
  if(side){
    rect("Navigation",8,12,side-16,h-24,c.nav,18,undefined,c.edge,1,true);
    icon("layers",20,28,.8,c.emerald);
    if(side>100)text("CRM Project",52,25,side-65,17,c.text,700,"en");
    const nav=fa?["داشبورد","مخاطبان","شرکت‌ها","سرنخ‌ها","معاملات","وظایف","گزارش‌ها","تنظیمات"]:
      ["Dashboard","Contacts","Companies","Leads","Deals","Tasks","Reports","Settings"];
    nav.forEach((v,i)=>{
      const selected=v===name,y=85+i*42;
      if(selected)rect("Active",14,y,side-28,36,c.emerald,10,undefined,undefined,.22);
      icon(["dashboard","contacts","company","lead","deal","task","chart","settings"][i],20,y+9,.7,selected?c.emerald:c.muted);
      if(side>100)text(v,48,y+5,side-66,13,selected?c.emerald:c.text,600,lang);
    });
  }
  const x=side+16,w=width-side-32;
  rect("Header",x,12,w,54,c.surface,14,undefined,c.edge,1,true);
  icon("search",x+12,27,.7,c.muted);
  text(fa?"جستجوی سراسری":"Search everything...",x+38,23,Math.min(w-50,250),13,c.muted,500,lang);
  text(p.id+"  /  "+p.module,x,82,w,11,c.muted,500,"en");
  text(name,x,105,w,27,c.text,700,lang);
  const objective=fa?"نمای مجاز فضای کاری":p.objective;
  text(objective,x,150,w,14,c.muted,400,lang);
  const t=Number(p.template.slice(-3)),items=sample[p.module]??["Workspace record"];
  const attribute:Record<string,[string,string,string[]]>={
    "MOD-04":["Country","کشور",["Germany","Canada","Iran"]], "MOD-05":["Owner","مالک",["Sales team","Sales team","Sales team"]],
    "MOD-06":["Stage","مرحله",["Proposal","Qualified","Negotiation"]], "MOD-08":["Type","نوع",["Product","Service","Service"]],
    "MOD-09":["Status","وضعیت",["Draft","Issued","Accepted"]], "MOD-10":["Status","وضعیت",["Confirmed","Completed","Draft"]],
    "MOD-11":["Status","وضعیت",["Open","Completed","Open"]], "MOD-14":["Role","نقش",["Sales member","Sales reviewer","Administrator"]],
    "MOD-15":["Scope","محدوده",["Workspace","Team","Assigned"]], "MOD-16":["Members","اعضا",["8","5","4"]],
    "MOD-18":["Event","رویداد",["Read","Update","Session"]], "MOD-22":["Status","وضعیت",["Completed","Partial","Failed"]]
  };
  const attr=attribute[p.module]??["Status","وضعیت",["Active","Active","Active"]];
  const surface=(label:string,xx:number,yy:number,ww:number,hh:number)=>{
    rect(label,xx,yy,ww,hh,c.surface,16,c.card,c.edge,1,true);
    rect("Edge highlight",xx+18,yy+1,Math.min(90,ww-36),2,c.teal,1,undefined,undefined,.35);
  };
  if(workflow(b,p,theme,lang,x,w)){
    // Contextual compositions stay within their owning template or overlay.
  }else if(t===10||t===13){
    const ww=Math.min(w,440),xx=x+(w-ww)/2;
    surface("Access surface",xx,202,ww,360);
    icon(t===10?"contacts":"info",xx+20,224,.9,c.emerald);
    text(name,xx+20,264,ww-40,20,c.text,700,lang);
    if(t===10){
      for(let i=0;i<2;i++){
        text(fa?["ایمیل","گذرواژه"][i]:["Email","Password"][i],xx+20,310+i*78,ww-40,13,c.muted,600,lang);
        rect("Field",xx+20,336+i*78,ww-40,38,c.nav,9,undefined,c.edge);
      }
    }else text(fa?"دسترسی را بررسی کنید":"Review access or return to your workspace.",xx+20,318,ww-40,14,c.muted,400,lang);
    rect("Action",xx+20,500,ww-40,38,c.emerald,10);
    text(fa?"ادامه":"Continue",xx+28,507,ww-56,14,c.onPrimary,700,lang,"center");
  }else if(t===2||t===12){
    surface("Collection",x,194,w,Math.min(570,h-210));
    rect("Search field",x+16,210,Math.min(260,w-32),36,c.nav,9,undefined,c.edge);
    text(fa?"جستجو":"Search",x+28,215,Math.min(235,w-56),13,c.muted,400,lang);
    rect("Filter",x+16,258,104,32,c.teal,10,undefined,undefined,.2);
    text(fa?"فیلترها":"Filters",x+24,263,88,13,c.teal,600,lang);
    rect("Table header",x+12,310,w-24,34,c.nav,8);
    text(fa?"نام":"Name",x+24,315,w*.5,12,c.muted,700,lang);
    if(!mobile)text(fa?attr[1]:attr[0],x+w*.68,315,w*.28,12,c.muted,700,lang);
    items.slice(0,5).forEach((v,i)=>{
      const yy=350+i*66;
      rect("Record icon",x+24,yy+8,32,32,c.teal,10,undefined,undefined,.18);
      icon("contacts",x+31,yy+15,.7,c.teal);
      text(v,x+66,yy+11,mobile?w-90:w*.55,14,c.text,600,"en");
      if(!mobile){rect("Status chip",x+w*.68,yy+10,Math.min(94,w*.25),26,c.emerald,13,undefined,undefined,.18);
        const value=attr[2][i%attr[2].length];
        const translated:Record<string,string>={Active:"فعال",Draft:"پیش‌نویس",Issued:"صادرشده",Accepted:"پذیرفته‌شده",Confirmed:"تأییدشده",Completed:"تکمیل‌شده",Open:"باز",Partial:"ناقص",Failed:"ناموفق",Proposal:"پیشنهاد",Qualified:"واجد شرایط",Negotiation:"مذاکره"};
        text(fa?(translated[value]??value):value,x+w*.68+6,yy+13,Math.min(82,w*.23),11,c.emerald,600,lang,"center");}
      rect("Row divider",x+16,yy+58,w-32,1,c.edge);
    });
    text(fa?"صفحه ۱ از ۱":"Page 1 of 1",x+24,694,w-48,12,c.muted,500,lang);
  }else if(t===5){
    const cols=mobile?1:3,cw=(w-16*(cols-1))/cols;
    for(let i=0;i<3;i++){
      const xx=x+(i%cols)*(cw+16),yy=194+Math.floor(i/cols)*190;
      surface("Pipeline stage",xx,yy,cw,174);
      text((fa?["واجد شرایط","پیشنهاد","مذاکره"]:["Qualified","Proposal","Negotiation"])[i],xx+16,yy+12,cw-32,16,c.text,700,lang);
      rect("Deal card",xx+12,yy+54,cw-24,88,c.nav,12,undefined,c.edge);
      text((sample["MOD-06"])[i],xx+24,yy+68,cw-48,14,c.text,600,"en");
    }
  }else if(t===6){
    surface("Calendar",x,194,w,540);
    text(fa?"خرداد ۱۴۰۵":"June 2026",x+16,210,w-32,18,c.text,700,lang);
    const cols=mobile?1:7,cw=(w-32)/cols,days=fa?31:30,start=fa?6:0;
    const weekdays=fa?["شنبه","یکشنبه","دوشنبه","سه‌شنبه","چهارشنبه","پنجشنبه","جمعه"]:["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];
    if(!mobile)weekdays.forEach((v,i)=>text(v,x+16+i*cw,244,cw-4,11,c.muted,600,lang,"center"));
    const digits=(v:number)=>fa?String(v).replace(/[0-9]/g,n=>"۰۱۲۳۴۵۶۷۸۹"[Number(n)]):String(v);
    for(let i=0;i<(mobile?5:42);i++){
      const day=mobile?i+1:i-start+1,xx=x+16+(i%cols)*cw,yy=268+Math.floor(i/cols)*(mobile?84:72);
      rect("Calendar cell",xx,yy,cw-2,mobile?78:70,c.nav,5);
      if(day>0&&day<=days){
        text(digits(day),xx+6,yy+4,cw-14,11,c.muted,500,lang);
        if(day===3)text(fa?"جلسه":"Review",xx+6,yy+25,cw-14,10,c.teal,600,lang);
      }
    }
  }else if(t===9||t===1){
    const l=(en:string,ps:string)=>fa?ps:en;
    surface("Analytics context",x,194,w,88);
    text(l("Reporting period","بازه گزارش"),x+16,207,w-32,13,c.muted,600,lang);
    text(l("Jan–Jun 2026 · USD","ژانویه تا ژوئن ۲۰۲۶ · دلار"),x+16,234,w-32,15,c.text,600,lang);
    if(p.id==="PAGE-018"){
      surface("Saved reports",x,298,w,380);
      text(l("Available reports","گزارش‌های در دسترس"),x+16,310,w-32,19,c.text,700,lang);
      [l("Won value by month","ارزش فروش موفق به تفکیک ماه"),l("Weighted pipeline","ارزش وزنی خط فروش"),l("Win rate by period","نرخ موفقیت در بازه زمانی")].forEach((v,i)=>{
        const yy=360+i*92;rect("Report row",x+16,yy,w-32,76,c.nav,10,undefined,c.edge);
        icon("file",x+28,yy+22,.8,c.teal);text(v,x+60,yy+18,w-88,15,c.text,600,lang);
        text(l("Open scoped report","مشاهده گزارش مجاز"),x+60,yy+42,w-88,12,c.muted,400,lang);
      });
    }else{
      surface("Won value by team",x,298,w,400);
      text(l("Won deal value by team","ارزش فروش موفق به تفکیک تیم"),x+16,310,w-32,19,c.text,700,lang);
      text(l("Top attributed teams · USD · closure period","تیم‌های برتر · دلار · بازه بسته‌شدن"),x+16,344,w-32,13,c.muted,400,lang);
      const values=[98400,76200,54600], names=fa?["تیم آوا","تیم سم","تیم جردن"]:["A. Morgan","S. Reed","J. Ellis"];
      values.forEach((v,i)=>{
        const yy=395+i*90,barW=w-48;
        text(names[i],x+20,yy,barW*.55,14,c.text,600,lang);
        text(["$98,400","$76,200","$54,600"][i],x+20+barW*.58,yy,barW*.42,14,c.text,600,"en","right");
        rect("Zero based track",x+20,yy+30,barW,12,c.edge,6);
        rect("Won value",x+20,yy+30,barW*v/100000,12,[c.teal,c.violet,c.emerald][i],6);
      });
    }
  }else{
    const form=t===4||t===8||t===11;
    surface(form?"Form":"Record context",x,194,w,Math.min(540,h-210));
    text(name,x+20,210,w-40,19,c.text,700,lang);
    text(fa?"اطلاعات فضای کاری":"Workspace information",x+20,245,w-40,13,c.muted,400,lang);
    for(let i=0;i<Math.min(3,items.length);i++){
      const yy=294+i*110;
      text((fa?["نام","جزئیات","وضعیت"]:["Name","Details","Status"])[i],x+20,yy,w-40,13,c.muted,600,lang);
      rect("Field surface",x+20,yy+26,w-40,48,c.nav,9,undefined,c.edge);
      text(items[i],x+32,yy+37,w-64,15,c.text,500,"en");
    }
  }
  text(p.id+"  ·  "+p.template+"  ·  "+p.module,x,h-32,w,11,c.muted,500,"en");
  if(fa)for(const s of b.s.shapes)s.x=width-s.x-s.w;
  return b.s;
}
