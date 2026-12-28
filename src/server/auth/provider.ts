import "server-only";
import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { getEnv, trustedOrigins } from "../../config/env";
import { getDb } from "../db";
import { sendSecurityEmail } from "../mail";
import { log } from "../log";

function createAuth() {
  const env = getEnv();
  return betterAuth({
    database: prismaAdapter(getDb(), { provider: "postgresql" }),
    logger: { disabled: true },
    secret: env.BETTER_AUTH_SECRET,
    baseURL: env.BETTER_AUTH_URL,
    trustedOrigins: trustedOrigins(),
    emailAndPassword: {
      enabled: true, disableSignUp: true, minPasswordLength: 15, maxPasswordLength: 128,
      autoSignIn: false, resetPasswordTokenExpiresIn: 1800,
      revokeSessionsOnPasswordReset: true,
      sendResetPassword: async ({ user, token }) => {
        const active = await getDb().crmUser.findFirst({ where: { authUserId: user.id, status: "ACTIVE" } });
        if (active) {
          const link = new URL("/reset-password", env.APP_URL);
          link.hash = new URLSearchParams({ token }).toString();
          try {
            await sendSecurityEmail(user.email, "CRM password reset", `Reset your password: ${link.toString()}\nThis link expires in 30 minutes.`);
          } catch {
            log("error", "mail.delivery_failed", { operation: "password_reset" });
          }
        }
      },
    },
    session: { expiresIn: 43200, disableSessionRefresh: true, cookieCache: { enabled: false } },
    rateLimit: { enabled: true, storage: "database" },
    databaseHooks: {
      session: { create: { before: async session => {
        const active = await getDb().crmUser.findFirst({ where: { authUserId: session.userId, status: "ACTIVE" } });
        return active ? { data: session } : false;
      } } },
    },
  });
}
let auth: ReturnType<typeof createAuth> | undefined;
export function getAuth() { return auth ??= createAuth(); }
