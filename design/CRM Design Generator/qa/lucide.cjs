// Converts pinned Lucide SVG primitives into editable absolute M/L/C/Z paths.
const fs=require("node:fs"),path=require("node:path");
const dir=path.join(__dirname,"../assets/lucide-0.468.0");
function convert(d){
 const t=d.match(/[a-zA-Z]|[-+]?(?:\d*\.\d+|\d+\.?\d*)(?:e[-+]?\d+)?/g)||[];
 let i=0,cmd="",x=0,y=0,sx=0,sy=0,px=0,py=0,last="",out="";
 const emit=(c,...v)=>{out+=c+v.map(n=>Math.round(n*1000)/1000).join(" ")+" ";};
 const line=(a,b)=>{x=a;y=b;emit("L",x,y);};
 const cubic=(a,b,c,e,f,g)=>{emit("C",a,b,c,e,f,g);px=c;py=e;x=f;y=g;};
 const arc=(rx,ry,angle,large,sweep,ex,ey)=>{
  rx=Math.abs(rx);ry=Math.abs(ry);if(!rx||!ry||x===ex&&y===ey){line(ex,ey);return;}
  const phi=angle*Math.PI/180,co=Math.cos(phi),si=Math.sin(phi),dx=(x-ex)/2,dy=(y-ey)/2;
  const xx=co*dx+si*dy,yy=-si*dx+co*dy,k=xx*xx/(rx*rx)+yy*yy/(ry*ry);
  if(k>1){rx*=Math.sqrt(k);ry*=Math.sqrt(k);}
  const q=(large===sweep?-1:1)*Math.sqrt(Math.max(0,(rx*rx*ry*ry-rx*rx*yy*yy-ry*ry*xx*xx)/(rx*rx*yy*yy+ry*ry*xx*xx)));
  const cxp=q*rx*yy/ry,cyp=-q*ry*xx/rx,cx=co*cxp-si*cyp+(x+ex)/2,cy=si*cxp+co*cyp+(y+ey)/2;
  let a=Math.atan2((yy-cyp)/ry,(xx-cxp)/rx),b=Math.atan2((-yy-cyp)/ry,(-xx-cxp)/rx),delta=b-a;
  if(!sweep&&delta>0)delta-=2*Math.PI;if(sweep&&delta<0)delta+=2*Math.PI;
  const count=Math.ceil(Math.abs(delta)/(Math.PI/2)),step=delta/count;
  const point=v=>[cx+co*rx*Math.cos(v)-si*ry*Math.sin(v),cy+si*rx*Math.cos(v)+co*ry*Math.sin(v)];
  const deriv=v=>[-co*rx*Math.sin(v)-si*ry*Math.cos(v),-si*rx*Math.sin(v)+co*ry*Math.cos(v)];
  for(let j=0;j<count;j++){const z=a+step,h=4/3*Math.tan(step/4),p=point(a),r=point(z),u=deriv(a),v=deriv(z);
   cubic(p[0]+h*u[0],p[1]+h*u[1],r[0]-h*v[0],r[1]-h*v[1],r[0],r[1]);a=z;}
 };
 while(i<t.length){
  if(/^[a-z]$/i.test(t[i]))cmd=t[i++];
  const c=cmd.toUpperCase(),rel=cmd!==c,ox=x,oy=y;
  const n=()=>{if(i>=t.length||/^[a-z]$/i.test(t[i]))throw Error("Invalid SVG path "+d);return Number(t[i++]);};
  const X=v=>v+(rel?ox:0),Y=v=>v+(rel?oy:0);
  if(c==="Z"){emit("Z");x=sx;y=sy;cmd="";last="Z";continue;}
  if(c==="M"){x=X(n());y=Y(n());emit("M",x,y);sx=x;sy=y;cmd=rel?"l":"L";}
  else if(c==="L")line(X(n()),Y(n()));
  else if(c==="H")line(X(n()),y);
  else if(c==="V")line(x,Y(n()));
  else if(c==="C"){const a=X(n()),b=Y(n()),e=X(n()),f=Y(n()),g=X(n()),h=Y(n());cubic(a,b,e,f,g,h);}
  else if(c==="S"){const a=last==="C"||last==="S"?2*x-px:x,b=last==="C"||last==="S"?2*y-py:y;
   const e=X(n()),f=Y(n()),g=X(n()),h=Y(n());cubic(a,b,e,f,g,h);}
  else if(c==="Q"||c==="T"){const a=c==="Q"?X(n()):last==="Q"||last==="T"?2*x-px:x,b=c==="Q"?Y(n()):last==="Q"||last==="T"?2*y-py:y;
   const e=X(n()),f=Y(n());cubic(x+2*(a-x)/3,y+2*(b-y)/3,e+2*(a-e)/3,f+2*(b-f)/3,e,f);px=a;py=b;}
  else if(c==="A"){const rx=n(),ry=n(),a=n(),l=n(),s=n(),ex=X(n()),ey=Y(n());arc(rx,ry,a,l,s,ex,ey);}
  else throw Error("Unsupported SVG command "+c);
  last=c;
 }
 return out.trim();
}
function svgPath(svg){
 let all="";
 const attr=(s,k,f=0)=>{const m=s.match(new RegExp('\\b'+k+'="([^"]+)"'));return m?Number(m[1]):f;};
 for(const m of svg.matchAll(/<(path|circle|ellipse|line|rect|polyline|polygon)\b([^>]*?)\/?>/g)){
  const [_,tag,a]=m;let d="";
  if(tag==="path")d=(a.match(/\bd="([^"]+)"/)||[])[1]||"";
  if(tag==="circle"||tag==="ellipse"){const x=attr(a,"cx"),y=attr(a,"cy"),rx=attr(a,"r",attr(a,"rx")),ry=attr(a,"r",attr(a,"ry"));
   d="M"+(x+rx)+" "+y+" A"+rx+" "+ry+" 0 1 0 "+(x-rx)+" "+y+" A"+rx+" "+ry+" 0 1 0 "+(x+rx)+" "+y+" Z";}
  if(tag==="line")d="M"+attr(a,"x1")+" "+attr(a,"y1")+" L"+attr(a,"x2")+" "+attr(a,"y2");
  if(tag==="rect"){const x=attr(a,"x"),y=attr(a,"y"),w=attr(a,"width"),h=attr(a,"height"),r=Math.min(attr(a,"rx"),w/2,h/2);
   d=r?"M"+(x+r)+" "+y+" H"+(x+w-r)+" A"+r+" "+r+" 0 0 1 "+(x+w)+" "+(y+r)+" V"+(y+h-r)+" A"+r+" "+r+" 0 0 1 "+(x+w-r)+" "+(y+h)+" H"+(x+r)+" A"+r+" "+r+" 0 0 1 "+x+" "+(y+h-r)+" V"+(y+r)+" A"+r+" "+r+" 0 0 1 "+(x+r)+" "+y+" Z":
    "M"+x+" "+y+" H"+(x+w)+" V"+(y+h)+" H"+x+" Z";}
  if(tag==="polyline"||tag==="polygon"){const p=(a.match(/\bpoints="([^"]+)"/)||[])[1]||"";const v=p.trim().split(/[\s,]+/);d="M"+v.slice(0,2).join(" ")+" ";for(let j=2;j<v.length;j+=2)d+="L"+v.slice(j,j+2).join(" ")+" ";if(tag==="polygon")d+="Z";}
  if(d)all+=convert(d)+" ";
 }
 if(!all.trim())throw Error("Empty SVG");return all.trim();
}
const icons={};
for(const file of fs.readdirSync(dir).filter(f=>f.endsWith(".svg")))icons[file.slice(0,-4)]=svgPath(fs.readFileSync(path.join(dir,file),"utf8"));
fs.writeFileSync(path.join(__dirname,"../src/lucide.generated.ts"),"// Generated from pinned Lucide 0.468.0 SVGs. See assets/lucide-0.468.0/LICENSE.txt.\nexport const lucide = "+JSON.stringify(icons,null,2)+" as Record<string,string>;\n");
console.log("Prepared "+Object.keys(icons).length+" licensed Lucide paths.");
