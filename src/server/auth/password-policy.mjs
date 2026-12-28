import { createHash } from "node:crypto";
import hashes from "./common-password-hashes.json" with { type: "json" };

const blocked = new Set(hashes);
const local = new Set(["passwordpassword", "password123456789", "123456789012345", "qwertyuiopasdfgh", "letmeinletmeinletmein"]);
export function passwordAllowed(password, email = "") {
  const length = Array.from(password).length;
  const lower = password.toLowerCase();
  const localPart = email.toLowerCase().split("@")[0];
  return length >= 15 && length <= 128 && !local.has(lower) &&
    !(localPart.length >= 4 && lower.includes(localPart)) &&
    !blocked.has(createHash("sha256").update(lower).digest("hex"));
}
