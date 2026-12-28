import "server-only";
import { AppError } from "../errors";
import { passwordAllowed } from "./password-policy.mjs";

export function checkPassword(password: string, email?: string) {
  if (!passwordAllowed(password, email)) {
    throw new AppError("INVALID_INPUT", [{ path: "password", code: "PASSWORD_POLICY" }]);
  }
}
