import "server-only";
import { z } from "zod";
import { requireActor } from "./auth/actor";
import { endpoint, readJson } from "./http";
import { AppError } from "./errors";
import { changeUserAccess } from "./services/user-access";
import { resourceId, version, roleAssignmentInput } from "../shared/contracts/base";

const status = z.object({ expectedVersion: version, status: z.enum(["ACTIVE", "SUSPENDED", "DEACTIVATED"]) }).strict();
export async function userCommand(req: Request, id: string, kind: "roles" | "status" | "revoke") {
  return endpoint(req, kind === "roles" ? "users.assign_roles" : kind === "revoke" ? "users.revoke_sessions" : "users.change_status", async requestId => {
    resourceId.parse(id);
    const key = req.headers.get("idempotency-key");
    if (!key || !/^[a-zA-Z0-9_-]{16,128}$/.test(key)) throw new AppError("INVALID_INPUT");
    const { actor, sessionId } = await requireActor(req.headers);
    const body = await readJson(req);
    if (kind === "roles") {
      const input = roleAssignmentInput.parse(body);
      return Response.json(await changeUserAccess({ authUserId: actor.authUserId, sessionId, targetId: id, key, requestId, expectedVersion: input.expectedVersion }, { kind, roleIds: input.roleIds }));
    }
    if (kind === "revoke") {
      const input = z.object({ expectedVersion: version, selection: z.literal("all") }).strict().parse(body);
      return Response.json(await changeUserAccess({ authUserId: actor.authUserId, sessionId, targetId: id, key, requestId, expectedVersion: input.expectedVersion }, { kind }));
    }
    const input = status.parse(body);
    return Response.json(await changeUserAccess({ authUserId: actor.authUserId, sessionId, targetId: id, key, requestId, expectedVersion: input.expectedVersion }, { kind, status: input.status }));
  });
}
