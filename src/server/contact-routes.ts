import "server-only";
import { requireActor } from "./auth/actor";
import { endpoint, readJson } from "./http";
import { AppError } from "./errors";
import { contactDetail, executeContact, listContacts, type ContactAction } from "./services/contacts";
import { resourceId } from "@/shared/contracts/base";
import { contactCreate, contactPatch, contactList, contactCommand, contactOwner, contactAssignment, contactCompany, contactNote } from "@/shared/contracts/contacts";
import { contactBulk } from "@/shared/contracts/contacts";
import { executeContactBulk } from "./services/contact-bulk";

export function contactsBulk(req: Request) {
  return endpoint(req, "contacts.bulk", async requestId => {
    const key = req.headers.get("idempotency-key");
    if (!key || !/^[a-zA-Z0-9_-]{16,128}$/.test(key)) throw new AppError("INVALID_INPUT");
    const { actor, sessionId } = await requireActor(req.headers);
    return Response.json(await executeContactBulk({ actor, sessionId, key, requestId }, contactBulk.parse(await readJson(req))));
  });
}

export function contactsGet(req: Request, id?: string) {
  return endpoint(req, "contacts.view", async () => {
    const { actor } = await requireActor(req.headers);
    if (id !== undefined) return Response.json(await contactDetail(actor, resourceId.parse(id)));
    const params = new URL(req.url).searchParams;
    if ([...params.keys()].some(k => params.getAll(k).length > 1)) throw new AppError("INVALID_INPUT");
    return Response.json(await listContacts(actor, contactList.parse(Object.fromEntries(params))));
  });
}
export function contactsWrite(req: Request, kind: ContactAction["kind"], id?: string) {
  return endpoint(req, "contacts." + kind, async requestId => {
    const key = req.headers.get("idempotency-key");
    if (!key || !/^[a-zA-Z0-9_-]{16,128}$/.test(key)) throw new AppError("INVALID_INPUT");
    const { actor, sessionId } = await requireActor(req.headers);
    const body = await readJson(req);
    const target = () => resourceId.parse(id);
    let action: ContactAction;
    switch (kind) {
      case "create": action = { kind, data: contactCreate.parse(body) }; break;
      case "update": action = { kind, id: target(), data: contactPatch.parse(body) }; break;
      case "archive": case "restore": case "detect-duplicates":
        action = { kind, id: target(), data: contactCommand.parse(body) }; break;
      case "assign-owner": action = { kind, id: target(), data: contactOwner.parse(body) }; break;
      case "assign": action = { kind, id: target(), data: contactAssignment.parse(body) }; break;
      case "associate-company": action = { kind, id: target(), data: contactCompany.parse(body) }; break;
      case "manage-notes": action = { kind, id: target(), data: contactNote.parse(body) }; break;
    }
    return Response.json(await executeContact({ actor, sessionId, key, requestId }, action), { status: kind === "create" ? 201 : 200 });
  });
}
