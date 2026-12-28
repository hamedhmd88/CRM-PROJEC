const fs=require("node:fs"),path=require("node:path"),crypto=require("node:crypto");
const root=path.resolve(__dirname,"../../.."),dir=path.join(root,"design/references"),rel="approved/vr-03-application-shell/VR-03-primary-application-shell.webp";
function walk(d){return fs.readdirSync(d,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(d,e.name)):[path.join(d,e.name)]);}
const images=walk(dir).filter(p=>/\.(png|webp|jpe?g|gif|svg|avif)$/i.test(p));
if(images.length!==1||path.resolve(images[0])!==path.resolve(dir,rel))throw Error("Reference inventory mismatch");
const hash=crypto.createHash("sha256").update(fs.readFileSync(images[0])).digest("hex");
if(hash!=="96dbe7c18a7abc419eb4f54f3985c3ec9ea78f37bd862fd2040cb7011ef49271")throw Error("Reference checksum mismatch");
console.log("Single reference verified:",rel,hash);
