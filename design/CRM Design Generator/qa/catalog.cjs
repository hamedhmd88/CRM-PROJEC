// Derive traceability from the authoritative Markdown inventories.
const fs=require("node:fs"),path=require("node:path");
const root=path.resolve(__dirname,"../../.."), read=p=>fs.readFileSync(path.join(root,p),"utf8");
const rows=s=>s.split(/\r?\n/).filter(l=>l.startsWith("| ")).map(l=>l.slice(1,-1).split("|").map(v=>v.trim().replaceAll("§","")));
const pages=rows(read("docs/product/page-inventory.md")).filter(r=>/^PAGE-\d{3}$/.test(r[0]));
const pageMap=Object.fromEntries(pages.filter(r=>r.length===10).map(r=>[r[0],{id:r[0],name:r[1],module:r[2],route:r[3],family:r[4],objective:r[5],features:r[6],access:r[7]}]));
for(const r of pages)if(r.length>10&&pageMap[r[0]]){
  Object.assign(pageMap[r[0]],{template:(r[1].match(/TPL-\d{3}/)||[])[0]||"",presentation:r[2],action:r[3],
    components:r[8],patterns:r[9],visuals:r[10],permissions:r[12]});
}
const components=rows(read("docs/component-architecture/inventory.md")).filter(r=>/^CMP-\d{3}$/.test(r[0]))
  .map(r=>({id:r[0],name:r[1],source:r[3],status:r[6]}));
const headings=(file,prefix)=>[...read(file).matchAll(new RegExp("^### ("+prefix+"-\\d{3}) [·—] (.+)$","gm"))].map(m=>({id:m[1],name:m[2].trim()}));
const patternText=fs.readdirSync(path.join(root,"docs/ui-patterns")).filter(f=>f.endsWith(".md")).map(f=>headings("docs/ui-patterns/"+f,"PAT")).flat();
const patterns=[...new Map(patternText.map(p=>[p.id,p])).values()].sort((a,b)=>a.id.localeCompare(b.id));
const templates=headings("docs/page-architecture/template-system.md","TPL");
const contracts=(files,prefix,entries)=>{
  for(const entry of entries){
    for(const file of files){
      const source=read(file),start=source.indexOf("### "+entry.id+" ");
      if(start<0)continue;
      const end=source.indexOf("\n### ",start+4),part=source.slice(start,end<0?undefined:end);
      for(const field of (prefix==="PAT"?["Trigger","Interaction","Verification"]:["Regions","Data and access","Actions","Responsive behavior"])){
        const m=part.match(new RegExp("\\*\\*"+field+"\\*\\*\\s*([^\\n]+)"));
        if(m)entry[field.replaceAll(" ","_")]=m[1].trim();
      }
    }
  }
};
contracts(fs.readdirSync(path.join(root,"docs/ui-patterns")).filter(f=>f.endsWith(".md")).map(f=>"docs/ui-patterns/"+f),"PAT",patterns);
contracts(["docs/page-architecture/template-system.md"],"TPL",templates);
if(Object.keys(pageMap).length!==36||components.length!==99||patterns.length!==30||templates.length!==13)
  throw Error("Inventory changed. Review catalog parsing: "+[Object.keys(pageMap).length,components.length,patterns.length,templates.length]);
const data={pages:Object.values(pageMap),components,patterns,templates};
const target=path.resolve(__dirname,"../src/catalog.generated.ts");
const content="// Generated from approved project inventories by qa/catalog.cjs.\nexport const catalog = "+JSON.stringify(data,null,2)+" as const;\n";
if(!fs.existsSync(target)||fs.readFileSync(target,"utf8")!==content)fs.writeFileSync(target,content);

// Prepared coverage only. No Figma materialization is implied.
const csv=rows=>rows.map(r=>r.map(v=>'"'+String(v??"").replaceAll('"','""')+'"').join(",")).join("\n")+"\n";
const matrix=[["page","name","module","template","presentation","features","width","theme","locale","batch","status"]];
for(const [i,p] of data.pages.entries())for(const w of [1440,834,390])for(const theme of ["Light","Dark"])for(const locale of ["en","fa"]){
  const base=w===1440&&theme==="Dark"&&locale==="en";
  matrix.push([p.id,p.name,p.module,p.template,p.presentation,p.features,w,theme,locale,base?"pages-"+(Math.floor(i/6)+1):"variants-"+(Math.floor(i/6)+1),base?"Prepared base":"Generatable"]);
}
fs.writeFileSync(path.join(__dirname,"coverage-matrix.csv"),csv(matrix));
const inventory=[["kind","id","name","disposition"]];
for(const [kind,items] of [["component",data.components],["pattern",data.patterns],["template",data.templates],["page",data.pages]])
  for(const item of items)inventory.push([kind,item.id,item.name,kind==="component"&&/excluded|deferred|rejected/i.test(item.status)?"Catalog only":"Prepared specimen"]);
fs.writeFileSync(path.join(__dirname,"inventory-coverage.csv"),csv(inventory));
