import { contactsWrite } from "@/server/contact-routes";
export async function POST(req: Request, ctx: { params: Promise<{ id: string }> }) {
  return contactsWrite(req, "associate-company", (await ctx.params).id);
}
