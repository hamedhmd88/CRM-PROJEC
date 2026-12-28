import { contactsBulk } from "@/server/contact-routes";
export function POST(req: Request) { return contactsBulk(req); }
