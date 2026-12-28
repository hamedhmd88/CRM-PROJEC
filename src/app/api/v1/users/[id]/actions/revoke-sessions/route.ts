import { userCommand } from "@/server/user-routes";
export async function POST(req: Request, context: { params: Promise<{ id: string }> }) {
  return userCommand(req, (await context.params).id, "revoke");
}
