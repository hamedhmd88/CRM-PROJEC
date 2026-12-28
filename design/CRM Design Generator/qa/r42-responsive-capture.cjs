const fs=require('node:fs'),path=require('node:path'),os=require('node:os'),cp=require('node:child_process'),{pathToFileURL}=require('node:url');
const out=path.join(__dirname,'r42-preview'),profile=fs.mkdtempSync(path.join(os.tmpdir(),'crm-responsive-'));
const edge='C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
try{
 for(const width of [390,820,1024])for(const [theme,lang] of [['Dark','en'],['Light','fa']]){
  const id='responsive-'+width+'-'+theme+'-'+lang,file=path.join(out,id+'.html'),png=path.join(out,id+'.png');
  const r=cp.spawnSync(edge,['--headless','--disable-gpu','--no-first-run','--user-data-dir='+profile,'--window-size='+width+',720','--screenshot='+png,pathToFileURL(file).href],{windowsHide:true,timeout:60000});
  if(r.status!==0)throw Error('Screenshot failed '+id);
  const c=cp.spawnSync('powershell.exe',['-NoProfile','-ExecutionPolicy','Bypass','-File',path.join(__dirname,'crop.ps1'),png,String(width),'640'],{windowsHide:true});
  if(c.status!==0)throw Error('Crop failed '+id);
 }
 console.log('Captured 6 responsive browser specimens.');
}finally{fs.rmSync(profile,{recursive:true,force:true});}
