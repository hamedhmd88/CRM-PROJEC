import "server-only";
import { randomUUID } from "node:crypto";
import { z } from "zod";

const statuses = {
  INVALID_INPUT: 400, AUTH_REQUIRED: 401, ACCESS_DENIED: 403, NOT_FOUND: 404,
  VERSION_CONFLICT: 409, IDEMPOTENCY_CONFLICT: 409, RULE_VIOLATION: 422,
  RATE_LIMITED: 429, INTERNAL_ERROR: 500, SERVICE_UNAVAILABLE: 503,
} as const;
export type ErrorCode = keyof typeof statuses;
export class AppError extends Error {
  constructor(public code: ErrorCode, public fields?: { path: string; code: string }[],
    public matches?: { id: string; displayName: string; match: string }[]) {
    super(code);
  }
}
export function requestId() { return randomUUID(); }
export function problem(error: unknown, id: string) {
  const failure = error instanceof AppError ? error :
    error instanceof z.ZodError ? new AppError("INVALID_INPUT",
      error.issues.map(i => ({ path: i.path.join("."), code: i.code }))) :
      new AppError("INTERNAL_ERROR");
  const status = statuses[failure.code];
  return Response.json({
    type: "about:blank", title: failure.code, status, code: failure.code,
    requestId: id, ...(failure.fields ? { fieldErrors: failure.fields } : {}),
    ...(failure.matches ? { matches: failure.matches } : {}),
  }, { status, headers: { "content-type": "application/problem+json", "cache-control": "private, no-store", "x-request-id": id } });
}
