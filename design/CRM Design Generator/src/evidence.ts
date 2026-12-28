import { api, Container } from "./api";
type EvidenceAPI={showUI(html:string,options:{width:number;height:number}):void;
  ui:{postMessage(message:unknown):void;onmessage:(message:{type:string;id?:string})=>void}};
type Exportable=Container & {exportAsync(settings:{format:"PNG";constraint:{type:"SCALE";value:number}}):Promise<Uint8Array>};
export async function openEvidence():Promise<void> {
  const ui=api as unknown as EvidenceAPI;
  const items:{id:string;name:string;batch:string}[]=[];
  for(const p of api.root.children){await p.loadAsync();
    for(const n of p.children){const batch=n.getPluginData("crmRecoveryR3");if(!batch)continue;
      for(const child of (n as Container).children){
        const id=child.getPluginData("crmRecoveryR3Scene");
        if(id&&child.getPluginData("crmRecoveryR3State")==="complete")items.push({id:child.id,name:id,batch});
      }
    }
  }
  const html=`<!doctype html><meta charset="utf-8"><style>
    body{font:13px system-ui;margin:16px;background:#172431;color:#eef6ff}select,button{font:inherit;padding:8px;border-radius:8px;border:1px solid #536e82;background:#243849;color:inherit}
    select{width:100%;margin:12px 0}button{margin:4px 4px 4px 0;cursor:pointer}p{color:#b4c7d9}#status{white-space:pre-wrap}
    </style><h2>CRM review evidence</h2><p>Export an editable scene as a PNG for review. The manifest contains native node IDs.</p>
    <select id="items"></select><button id="png">Export PNG</button><button id="json">Manifest</button><button id="close">Close</button><p id="status"></p>
    <script>
    const send=m=>parent.postMessage({pluginMessage:m},"*"), sel=document.getElementById("items"), status=document.getElementById("status");
    function save(data,type,name){const u=URL.createObjectURL(new Blob([data],{type})),a=document.createElement("a");a.href=u;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(u),1000)}
    let list=[];
    onmessage=e=>{const m=e.data.pluginMessage;if(!m)return;
      if(m.type==="list"){list=m.items;for(const v of list){const o=document.createElement("option");o.value=v.id;o.textContent=v.batch+" / "+v.name;sel.appendChild(o)}status.textContent=list.length+" scenes available."}
      if(m.type==="png"){save(new Uint8Array(m.bytes),"image/png",m.name+".png");status.textContent="Export ready."}
      if(m.type==="error")status.textContent=m.message;
    };
    document.getElementById("png").onclick=()=>{status.textContent="Exporting...";send({type:"png",id:sel.value})};
    document.getElementById("json").onclick=()=>save(JSON.stringify(list,null,2),"application/json","crm-r3-node-manifest.json");
    document.getElementById("close").onclick=()=>send({type:"close"});
    send({type:"ready"});
    </script>`;
  ui.showUI(html,{width:410,height:260});
  ui.ui.onmessage=async m=>{
    if(m.type==="ready"){ui.ui.postMessage({type:"list",items});return;}
    if(m.type==="close"){api.closePlugin();return;}
    if(m.type==="png"){
      try{const item=items.find(i=>i.id===m.id);if(!item)throw Error("Unknown scene");
        const n=await api.getNodeByIdAsync(item.id) as Exportable|null;if(!n)throw Error("Scene unavailable");
        const bytes=await n.exportAsync({format:"PNG",constraint:{type:"SCALE",value:1}});
        ui.ui.postMessage({type:"png",bytes,name:item.name.replace(/[^a-z0-9_-]+/gi,"-")});
      }catch(e){ui.ui.postMessage({type:"error",message:String(e)});}
    }
  };
}
