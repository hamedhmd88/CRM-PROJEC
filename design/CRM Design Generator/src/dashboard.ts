import { Container, Frame } from "./api";
import { Context, bindPaint, icon, panel, textAt, vector } from "./design-render";
import { elevated } from "./materials";
import { solid } from "./render";
import { digits, words } from "./localization";
import { hex, Locale, Theme } from "./tokens";

const series = [
  {en:"Direct",fa:"مستقیم",role:"chartWon" as const,values:[20,24,26,30,34,40]},
  {en:"Partner",fa:"همکار",role:"chartPipeline" as const,values:[10,13,14,16,19,21]},
  {en:"Other",fa:"سایر",role:"chartOther" as const,values:[8,8,9,10,12,13]}
];
const months = {en:["Jan","Feb","Mar","Apr","May","Jun"],fa:["ژان","فور","مار","آور","مه","ژوئن"]};
function l(locale: Locale, en: string, fa: string): string { return locale === "fa" ? fa : en; }
function card(p: Container, ctx: Context, name: string, x: number,y: number,w: number,h: number,t: Theme): Frame {
  const n=panel(p,name,x,y,w,h,solid(hex(t,"surface")),18); elevated(n,t);
  ctx.pending.push(bindPaint(ctx,n,t,"surface")); return n;
}
function title(p: Container,ctx: Context,s: string,w: number,t: Theme,loc: Locale): void {
  textAt(p,ctx,s,16,14,w-32,"heading",t,loc);
}
function trend(p: Container,ctx: Context,w: number,t: Theme,loc: Locale): void {
  title(p,ctx,words(loc).trend,w,t,loc);
  textAt(p,ctx,l(loc,"USD thousands · by channel","هزار دلار · بر اساس کانال"),16,44,w-32,"caption",t,loc,"muted");
  const x=38, y=82, pw=w-60, ph=132;
  for(let i=0;i<5;i++){
    const yy=y+i*ph/4;
    panel(p,"Grid line",x,yy,pw,1,solid(hex(t,"border"),0.6),0);
    textAt(p,ctx,digits(String(40-i*10),loc),2,yy-8,30,"chart",t,loc,"muted");
  }
  for(const s of series){
    const pts=s.values.map((v,i)=>[i*pw/5,ph-v*ph/40]);
    let path="M"+pts[0][0]+" "+pts[0][1];
    for(let i=1;i<pts.length;i++){
      const a=pts[i-1],b=pts[i],mid=(a[0]+b[0])/2;
      path+=" C"+mid+" "+a[1]+" "+mid+" "+b[1]+" "+b[0]+" "+b[1];
    }
    const area=vector(p,s.en+" / area",path+" L"+pw+" "+ph+" L0 "+ph+" Z",x,y,hex(t,s.role));
    area.fills=[solid(hex(t,s.role),0.08)];
    vector(p,s.en+" / line",path,x,y,null,hex(t,s.role));
  }
  months[loc].forEach((m,i)=>textAt(p,ctx,m,x+i*(pw-32)/5,y+ph+6,32,"chart",t,loc,"muted"));
  const cell=(w-32)/3;
  series.forEach((s,i)=>{
    panel(p,s.en+" key",16+i*cell,253,9,9,solid(hex(t,s.role)),5);
    textAt(p,ctx,s[loc],30+i*cell,247,cell-16,"chart",t,loc);
  });
}
function ring(p: Container,ctx: Context,w: number,t: Theme,loc: Locale): void {
  title(p,ctx,words(loc).stages,w,t,loc);
  const values=[12,9,6,3], roles=["chartPipeline","chartWon","chartOther","chartExtra"] as const;
  const labels=[l(loc,"Qualified","واجد شرایط"),l(loc,"Proposal","پیشنهاد"),l(loc,"Negotiation","مذاکره"),l(loc,"Review","بررسی")];
  const r=48,ri=30,cx=Math.min(w/2,80),cy=102;
  let start=-Math.PI/2;
  values.forEach((v,i)=>{
    const end=start+v/30*Math.PI*2;
    const point=(rad:number,a:number)=>[r+rad*Math.cos(a),r+rad*Math.sin(a)];
    const points:number[][]=[];
    for(let j=0;j<=16;j++) points.push(point(r,start+(end-start)*j/16));
    for(let j=16;j>=0;j--) points.push(point(ri,start+(end-start)*j/16));
    const path=points.map((a,j)=>(j?"L":"M")+a[0]+" "+a[1]).join(" ")+" Z";
    vector(p,labels[i],path,cx-r,cy-r,hex(t,roles[i])); start=end;
  });
  textAt(p,ctx,digits("30",loc),cx-20,cy-10,40,"label",t,loc);
  labels.forEach((s,i)=>{
    const yy=166+i*24;
    panel(p,s+" key",16,yy+5,9,9,solid(hex(t,roles[i])),5);
    textAt(p,ctx,s,32,yy,w-80,"chart",t,loc);
    textAt(p,ctx,digits(String(values[i]),loc),w-44,yy,28,"chart",t,loc);
  });
}
export function dashboard(parent: Container,ctx: Context,t: Theme,loc: Locale,w: number): number {
  const a=words(loc), gap=16;
  textAt(parent,ctx,a.title,0,0,w,"page",t,loc);
  textAt(parent,ctx,a.subtitle,0,43,w,"body",t,loc,"muted");
  textAt(parent,ctx,a.data,0,73,w,"caption",t,loc,"muted");
  const header=w<500?140:104;
  const filter=panel(parent,"Period / scoped filter",w<500?(loc==="fa"?w-248:0):(loc==="fa"?0:w-248),w<500?96:2,248,40,
    solid(hex(t,"surface")),10);
  filter.strokes=[solid(hex(t,"border"))]; filter.strokeWeight=1;
  textAt(filter,ctx,a.period,8,10,232,"label",t,loc,"muted");
  const kpis=[
    [l(loc,"Won value","ارزش فروش موفق"),l(loc,"$327,000","۳۲۷٬۰۰۰ دلار"),"chartWon"],
    [l(loc,"Weighted pipeline","ارزش وزنی خط فروش"),l(loc,"$128,400","۱۲۸٬۴۰۰ دلار"),"chartPipeline"],
    [l(loc,"Win rate","نرخ موفقیت"),l(loc,"32.4%","۳۲٫۴٪"),"chartOther"],
    [l(loc,"Active contacts","مخاطبان فعال"),digits("1,284",loc),"chartExtra"]
  ] as const;
  const cols=w>=980?4:2, cw=(w-gap*(cols-1))/cols;
  kpis.forEach(([label,value,role],i)=>{
    const n=card(parent,ctx,label,(i%cols)*(cw+gap),header+Math.floor(i/cols)*118,cw,102,t);
    if(cw<200) {
      panel(n,"Color accent",12,8,24,3,solid(hex(t,role)),2);
      textAt(n,ctx,label,12,16,cw-24,"label",t,loc,"muted");
      textAt(n,ctx,value,12,52,cw-24,"heading",t,loc);
    } else {
      panel(n,"Color accent",16,16,4,24,solid(hex(t,role)),2);
      textAt(n,ctx,label,28,12,cw-40,"label",t,loc,"muted");
      textAt(n,ctx,value,16,48,cw-32,"metric",t,loc);
    }
  });
  let y=header+Math.ceil(4/cols)*118+4;
  const split=w>=950, left=split?Math.floor((w-gap)*0.63):w, right=split?w-gap-left:w;
  const chart=card(parent,ctx,a.trend,0,y,left,280,t); trend(chart,ctx,left,t,loc);
  const donut=card(parent,ctx,a.stages,split?left+gap:0,split?y:y+296,right,270,t); ring(donut,ctx,right,t,loc);
  y+=split?296:582;
  const narrow=w<500;
  const bar=card(parent,ctx,a.pipeline,0,y,w,narrow?252:182,t);
  title(bar,ctx,a.pipeline,w,t,loc);
  const stages=[["Qualified","واجد شرایط",12],["Proposal","پیشنهاد",9],["Negotiation","مذاکره",6],["Review","بررسی",3]] as const;
  stages.forEach(([en,fa,v],i)=>{
    const bw=(w-48)/(narrow?2:4), xx=16+(narrow?i%2:i)*(bw+5), yy=narrow?52+Math.floor(i/2)*94:52;
    textAt(bar,ctx,l(loc,en,fa),xx,yy,bw,"chart",t,loc);
    panel(bar,"Track",xx,yy+22,bw-8,9,solid(hex(t,"border")),5);
    panel(bar,"Progress",xx,yy+22,(bw-8)*v/12,9,solid(hex(t,series[i%3].role)),5);
    textAt(bar,ctx,digits(String(v),loc),xx,yy+34,bw,narrow?"heading":"metric",t,loc);
  });
  y+=narrow?268:198;
  const lowerSplit=w>=950, half=lowerSplit?Math.floor((w-gap)/2):w;
  const activity=card(parent,ctx,a.activity,0,y,half,180,t); title(activity,ctx,a.activity,half,t,loc);
  const events=[l(loc,"Contact created · Avery Morgan","مخاطب جدید · اوری مورگان"),
    l(loc,"Proposal sent · Northstar","ارسال پیشنهاد · نورث‌استار"),l(loc,"Task completed · Follow-up","تکمیل وظیفه · پیگیری")];
  events.forEach((s,i)=>{
    icon(activity,["contacts","deal","task"][i],16,52+i*36,hex(t,"primary"));
    textAt(activity,ctx,s,48,50+i*36,half-64,"table",t,loc);
  });
  const geo=card(parent,ctx,a.geo,lowerSplit?half+gap:0,lowerSplit?y:y+196,half,180,t);
  title(geo,ctx,a.geo,half,t,loc);
  textAt(geo,ctx,l(loc,"Representative sample · 30 orders","نمونه نمایشی · ۳۰ سفارش"),16,48,half-32,"caption",t,loc,"muted");
  [["Germany","آلمان",14],["Canada","کانادا",10],["Other","سایر",6]].forEach(([en,fa,v],i)=>{
    textAt(geo,ctx,l(loc,String(en),String(fa)),16,76+i*28,90,"chart",t,loc);
    panel(geo,"Country share",110,82+i*28,(half-160)*Number(v)/14,6,solid(hex(t,["chartPipeline","chartWon","chartOther"][i] as "chartPipeline"|"chartWon"|"chartOther")),3);
    textAt(geo,ctx,digits(String(v),loc),half-42,76+i*28,28,"chart",t,loc);
  });
  return y+(lowerSplit?180:376);
}
