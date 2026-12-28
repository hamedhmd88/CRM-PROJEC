import { contactsGet, contactsWrite } from "@/server/contact-routes";
type Context = { params: Promise<{ id: string }> };
export async function GET(req: Request, ctx: Context) { return contactsGet(req, (await ctx.params).id); }
export async function PATCH(req: Request, ctx: Context) { return contactsWrite(req, "update", (await ctx.params).id); }
