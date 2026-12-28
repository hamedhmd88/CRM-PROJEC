import { contactsWrite } from "@/server/contact-routes";
export async function POST(req: Request, ctx: { params: Promise<{ id: string }> }) {
  return contactsWrite(req, "manage-notes", (await ctx.params).id);
}
