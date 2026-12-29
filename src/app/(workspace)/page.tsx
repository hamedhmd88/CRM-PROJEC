import { WorkspaceOverview } from "@/features/workspace";
import { requireWorkspaceSession } from "@/lib/server-session";

export default async function WorkspacePage() {
  const session = await requireWorkspaceSession();
  return <WorkspaceOverview session={session} />;
}
