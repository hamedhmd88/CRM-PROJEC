import "server-only";
import { z } from "zod";
import { trustedOrigins } from "../config/env";
import { AppError, problem, requestId } from "./errors";
import { log } from "./log";

export function checkOrigin(req: Request) {
  const origin = req.headers.get("origin");
  if (!origin || !trustedOrigins().includes(origin)) throw new AppError("ACCESS_DENIED");
}
export async function readJson(req: Request) {
  if (!req.headers.get("content-type")?.toLowerCase().startsWith("application/json")) throw new AppError("INVALID_INPUT");
  const reader = req.body?.getReader();
  if (!reader) throw new AppError("INVALID_INPUT");
  const chunks: Uint8Array[] = [];
  let size = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > 16384) { await reader.cancel(); throw new AppError("INVALID_INPUT"); }
    chunks.push(value);
  }
  try { return JSON.parse(Buffer.concat(chunks).toString("utf8")) as unknown; }
  catch { throw new AppError("INVALID_INPUT"); }
}
export async function endpoint(req: Request, operation: string, fn: (id: string) => Promise<Response>) {
  const id = requestId();
  try {
    if (!["GET", "HEAD"].includes(req.method)) checkOrigin(req);
    const response = await fn(id);
    response.headers.set("cache-control", "private, no-store");
    response.headers.set("x-request-id", id);
    return response;
  } catch (error) {
    const code = error instanceof AppError ? error.code : error instanceof z.ZodError ? "INVALID_INPUT" : "INTERNAL_ERROR";
    log(code === "INTERNAL_ERROR" ? "error" : "warn", "api.failure", { requestId: id, operation, code });
    return problem(error, id);
  }
}
