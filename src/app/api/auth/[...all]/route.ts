import { z } from "zod";
import { getAuth } from "../../../../server/auth/provider";
import { getEnv } from "../../../../config/env";
import { checkOrigin, readJson, endpoint } from "../../../../server/http";
import { AppError } from "../../../../server/errors";
import { requireActor } from "../../../../server/auth/actor";
import { getDb } from "../../../../server/db";
import { checkPassword } from "../../../../server/auth/password";

const signIn = z.object({ email: z.email(), password: z.string().min(1).max(128), rememberMe: z.literal(false).optional() }).strict();
const requestReset = z.object({ email: z.email() }).strict();
const reset = z.object({ token: z.string().min(1).max(512), newPassword: z.string().min(1).max(128) }).strict();
export async function POST(req: Request) {
  return endpoint(req, "auth", async () => {
    checkOrigin(req);
    const url = new URL(req.url);
    const path = url.pathname;
    const body = await readJson(req);
    let normalized: unknown;
    if (path === "/api/auth/sign-in/email") normalized = { ...signIn.parse(body), rememberMe: false };
    else if (path === "/api/auth/sign-out") normalized = z.object({}).strict().parse(body);
    else if (path === "/api/auth/revoke-sessions") {
      normalized = z.object({}).strict().parse(body);
      await requireActor(req.headers);
    }
    else if (path === "/api/auth/request-password-reset") {
      const input = requestReset.parse(body);
      normalized = { ...input, redirectTo: new URL("/reset-password", getEnv().APP_URL).toString() };
    } else if (path === "/api/auth/reset-password") {
      const input = reset.parse(body);
      const verification = await getDb().verification.findFirst({ where: { identifier: "reset-password:" + input.token, expiresAt: { gt: new Date() } } });
      const user = verification ? await getDb().user.findUnique({ where: { id: verification.value }, select: { email: true } }) : null;
      checkPassword(input.newPassword, user?.email);
      normalized = input;
    } else throw new AppError("NOT_FOUND");
    const headers = new Headers(req.headers);
    headers.delete("content-length");
    const forwarded = new Request(req.url, { method: "POST", headers, body: JSON.stringify(normalized) });
    const response = await getAuth().handler(forwarded);
    if (!response.ok) {
      if (response.status === 429) throw new AppError("RATE_LIMITED");
      if (response.status >= 500) throw new AppError("SERVICE_UNAVAILABLE");
      throw new AppError(path === "/api/auth/sign-in/email" ? "AUTH_REQUIRED" : "INVALID_INPUT");
    }
    const headersOut = new Headers(response.headers);
    headersOut.delete("content-length");
    headersOut.delete("content-type");
    return Response.json({ ok: true }, { headers: headersOut });
  });
}
export async function GET(req: Request) {
  return endpoint(req, "auth", async () => {
    if (new URL(req.url).pathname !== "/api/auth/list-sessions") throw new AppError("NOT_FOUND");
    const { actor, sessionId } = await requireActor(req.headers);
    const sessions = await getDb().session.findMany({ where: { userId: actor.authUserId, expiresAt: { gt: new Date() },
      createdAt: { gt: new Date(Date.now() - 12 * 3600000) }, lastActiveAt: { gt: new Date(Date.now() - 30 * 60000) } },
      select: { id: true, createdAt: true, expiresAt: true, lastActiveAt: true } });
    return Response.json(sessions.map(s => ({ ...s, current: s.id === sessionId })));
  });
}
