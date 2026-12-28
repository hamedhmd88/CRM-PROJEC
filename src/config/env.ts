import "server-only";
import { z } from "zod";

export const environmentSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  DATABASE_URL: z.url().refine(v => /^postgres(?:ql)?:/.test(v), "PostgreSQL URL required"),
  BETTER_AUTH_SECRET: z.string().min(32),
  BETTER_AUTH_URL: z.url(),
  APP_URL: z.url(),
  TRUSTED_ORIGINS: z.string().min(1),
  SMTP_HOST: z.string().min(1),
  SMTP_PORT: z.coerce.number().int().min(1).max(65535),
  MAIL_FROM: z.email(),
  LOG_LEVEL: z.enum(["debug", "info", "warn", "error"]).default("info"),
}).superRefine((env, ctx) => {
  const origins = env.TRUSTED_ORIGINS.split(",").map(s => s.trim());
  for (const origin of origins) {
    try {
      const url = new URL(origin);
      if (url.origin !== origin || (env.NODE_ENV === "production" && url.protocol !== "https:")) throw Error();
    } catch { ctx.addIssue({ code: "custom", path: ["TRUSTED_ORIGINS"], message: "Invalid origin" }); }
  }
  if (env.NODE_ENV === "production") {
    for (const key of ["BETTER_AUTH_SECRET", "DATABASE_URL", "SMTP_HOST", "MAIL_FROM"] as const) {
      if (env[key].toLowerCase().includes("replace-with")) {
        ctx.addIssue({ code: "custom", path: [key], message: "Replace development placeholders" });
      }
    }
  }
  if (env.NODE_ENV === "production" &&
      [env.BETTER_AUTH_URL, env.APP_URL].some(v => !v.startsWith("https://"))) {
    ctx.addIssue({ code: "custom", path: ["APP_URL"], message: "HTTPS required" });
  }
});
let cached: z.infer<typeof environmentSchema> | undefined;
export function getEnv() {
  if (!cached) {
    const result = environmentSchema.safeParse(process.env);
    if (!result.success) throw new Error("Invalid server configuration: " +
      [...new Set(result.error.issues.map(i => i.path.join(".")))].join(", "));
    cached = result.data;
  }
  return cached;
}
export function trustedOrigins() { return getEnv().TRUSTED_ORIGINS.split(",").map(s => s.trim()); }
