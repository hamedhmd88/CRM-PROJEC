import { api } from "./api";
import { target as authorizedTarget } from "./reset";

export const runtimeVersion = "CRM Design Generator R4.2.1";
type Message = Record<string, unknown>;
type UI = {
  showUI(html: string, options: { width: number; height: number }): void;
  ui: { onmessage: (message: Message) => void; postMessage(message: unknown): void; close(): void };
};
const host = api as unknown as UI;
type Event = { code: string; stage: string; status: "start" | "success" | "failure"; operation: string; message?: string; stack?: string };
let active = false;
let finished = false;
let succeeded = false;
let ready = false;
let confirming: { target: string; mode: "confirm" | "recovery"; inventory?: unknown; resolve(): void; reject(e: Error): void } | undefined;
const events: Event[] = [];

function emit(event: Event) {
  events.push(event);
  const entry = { version: runtimeVersion, ...event };
  if (event.status === "failure") console.error(runtimeVersion, entry);
  else console.log(runtimeVersion, entry);
  if (active && ready) host.ui.postMessage({ type: "event", entry });
}
class NativeFailure extends Error {
  constructor(public operation: string, cause: unknown) {
    super(cause && typeof cause === "object" && "message" in cause ? String(cause.message) : String(cause));
    if (cause && typeof cause === "object" && "stack" in cause && typeof cause.stack === "string") this.stack = cause.stack;
  }
}
export function diagnostic(code:string,stage:string,message:string){emit({code,stage,operation:"inventory",status:"success",message});}
export function native<T>(operation: string, work: () => T): T {
  try { return work(); } catch (error) { throw new NativeFailure(operation, error); }
}
export async function nativeAsync<T>(operation: string, work: () => Promise<T>): Promise<T> {
  try { return await work(); } catch (error) { throw new NativeFailure(operation, error); }
}
function detail(error: unknown) {
  if (error instanceof NativeFailure) return { operation: error.operation, message: error.message, stack: error.stack };
  if (error && typeof error === "object" && "message" in error) {
    return { message: String(error.message), stack: "stack" in error ? String(error.stack) : undefined };
  }
  return { message: String(error) };
}
export async function stage<T>(code: string, name: string, operation: string, work: () => T | Promise<T>): Promise<T> {
  emit({ code, stage: name, operation, status: "start" });
  try {
    const value = await work();
    emit({ code, stage: name, operation, status: "success" });
    return value;
  } catch (error) {
    emit({ code, stage: name, operation, status: "failure", ...detail(error) });
    throw error;
  }
}

