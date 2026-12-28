import { api, Container, Node, Page } from "./api";

export type Batch = "foundations" | "components" | "shell" | "responsive";
export const order: Batch[] = ["foundations", "components", "shell", "responsive"];
const key = "crmDesignBatch";
export type BatchRecord = { state: "building" | "complete" | "failed"; refs: Record<string, string>; message?: string };
export type Located = { page: Page; node: Container; record: BatchRecord };
export async function locate(): Promise<Partial<Record<Batch, Located>>> {
  const found: Partial<Record<Batch, Located>> = {};
  for (const page of api.root.children) {
    await page.loadAsync();
    for (const n of page.children) {
      if (n.type !== "SECTION") continue;
      const batch = n.getPluginData(key) as Batch;
      if (!order.includes(batch)) continue;
      if (found[batch]) throw Error("Duplicate design batch: " + batch);
      const raw = n.getPluginData("crmDesignRecord");
      const record = raw ? JSON.parse(raw) as BatchRecord : { state: "failed" as const, refs: {}, message: "Missing record" };
      found[batch] = { page, node: n as Container, record };
    }
  }
  return found;
}
export function begin(batch: Batch): Container {
  const right = api.currentPage.children.reduce((m, n) => Math.max(m, n.x + n.width), 0);
  const section = api.createSection();
  section.setPluginData(key, batch);
  section.setPluginData("crmDesignRecord", JSON.stringify({ state: "building", refs: {} }));
  section.name = "CRM R2 / " + ({ foundations: "01 Visual Foundation", components: "02 Representative Components",
    shell: "03 Application Shell & Dashboard", responsive: "04 Responsive Preview" })[batch];
  section.x = right + 160; section.y = 0;
  section.resize(1600, 1000);
  return section;
}
export function finish(section: Container, record: BatchRecord): void {
  section.setPluginData("crmDesignRecord", JSON.stringify(record));
}
export async function nodeRef<T extends Node>(refs: Record<string, string>, name: string, type: string): Promise<T> {
  const id = refs[name];
  if (!id) throw Error("Missing reference " + name);
  const node = await api.getNodeByIdAsync(id);
  if (!node || node.type !== type) throw Error("Missing or changed " + name + " (" + id + ")");
  return node as T;
}
