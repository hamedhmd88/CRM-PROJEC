import { AppShell } from "@/components/layouts/app-shell";
import { requireWorkspaceSession } from "@/lib/server-session";

export default async function WorkspaceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await requireWorkspaceSession();
  return <AppShell session={session}>{children}</AppShell>;
}
