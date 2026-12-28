import { problemSchema, sessionProjection } from "@/shared/contracts/base";

export type Session = ReturnType<typeof sessionProjection.parse>;
export class ApiFailure extends Error {
  constructor(public readonly status: number, public readonly code: string, public readonly requestId?: string,
    public readonly fields: { path: string; code: string }[] = [],
    public readonly matches: { id: string; displayName: string; match: string }[] = []) {
    super(code);
  }
}
/** Same-origin cookies carry the session. Mutations are never automatically retried. */
export async function apiRequest<T>(path: string, options: RequestInit = {}, parse?: (data: unknown) => T): Promise<T> {
  if (!path.startsWith("/api/") || path.startsWith("//")) throw new Error("Expected an internal API path");
  let response: Response;
  try {
    response = await fetch(path, { ...options, credentials: "same-origin", cache: "no-store",
      headers: { ...(options.body ? { "content-type": "application/json" } : {}), ...options.headers } });
  } catch (error) {
    if (error instanceof Error && error.name === "AbortError") throw error;
    throw new ApiFailure(0, "NETWORK");
  }
  const data: unknown = await response.json().catch(() => undefined);
  if (!response.ok) {
    const problem = problemSchema.safeParse(data);
    throw new ApiFailure(response.status, problem.success ? problem.data.code : "REQUEST_FAILED",
      problem.success ? problem.data.requestId : response.headers.get("x-request-id") ?? undefined,
      problem.success ? problem.data.fieldErrors ?? [] : [], problem.success ? problem.data.matches ?? [] : []);
  }
  return parse ? parse(data) : data as T;
}
export function postAuth(path: string, body: Record<string, unknown>) {
  return apiRequest(`/api/auth/${path}`, { method: "POST", body: JSON.stringify(body) });
}
export function getSession(signal?: AbortSignal) {
  return apiRequest("/api/v1/session", { signal }, data => sessionProjection.parse(data));
}
