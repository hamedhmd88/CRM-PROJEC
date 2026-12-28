import { contactsGet, contactsWrite } from "@/server/contact-routes";
export function GET(req: Request) { return contactsGet(req); }
export function POST(req: Request) { return contactsWrite(req, "create"); }
