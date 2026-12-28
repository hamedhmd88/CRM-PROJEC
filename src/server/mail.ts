import "server-only";
import nodemailer from "nodemailer";
import { getEnv } from "../config/env";

export async function sendSecurityEmail(to: string, subject: string, text: string) {
  const env = getEnv();
  const transport = nodemailer.createTransport({
    host: env.SMTP_HOST, port: env.SMTP_PORT, secure: false, requireTLS: env.NODE_ENV === "production",
    disableFileAccess: true, disableUrlAccess: true,
  });
  await transport.sendMail({ from: env.MAIL_FROM, to, subject, text });
  transport.close();
}
