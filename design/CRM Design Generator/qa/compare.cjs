const fs=require("node:fs"),path=require("node:path");
const out=path.join(__dirname,"output");
const reference=path.relative(out,path.resolve(__dirname,"../../references/approved/vr-03-application-shell/VR-03-primary-application-shell.webp")).replaceAll("\\","/");
const items=[["Primary reference",reference],["Brand and background","02.png"],["Typography","05.png"],["Materials","07.png"],["Representative controls","12.png"]];
const html='<!doctype html><meta charset="utf-8"><title>CRM visual comparison</title><style>body{background:#07131f;color:#eaf4ff;font:16px system-ui;margin:24px}main{display:grid;grid-template-columns:repeat(auto-fit,minmax(420px,1fr));gap:20px}figure{margin:0}img{width:100%;border:1px solid #294659;border-radius:12px}figcaption{padding:10px}</style><h1>CRM visual comparison</h1><p>Original reference and local browser previews. Native Figma review remains pending.</p><main>'+items.map(([label,src])=>'<figure><figcaption>'+label+'</figcaption><img src="'+src+'" alt="'+label+'"></figure>').join("")+'</main>';
fs.writeFileSync(path.join(out,"review.html"),html);
