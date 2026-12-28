// Produce a PNG representation solely for the dedicated Figma reference board.
const fs=require("node:fs"),path=require("node:path"),cp=require("node:child_process"),{pathToFileURL}=require("node:url"),crypto=require("node:crypto");
const root=path.resolve(__dirname,"../../.."),src=path.join(root,"design/references/approved/vr-03-application-shell/VR-03-primary-application-shell.webp");
const bytes=fs.readFileSync(src);
if(crypto.createHash("sha256").update(bytes).digest("hex")!=="96dbe7c18a7abc419eb4f54f3985c3ec9ea78f37bd862fd2040cb7011ef49271")throw Error("Reference checksum mismatch");
const out=path.resolve(__dirname,"../.build/reference");fs.mkdirSync(out,{recursive:true});
const html=path.join(out,"reference.html"),png=path.join(out,"reference.png");
fs.writeFileSync(html,'<!doctype html><style>html,body{margin:0;padding:0;overflow:hidden}img{display:block;width:1194px;height:688px}</style><img src="'+pathToFileURL(src).href+'">');
const edge="C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe";
const r=cp.spawnSync(edge,["--headless","--disable-gpu","--no-first-run","--user-data-dir="+path.join(out,"profile"),"--window-size=1194,768","--screenshot="+png,pathToFileURL(html).href],{windowsHide:true,timeout:60000});
if(r.status!==0)throw Error("Reference rendering failed");
const crop=cp.spawnSync("powershell.exe",["-NoProfile","-ExecutionPolicy","Bypass","-File",path.join(__dirname,"crop.ps1"),png,"1194","688"],{windowsHide:true});
if(crop.status!==0)throw Error("Crop failed");
fs.writeFileSync(path.join(__dirname,"../src/reference.generated.ts"),"// Derived PNG for reference display only. Source checksum is in visual-spec.ts.\nexport const referencePng="+JSON.stringify(fs.readFileSync(png).toString("base64"))+";\n");
console.log("Prepared dedicated reference board image.");
