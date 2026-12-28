import { Container } from "./api";
import { Context, panel, textAt } from "./design-render";
import { shell } from "./shell";
import { solid } from "./render";
import { hex, Locale, Theme } from "./tokens";

export function responsive(section: Container,ctx: Context): void {
  const cases: [number,Locale,Theme][]=[
    [834,"en","Light"],[834,"fa","Dark"],[390,"en","Dark"],[390,"fa","Light"],[320,"fa","Dark"]
  ];
  let x=24, maxH=0;
  cases.forEach(([width,loc,theme],i)=>{
    const holder=panel(section,width+" / "+loc+" / "+theme,x,80,width,100,solid(hex(theme,"background")),12);
    const h=shell(holder,ctx,theme,loc,width); holder.resize(width,h);
    textAt(section,ctx,width+" px / "+loc+" / "+theme,x,32,width,"label","Light","en");
    x+=width+24; maxH=Math.max(maxH,h);
  });
  ctx.refs.responsiveHeight=String(maxH);
  const handoff=panel(section,"Developer Handoff",24,maxH+120,1520,260,solid("#19232D"),20);
  textAt(handoff,ctx,"Developer handoff / review checklist",20,12,900,"heading","Dark","en");
  const lines=[
    "Inspect native text, vectors, components, instances and semantic variable bindings.",
    "Review approved references, hierarchy, color contrast, glass legibility and focus states.",
    "Check Persian shaping, logical navigation edges, mixed numbers and 320 px reflow.",
    "Motion boards specify timing and reduced motion. Prototypes and CSS effects require later implementation.",
    "Separate Light and Dark collections support one mode each. Migrate aliases to modes only with plan support.",
    "Record screenshots and issues before approving the visual gate. Full catalog and dashboard remain open."
  ];
  lines.forEach((s,i)=>textAt(handoff,ctx,s,20,48+i*32,1460,"body","Dark","en","muted"));
}
