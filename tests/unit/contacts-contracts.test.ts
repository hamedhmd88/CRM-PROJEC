import { describe, expect, it } from "vitest";
import { contactCreate, contactList, contactNameKey, contactPatch, contactPhoneKey } from "../../src/shared/contracts/contacts";

describe("Contacts contracts", () => {
  it("accepts a name without optional channels and rejects invalid input", () => {
    expect(contactCreate.safeParse({ displayName: "  سارا احمدی  " }).success).toBe(true);
    expect(contactCreate.safeParse({ displayName: " " }).success).toBe(false);
    expect(contactCreate.safeParse({ displayName: "A", email: "invalid" }).success).toBe(false);
    expect(contactCreate.safeParse({ displayName: "A", organizationId: "other" }).success).toBe(false);
  });
  it("requires a version and a real change for updates", () => {
    expect(contactPatch.safeParse({ expectedVersion: 1 }).success).toBe(false);
    expect(contactPatch.safeParse({ expectedVersion: 1, email: null }).success).toBe(true);
    expect(contactPatch.safeParse({ displayName: "A" }).success).toBe(false);
  });
  it("normalizes matching keys while preserving display input", () => {
    expect(contactNameKey(" علي  كريمي ")).toBe("علی کریمی");
    expect(contactPhoneKey("۰۹۱۲-۱۲۳-۴۵۶۷")).toBe("09121234567");
    expect(contactList.safeParse({ limit: "101" }).success).toBe(false);
    expect(contactList.safeParse({ sort: "ownerId" }).success).toBe(false);
  });
});
