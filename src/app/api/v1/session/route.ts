import { requireActor, accessRevision } from "../../../../server/auth/actor";
import { endpoint } from "../../../../server/http";
import { sessionProjection } from "../../../../shared/contracts/base";
export async function GET(req: Request) {
  return endpoint(req, "session", async () => {
    const { actor, user, expiresAt } = await requireActor(req.headers);
    return Response.json(sessionProjection.parse({ user, expiresAt, accessRevision: accessRevision(actor),
      permissions: [...new Set(actor.grants.map(g => g.permissionKey))].sort() }));
  });
}
