import { afterEach, describe, expect, it, vi } from "vitest";
import { ApiFailure, apiRequest } from "../../src/lib/api-client";

afterEach(() => vi.unstubAllGlobals());
describe("frontend API boundary", () => {
  it("normalizes problem responses and retains request identifiers", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(JSON.stringify({
      type: "about:blank", title: "INVALID_INPUT", status: 400, code: "INVALID_INPUT", requestId: "test-id",
      fieldErrors: [{ path: "email", code: "invalid" }],
    }), { status: 400 })));
    await expect(apiRequest("/api/example")).rejects.toMatchObject({
      status: 400, code: "INVALID_INPUT", requestId: "test-id", fields: [{ path: "email", code: "invalid" }],
    });
  });
  it("normalizes network errors and preserves cancellation", async () => {
    const fetch = vi.fn().mockRejectedValueOnce(new TypeError("offline"));
    vi.stubGlobal("fetch", fetch);
    await expect(apiRequest("/api/example")).rejects.toBeInstanceOf(ApiFailure);
    const abort = new DOMException("Aborted", "AbortError");
    fetch.mockRejectedValueOnce(abort);
    await expect(apiRequest("/api/example")).rejects.toBe(abort);
  });
  it("rejects external destinations before making a request", async () => {
    const fetch = vi.fn();
    vi.stubGlobal("fetch", fetch);
    await expect(apiRequest("https://example.test/api")).rejects.toThrow();
    expect(fetch).not.toHaveBeenCalled();
  });
});
