import { contactsWrite } from "@/server/contact-routes";
export async function POST(req: Request, ctx: { params: Promise<{ id: string }> }) {
  return contactsWrite(req, "assign-owner", (await ctx.params).id);
}
