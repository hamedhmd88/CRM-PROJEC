import { WorkspaceOverview } from "@/features/workspace/overview";
import { requireWorkspaceSession } from "@/lib/server-session";

export default async function ProfilePage() {
  const session = await requireWorkspaceSession();
  return <WorkspaceOverview session={session} profile />;
}
