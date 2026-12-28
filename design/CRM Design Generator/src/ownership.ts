import { api, Container, Node, Page } from "./api";

export const MARKER = "crmCapabilityTest";
export const VERSION = "capability-v1";

// Scan all pages before creating anything. An incomplete scan must abort.
export async function findExisting(): Promise<{ page: Page; node: Node } | null> {
  const matches: { page: Page; node: Node }[] = [];
  for (const page of api.root.children) {
    await page.loadAsync();
    for (const node of page.children) {
      if (node.type === "SECTION" && node.getPluginData(MARKER) === VERSION)
        matches.push({ page, node });
    }
  }
  if (matches.length > 1) throw Error("Multiple marked test sections found. Review them manually.");
  return matches[0] ?? null;
}

export function mark(node: { setPluginData(key: string, value: string): void }, role: string): void {
  node.setPluginData(MARKER, VERSION + "/" + role);
}

export async function createSection(): Promise<Container> {
  const right = api.currentPage.children.reduce((max, n) => Math.max(max, n.x + n.width), 0);
  const section = api.createSection();
  section.setPluginData(MARKER, VERSION);
  section.name = "CRM — Plugin capability test v1";
  section.x = right + 160;
  section.y = 0;
  section.resize(1200, 1000);
  return section;
}
