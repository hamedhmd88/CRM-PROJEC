import { native } from "./runtime";
import { api, Container, Frame, Paint, Component, Variable } from "./api";
import { Fonts } from "./design-render";
import { color, solid } from "./render";
import { Scene, Shape } from "./master-scene";

function paint(s:Shape):Paint[] {
  if(!s.fill)return [];
  if(!s.end)return [solid(s.fill,s.opacity??1)];
  const a=s.opacity??1;
  return [{type:s.radial?"GRADIENT_RADIAL":"GRADIENT_LINEAR",
    gradientTransform:s.radial?[[.5,0,.5],[0,.5,.5]]:[[1,0,0],[0,1,0]],
    gradientStops:[{position:0,color:{...color(s.fill),a}},{position:1,color:{...color(s.end),a:s.radial?0:a}}]}];
}
// Normalize absolute M/L/C/Z paths to their true bounds for editable Figma vectors.
function normalize(d:string):{d:string;x:number;y:number} {
  const tokens=d.match(/[MLCZ]|-?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?/gi)??[];
  let i=0,x=0,y=0,sx=0,sy=0,minX=Infinity,minY=Infinity;
  const point=(a:number,b:number)=>{minX=Math.min(minX,a);minY=Math.min(minY,b);};
  const curve=(a:number,b:number,c:number,e:number,t:number)=>Math.pow(1-t,3)*a+3*(1-t)*(1-t)*t*b+3*(1-t)*t*t*c+t*t*t*e;
  const roots=(a:number,b:number,c:number,e:number)=>{
    const A=-a+3*b-3*c+e,B=2*(a-2*b+c),C=b-a;
    if(Math.abs(A)<1e-9)return Math.abs(B)<1e-9?[]:[-C/B];
    const q=B*B-4*A*C;return q<0?[]:[(-B+Math.sqrt(q))/(2*A),(-B-Math.sqrt(q))/(2*A)];
  };
  while(i<tokens.length){const cmd=tokens[i++].toUpperCase();
    if(cmd==="M"||cmd==="L"){x=Number(tokens[i++]);y=Number(tokens[i++]);point(x,y);if(cmd==="M"){sx=x;sy=y;}}
    else if(cmd==="C"){const a=Number(tokens[i++]),b=Number(tokens[i++]),c=Number(tokens[i++]),e=Number(tokens[i++]),z=Number(tokens[i++]),v=Number(tokens[i++]);
      point(x,y);point(z,v);
      for(const t of [...roots(x,a,c,z),...roots(y,b,e,v)])if(t>0&&t<1)point(curve(x,a,c,z,t),curve(y,b,e,v,t));
      x=z;y=v;
    }else if(cmd==="Z"){x=sx;y=sy;}else throw Error("Unsupported vector path command "+cmd);
  }
  if(!Number.isFinite(minX))return {d,x:0,y:0};
  let coordinate=0;
  const normalized=d.replace(/-?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?/gi,n=>String(Math.round((Number(n)-(coordinate++%2===0?minX:minY))*1000)/1000));
  return {d:normalized,x:minX,y:minY};
}
export function renderScene(parent:Container,scene:Scene,fonts:Fonts,x:number,y:number,component=false,bindings:Record<string,Variable>={},registry?:Record<string,Component>):Frame|Component {
  const root=component?native("figma.createComponent",()=>api.createComponent()):native("figma.createFrame",()=>api.createFrame());
  parent.appendChild(root);root.name=scene.name;root.resize(scene.width,scene.height);
  root.x=x;root.y=y;root.fills=[];root.clipsContent=true;
  let property="";
  const fills=(s:Shape):Paint[]=>{
    const p=paint(s),variable=s.fill?bindings[s.fill]:undefined;
    const first=p[0];
    if(variable&&!s.end&&first?.type==="SOLID"&&(s.opacity??1)===1)
      return [native("figma.variables.setBoundVariableForPaint",()=>api.variables.setBoundVariableForPaint(first,"color",variable))];
    return p;
  };
  for(let index=0;index<scene.shapes.length;index++){
    const s=scene.shapes[index];
    const box=s.group&&scene.groups?.[s.group];
    if(s.group&&box&&s.group.startsWith("Responsive/")){
      const key=s.group,parts:Shape[]=[];
      while(index<scene.shapes.length&&scene.shapes[index].group===key)parts.push(scene.shapes[index++]);
      index--;
      const surface=parts[0],row=native("figma.createFrame",()=>api.createFrame());root.appendChild(row);
      row.name=key;row.resize(box.w,box.h);row.x=box.x;row.y=box.y;
      row.cornerRadius=surface.radius??0;row.fills=fills(surface);
      if(surface.stroke){row.strokes=[solid(surface.stroke)];row.strokeWeight=1;}
      row.layoutMode="VERTICAL";row.primaryAxisSizingMode="FIXED";row.itemSpacing=4;
      row.paddingLeft=14;row.paddingRight=14;row.paddingTop=12;row.paddingBottom=12;
      for(const part of parts.slice(1)){
       const t=native("figma.createText",()=>api.createText());row.appendChild(t);
       const lang=part.lang??"en",weight=part.weight??400;
       t.name=part.name;t.fontName=fonts[lang][weight>=700?700:weight>=600?600:weight>=500?500:400];
       t.fontSize=part.size??14;t.characters=part.value??"";t.fills=fills(part);
       t.textAlignHorizontal=part.align==="right"?"RIGHT":"LEFT";
       t.resize(Math.max(1,box.w-28),part.h);t.textAutoResize="HEIGHT";
      }
      continue;
    }
    if(s.group&&box&&s.group.startsWith("AutoLayout/")){
      const key=s.group,parts:Shape[]=[];
      while(index<scene.shapes.length&&scene.shapes[index].group===key)parts.push(scene.shapes[index++]);
      index--;
      const row=native("figma.createFrame",()=>api.createFrame());root.appendChild(row);row.name="Auto Layout / controls";
      row.resize(456,52);row.x=box.x;row.y=box.y;row.fills=[];
      for(let j=0;j<parts.length;j+=2){
        const cell=parts[j],label=parts[j+1];
        renderScene(row,{name:label.value??"Control",width:144,height:52,shapes:[
          {...cell,x:0,y:0,group:undefined},{...label,x:12,y:14,group:undefined}
        ]},fonts,(j/2)*156,0,false,bindings);
      }
      row.layoutMode="HORIZONTAL";row.primaryAxisSizingMode="FIXED";row.itemSpacing=12;
      continue;
    }
    if(s.group&&box&&registry){
      const key=s.group,parts:Shape[]=[];
      while(index<scene.shapes.length&&scene.shapes[index].group===key){
        const p=scene.shapes[index++];parts.push({...p,x:p.x-box.x,y:p.y-box.y,group:undefined});
      }index--;
      if(registry[key]){const n=registry[key].createInstance();root.appendChild(n);n.x=box.x;n.y=box.y;}
      else{
        const n=renderScene(root,{name:"CRM R3 / "+key,width:box.w,height:box.h,shapes:parts},fonts,box.x,box.y,true,bindings) as Component;
        n.clipsContent=false;registry[key]=n;
      }
      continue;
    }
    if(s.kind==="rect"){
      const n=native("figma.createFrame",()=>api.createFrame());root.appendChild(n);n.name=s.name;n.resize(Math.max(1,s.w),Math.max(1,s.h));
      n.x=s.x;n.y=s.y;n.cornerRadius=s.radius??0;n.fills=fills(s);
      if(s.stroke){n.strokes=[solid(s.stroke)];n.strokeWeight=s.sw??1;}
      if(s.shadow||s.blur)n.effects=[...(s.shadow?[{type:"DROP_SHADOW" as const,color:{...color("#07111F"),a:.20},offset:{x:0,y:6},radius:12,visible:true,blendMode:"NORMAL" as const}]:[]),...(s.blur?[{type:"BACKGROUND_BLUR" as const,blurType:"NORMAL" as const,radius:s.blur,visible:true}]:[])];
    }else if(s.kind==="path"&&s.d){
      const n=native("figma.createVector",()=>api.createVector());root.appendChild(n);n.name=s.name;
      const p=normalize(s.d);n.vectorPaths=[{windingRule:"NONZERO",data:p.d}];
      n.x=s.x+p.x;n.y=s.y+p.y;n.fills=fills(s);
      if(s.stroke){n.strokes=[solid(s.stroke,s.opacity??1)];n.strokeWeight=s.sw??1;}
    }else if(s.kind==="text"){
      const n=native("figma.createText",()=>api.createText());root.appendChild(n);n.name=s.name;
      const lang=s.lang??"en",w=s.weight??400;
      const weight=w>=700?700:w>=600?600:w>=500?500:400;
      n.fontName=fonts[lang][weight];n.fontSize=s.size??14;
      n.lineHeight={unit:"PIXELS",value:s.lineHeight??Math.ceil((s.size??14)*1.3)};
      n.letterSpacing={unit:"PIXELS",value:s.letterSpacing??0};n.characters=s.value??"";
      n.fills=fills({...s,fill:s.fill??"#17243C"});n.textAlignHorizontal=s.align==="right"?"RIGHT":s.align==="center"?"CENTER":"LEFT";
      n.resize(Math.max(1,s.w),s.h);n.textAutoResize="HEIGHT";n.x=s.x;n.y=s.y;
      if(component&&!property&&(!scene.name.startsWith("CMP-")||s.y>=50)){
        property=(root as Component).addComponentProperty("Label","TEXT",s.value??"");
        n.componentPropertyReferences={characters:property};
      }
    }
  }
  return root;
}
