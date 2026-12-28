import { NextResponse } from "next/server";

/** Reject preview requests before streaming so production receives a real 404. */
export function proxy() {
  if (process.env.NODE_ENV === "production") {
    return new Response("Not found", { status: 404, headers: { "cache-control": "no-store" } });
  }
  return NextResponse.next();
}
export const config = { matcher: ["/dev/foundations"] };