const html = `<!doctype html><meta charset="utf-8">
<style>body{font:13px system-ui;margin:16px;color:#182439}input,button{box-sizing:border-box;padding:8px;margin:4px 0}input[type=text]{width:100%}pre{white-space:pre-wrap;overflow:auto;max-height:290px;font:11px/1.5 monospace}button:disabled{opacity:.55}#status{font-weight:600}</style>
<h2>CRM Design Generator R4.2.1</h2>
<p id="status">Preparing runtime diagnostics.</p>
<div id="confirm" hidden><p>Verify the open file matches this destination.</p><p id="destination"></p><p>File key <strong id="target"></strong></p>
<input id="key" type="text" placeholder="Paste file key or Figma design URL"><label><input id="check" type="checkbox"> I verified the open file URL</label><br>
<button id="go">Build foundations</button><button id="cancel">Cancel</button></div>
<div id="recovery" hidden><p>Review every listed node and asset. Verify a separate Figma backup and confirm there are no manual edits before removal.</p>
<pre id="inventory"></pre><input id="backup" type="text" placeholder="Verified backup Figma URL">
<input id="recoveryKey" type="text" placeholder="Type target file key">
<label><input id="recoveryCheck" type="checkbox"> I verified the target, backup, ownership and absence of manual edits</label><br>
<button id="recover">Remove verified partial and retry</button><button id="recoveryCancel">Cancel</button></div>
<p id="validation" role="alert"></p>
<pre id="log" aria-live="polite"></pre><button id="export">Export diagnostics</button><button id="close" disabled>Close</button>
<script>
const send=m=>parent.postMessage({pluginMessage:m},"*");
const by=id=>document.getElementById(id);
let entries=[],busy=false;
onmessage=e=>{const m=e.data.pluginMessage;if(!m)return;
 if(m.type==="confirm"){by("validation").textContent="";busy=false;by("go").disabled=false;by("cancel").disabled=false;by("target").textContent=m.target;by("destination").textContent="https://www.figma.com/design/"+m.target;by("confirm").hidden=false;by("status").textContent="Confirm the destination.";}
 if(m.type==="recovery"){by("validation").textContent="";busy=false;by("recover").disabled=false;by("recoveryCancel").disabled=false;by("recovery").hidden=false;by("inventory").textContent=JSON.stringify(m.inventory,null,2);by("status").textContent="Review scoped recovery for "+m.target;}
 if(m.type==="validation"){busy=false;by("go").disabled=false;by("cancel").disabled=false;by("recover").disabled=false;by("recoveryCancel").disabled=false;by("validation").textContent=m.message;by("status").textContent="Correct the input and try again.";}
 if(m.type==="running"){by("validation").textContent="";busy=true;by("confirm").hidden=true;by("recovery").hidden=true;by("status").textContent="Generation running.";}
 if(m.type==="event"){entries.push(m.entry);by("log").textContent=entries.map(x=>JSON.stringify(x,null,2)).join("\\n");by("log").scrollTop=by("log").scrollHeight;}
 if(m.type==="done"){busy=false;by("confirm").hidden=true;by("recovery").hidden=true;by("status").textContent=m.ok?"Generation completed. Review native output.":"Generation stopped. Review diagnostics.";by("close").disabled=false;}
};
by("go").onclick=()=>{if(busy)return;busy=true;by("go").disabled=true;by("cancel").disabled=true;send({type:"confirm",key:by("key").value,confirmed:by("check").checked});};
by("cancel").onclick=()=>{if(busy)return;busy=true;by("go").disabled=true;by("cancel").disabled=true;send({type:"cancel"});};
by("recover").onclick=()=>{if(busy)return;busy=true;by("recover").disabled=true;by("recoveryCancel").disabled=true;send({type:"recover",key:by("recoveryKey").value,backup:by("backup").value,confirmed:by("recoveryCheck").checked});};
by("recoveryCancel").onclick=()=>{if(busy)return;busy=true;by("recover").disabled=true;by("recoveryCancel").disabled=true;send({type:"cancel"});};
by("close").onclick=()=>send({type:"close"});
by("export").onclick=()=>{const u=URL.createObjectURL(new Blob([JSON.stringify({version:"CRM Design Generator R4.2.1",events:entries},null,2)],{type:"application/json"})),a=document.createElement("a");a.href=u;a.download="crm-r421-diagnostics.json";a.click();URL.revokeObjectURL(u);};
send({type:"ready"});
</script>`;


