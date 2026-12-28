import "server-only";
import { getEnv } from "../config/env";

type Level = "debug" | "info" | "warn" | "error";
const order: Level[] = ["debug", "info", "warn", "error"];
// Only these scalar fields can reach the logger.
export function log(level: Level, event: string, context: { requestId?: string; operation?: string; code?: string } = {}) {
  if (order.indexOf(level) < order.indexOf(getEnv().LOG_LEVEL)) return;
  const entry = { time: new Date().toISOString(), level, event,
    requestId: context.requestId, operation: context.operation, code: context.code };
  if (level === "error") console.error(JSON.stringify(entry));
  else console.log(JSON.stringify(entry));
}
