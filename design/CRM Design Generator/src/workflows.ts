import { ink, Lang, sceneBuilder, Theme3 } from "./master-scene";
import { PageRecord } from "./product-scenes";
type Builder=ReturnType<typeof sceneBuilder>;
const fields:Record<string,[string,string,string,string][]> = {
 "MOD-03":[["Name","نام","Ava Morgan","آوا مورگان"],["Company","شرکت","Northstar","نورث‌استار"],["Owner","مالک","Sales team","تیم فروش"],["Status","وضعیت","Active","فعال"]],
 "MOD-04":[["Company","شرکت","Northstar","نورث‌استار"],["Owner","مالک","Sales team","تیم فروش"],["Country","کشور","Germany","آلمان"]],
 "MOD-05":[["Lead","سرنخ","Northstar inquiry","درخواست نورث‌استار"],["Owner","مالک","Sales team","تیم فروش"],["Status","وضعیت","Qualified","واجد شرایط"]],
 "MOD-06":[["Deal","معامله","Northstar renewal","تمدید نورث‌استار"],["Pipeline","خط فروش","Enterprise","سازمانی"],["Stage","مرحله","Proposal","پیشنهاد"],["Owner","مالک","Sales team","تیم فروش"]],
 "MOD-09":[["Quote","پیش‌فاکتور","Q-1042","Q-1042"],["Company","شرکت","Northstar","نورث‌استار"],["Status","وضعیت","Draft","پیش‌نویس"]],
 "MOD-10":[["Order","سفارش","ORD-2042","ORD-2042"],["Company","شرکت","Northstar","نورث‌استار"],["Status","وضعیت","Confirmed","تأییدشده"]],
 "MOD-19":[["Workspace settings","تنظیمات فضای کاری","Workspace name","نام فضای کاری"],["Notifications","اعلان‌ها","Preferences","ترجیحات"],["Security","امنیت","Restricted settings","تنظیمات محدود"]],
 "MOD-20":[["Profile","نمایه","Avery Morgan","اوری مورگان"],["Language","زبان","English","فارسی"],["Theme","ظاهر","System","سیستم"]]
};
export function workflow(b:Builder,p:PageRecord,theme:Theme3,lang:Lang,x:number,w:number):boolean {
  const fa=lang==="fa",c=ink[theme],{rect,text,icon}=b,t=Number(p.template.slice(-3));
  const l=(en:string,faText:string)=>fa?faText:en;
  const surface=(name:string,xx:number,yy:number,ww:number,hh:number)=>{
    rect(name,xx,yy,ww,hh,c.surface,16,c.card,c.edge,1,true);
    rect("Reflected edge",xx+18,yy+1,Math.min(96,ww-36),2,c.teal,1,undefined,undefined,.4);
  };
  const template:string=p.template, pageId:string=p.id;
  if(pageId==="PAGE-033"){
    surface("Notification center / panel",x,194,w,380);
    text(l("Notifications","اعلان‌ها"),x+18,208,w-36,20,c.text,700,lang);
    [l("Proposal updated","پیشنهاد به‌روز شد"),l("Contact assigned","مخاطب تخصیص یافت"),l("Meeting reminder","یادآوری جلسه")].forEach((v,i)=>{
      const y=254+i*94;rect("Notification",x+16,y,w-32,82,c.nav,12,undefined,c.edge);
      icon("bell",x+28,y+20,.8,c.teal);
      text(v,x+60,y+12,w-84,15,c.text,600,lang);
      text(l("Authorized workspace activity","فعالیت مجاز فضای کاری"),x+60,y+40,w-84,12,c.muted,400,lang);
    });
    return true;
  }
  if(["PAGE-001","PAGE-025","PAGE-026","PAGE-027"].includes(pageId)){
    const ww=Math.min(w,460),xx=x+(w-ww)/2;
    surface("Authentication",xx,200,ww,420);
    const title=pageId==="PAGE-025"?l("Accept invitation","پذیرش دعوت"):pageId==="PAGE-026"?l("Recover password","بازیابی گذرواژه"):pageId==="PAGE-027"?l("Session expired","نشست پایان یافت"):l("Sign in","ورود");
    icon("contacts",xx+20,220,.9,c.teal);
    text(title,xx+20,256,ww-40,22,c.text,700,lang);
    if(pageId==="PAGE-027")text(l("Sign in again to continue securely.","برای ادامه امن دوباره وارد شوید."),xx+20,304,ww-40,14,c.muted,400,lang);
    else{
      const labels=pageId==="PAGE-026"?[l("Email","ایمیل")]:[l("Email","ایمیل"),l("Password","گذرواژه")];
      labels.forEach((v,i)=>{const y=310+i*68;text(v,xx+20,y,ww-40,13,c.muted,600,lang);
        rect("Credential field",xx+20,y+23,ww-40,34,c.nav,8,undefined,c.edge);});
    }
    rect("Primary action",xx+20,546,ww-40,40,c.emerald,10);
    text(pageId==="PAGE-026"?l("Send recovery link","ارسال پیوند بازیابی"):l("Continue","ادامه"),xx+28,554,ww-56,14,c.onPrimary,700,lang,"center");
    return true;
  }
  if(!template){
    const search=pageId==="PAGE-036",notice=pageId==="PAGE-033";
    const ww=Math.min(w,620),xx=x+(w-ww)/2;
    surface("Contextual overlay",xx,194,ww,430);
    icon(search?"search":notice?"bell":"layers",xx+18,214,.9,c.teal);
    text(search?l("Search permitted records","جستجوی رکوردهای مجاز"):notice?l("Notification center","مرکز اعلان‌ها"):p.name,xx+52,209,ww-76,18,c.text,700,lang);
    const rows=search?[l("Contacts · Northstar","مخاطبان · نورث‌استار"),l("Deals · Renewal","معاملات · تمدید"),l("Tasks · Follow-up","وظایف · پیگیری")]:
      notice?[l("Proposal updated","پیشنهاد به‌روز شد"),l("Contact assigned","مخاطب تخصیص یافت"),l("Meeting reminder","یادآوری جلسه")]:
      [l("Review details","بررسی جزئیات"),l("Current workspace","فضای کاری فعلی"),l("Return to workspace","بازگشت به فضای کاری")];
    rows.forEach((v,i)=>{
      const y=270+i*84;rect("Result row",xx+16,y,ww-32,72,c.nav,10,undefined,c.edge);
      icon(search?["contacts","deal","task"][i]:"info",xx+28,y+20,.8,c.teal);
      text(v,xx+60,y+16,ww-84,15,c.text,600,lang);
      text(l("Current scope","محدوده فعلی"),xx+60,y+40,ww-84,11,c.muted,400,lang);
    });
    return true;
  }
  if(t===3||t===7||pageId==="PAGE-031"||pageId==="PAGE-032"){
    const data=fields[p.module]??[["Record","رکورد",p.name,p.name],["Scope","محدوده","Workspace","فضای کاری",""]];
    const first=data[0],value=fa?first[3]:first[2];
    surface("Record overview",x,194,w,142);
    rect("Record identity",x+18,216,54,54,c.teal,16,undefined,undefined,.2);
    icon(p.module==="MOD-03"?"contacts":"company",x+30,228,1,c.teal);
    text(value,x+88,209,w-110,23,c.text,700,lang);
    text(l("Authorized record · Workspace","رکورد مجاز · فضای کاری"),x+88,247,w-110,13,c.muted,400,lang);
    text(l("Overview     /     Activity","نمای کلی     /     فعالیت‌ها"),x+18,296,w-36,14,c.teal,600,lang);
    const split=w>800, left=split?(w-16)*.62:w;
    surface("Record details",x,352,left,340);
    text(l("Details","جزئیات"),x+18,366,left-36,18,c.text,700,lang);
    data.slice(1).forEach((a,i)=>{
      const y=408+i*66; text(fa?a[1]:a[0],x+18,y,left-36,12,c.muted,500,lang);
      text(fa?a[3]:a[2],x+18,y+20,left-36,15,c.text,600,lang);
    });
    const xx=split?x+left+16:x,yy=split?352:708,ww=split?w-left-16:w;
    surface("Recent activity",xx,yy,ww,190);
    text(l("Recent activity","فعالیت‌های اخیر"),xx+16,yy+12,ww-32,17,c.text,700,lang);
    [l("Record updated","رکورد به‌روز شد"),l("Record created","رکورد ایجاد شد")].forEach((v,i)=>{
      icon(i?"plus":"task",xx+18,yy+56+i*56,.75,c.teal);
      text(v,xx+46,yy+52+i*56,ww-62,14,c.muted,500,lang);
    });
    return true;
  }
  if(t===4||t===8||t===11){
    const data=fields[p.module]??[["Name","نام","Workspace","فضای کاری"]];
    const ww=Math.min(w,900),xx=x+(w-ww)/2;
    surface(t===8?"Commercial document":"Form",xx,194,ww,Math.min(570,150+data.length*78+(t===8?90:0)));
    text(t===8?l("Quote details","جزئیات پیش‌فاکتور"):l("Details","جزئیات"),xx+20,210,ww-40,19,c.text,700,lang);
    data.forEach((a,i)=>{
      const yy=252+i*74;
      text(fa?a[1]:a[0],xx+20,yy,ww-40,13,c.muted,600,lang);
      rect("Field",xx+20,yy+22,ww-40,36,c.nav,9,undefined,c.edge);
      text(fa?a[3]:a[2],xx+30,yy+28,ww-60,14,c.text,500,lang);
    });
    if(t===8){
      const yy=252+data.length*74;
      text(l("Line items","اقلام"),xx+20,yy,ww-40,15,c.text,700,lang);
      text(l("Workspace license · 2 × $120 = $240","مجوز فضای کاری · ۲ × ۱۲۰ = ۲۴۰ دلار"),xx+20,yy+26,ww-40,13,c.muted,500,lang);
    }
    const yy=252+data.length*74+(t===8?60:0);
    rect("Save action",xx+20,yy,110,34,c.emerald,9);
    text(l("Save","ذخیره"),xx+26,yy+5,98,14,c.onPrimary,700,lang,"center");
    return true;
  }
  return false;
}