type Validation = { ok: true; key: string } | { ok: false; code: string; message: string };
function parseDesignUrl(input: string): string | undefined {
  // Match the complete URL. The captured key retains its original case.
  return /^https:\/\/(?:www\.)?figma\.com\/design\/([A-Za-z0-9]+)(?:\/[^?#\s]*)?(?:\?[^#\s]*)?(?:#[^\s]*)?$/i.exec(input)?.[1];
}
function validateInput(m: Message, recovery: boolean): Validation {
  if (typeof m.type !== "string" || m.type !== (recovery ? "recover" : "confirm") ||
      typeof m.key !== "string" || typeof m.confirmed !== "boolean" ||
      (recovery && typeof m.backup !== "string")) {
    return { ok:false, code:"R42-022", message:"Invalid confirmation message. Retry or reopen the plugin if this persists." };
  }
  const input = m.key.trim();
  if (!input) return { ok:false, code:"R42-023", message:"Enter the expected file key or Figma design URL." };
  let key = input;
  if (/^https?:/i.test(input) || /[\\/]/.test(input)) {
    const parsed = parseDesignUrl(input);
    if (!parsed) return { ok:false, code:"R42-024", message:"Enter a valid HTTPS figma.com/design/ URL or the file key." };
    key = parsed;
  }
  if (key !== authorizedTarget) return { ok:false, code:"R42-025", message:"File key does not match the authorized CRM file. Check the URL and letter case." };
  if (!m.confirmed) return { ok:false, code:"R42-026", message:"Check the confirmation box after verifying the open file." };
  if (recovery) {
    const backup = parseDesignUrl((m.backup as string).trim());
    if (!backup || backup === authorizedTarget) return { ok:false, code:"R42-027", message:"Enter a separate verified Figma design backup URL." };
  }
  return { ok:true, key };
}
export async function confirmDestination() {
  if (api.fileKey) {
    if (api.fileKey !== authorizedTarget) throw Error("Native file key mismatch. Open the authorized CRM file.");
    if (ready) host.ui.postMessage({ type: "running" });
    return;
  }
  await new Promise<void>((resolve, reject) => {
    confirming = { target:authorizedTarget, mode: "confirm", resolve, reject };
    if (ready) host.ui.postMessage({ type: "confirm", target:authorizedTarget });
  });
}
export async function confirmRecovery(inventory: unknown) {
  await new Promise<void>((resolve, reject) => {
    confirming = { target:authorizedTarget, mode: "recovery", inventory, resolve, reject };
    if (ready) host.ui.postMessage({ type: "recovery", target:authorizedTarget, inventory });
  });
}
export async function runWithDiagnostics(work: () => Promise<void>) {
  if (active) return;
  active = true;
  host.showUI(html, { width: 480, height: 550 });
  host.ui.onmessage = raw => {
    const m: Message = raw && typeof raw === "object" && !Array.isArray(raw) ? raw : {};
    if (m.type === "ready") {
      if (ready) return;
      ready = true;
      for (const entry of events) host.ui.postMessage({ type: "event", entry: { version: runtimeVersion, ...entry } });
      if (confirming) host.ui.postMessage({ type: confirming.mode, target: confirming.target, inventory: confirming.inventory });
      if (finished) host.ui.postMessage({ type: "done", ok: succeeded });
      return;
    }
    if (m.type === "close" && finished) { host.ui.close(); api.closePlugin(); return; }
    if (!confirming) return; // Ignore stale or duplicate submissions.
    if (m.type === "cancel") {
      const current = confirming; confirming = undefined;
      current.reject(Error("Target confirmation cancelled.")); return;
    }
    const current = confirming;
    if (api.fileKey && api.fileKey !== authorizedTarget) {
      confirming = undefined;
      current.reject(Error("Native file key mismatch. Open the authorized CRM file."));
      return;
    }
    try {
      const result = validateInput(m, current.mode === "recovery");
      if (!result.ok) {
        emit({code:result.code,stage:"Destination input validation",operation:"figma.ui.onmessage",status:"failure",message:result.message});
        host.ui.postMessage({type:"validation",message:result.message});
        return;
      }
      confirming = undefined;
      host.ui.postMessage({ type: "running" }); current.resolve();
    } catch (error) {
      confirming = undefined;
      emit({code:"R42-029",stage:"Destination input validation",operation:"figma.ui.onmessage",status:"failure",message:"Unexpected confirmation failure."});
      current.reject(Error("Unexpected confirmation failure. Export diagnostics and retry."));
    }
  };
  try {
    await stage("R41-000", "Build session", "buildSystem", work);
    finished = true; succeeded = true; if (ready) host.ui.postMessage({ type: "done", ok: true });
  } catch (error) {
    finished = true; if (ready) host.ui.postMessage({ type: "done", ok: false });
    api.notify(runtimeVersion + " stopped. See runtime diagnostics.", { error: true, timeout: 10000 });
  }
}
