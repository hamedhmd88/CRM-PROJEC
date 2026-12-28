import { describe, expect, it } from "vitest";
import { environmentSchema } from "../../src/config/env";
const base = {
  NODE_ENV: "production", DATABASE_URL: "postgresql://test@localhost:5432/crm_prod",
  BETTER_AUTH_SECRET: "a".repeat(48), BETTER_AUTH_URL: "https://crm.example.test",
  APP_URL: "https://crm.example.test", TRUSTED_ORIGINS: "https://crm.example.test",
  SMTP_HOST: "smtp.example.test", SMTP_PORT: "587", MAIL_FROM: "crm@example.test", LOG_LEVEL: "info",
};
describe("server configuration", () => {
  it("accepts explicit secure production configuration", () => {
    expect(environmentSchema.safeParse(base).success).toBe(true);
  });
  it("rejects development placeholders and insecure production origins", () => {
    expect(environmentSchema.safeParse({ ...base, BETTER_AUTH_SECRET: "replace-with-at-least-32-random-characters" }).success).toBe(false);
    expect(environmentSchema.safeParse({ ...base, TRUSTED_ORIGINS: "http://localhost:3000" }).success).toBe(false);
    expect(environmentSchema.safeParse({ ...base, APP_URL: "http://localhost:3000" }).success).toBe(false);
  });
  it("rejects invalid SMTP and missing secrets", () => {
    expect(environmentSchema.safeParse({ ...base, SMTP_PORT: "70000" }).success).toBe(false);
    expect(environmentSchema.safeParse({ ...base, BETTER_AUTH_SECRET: "" }).success).toBe(false);
  });
});
