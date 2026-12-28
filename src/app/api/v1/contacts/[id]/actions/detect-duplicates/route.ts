import { contactsWrite } from "@/server/contact-routes";
export async function POST(req: Request, ctx: { params: Promise<{ id: string }> }) {
  return contactsWrite(req, "detect-duplicates", (await ctx.params).id);
}
