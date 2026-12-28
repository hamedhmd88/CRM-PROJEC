import { z } from "zod";
import { pageQuery, resourceId, version } from "./base";

const text = (max: number) => z.string().trim().min(1).max(max);
const nullableText = (max: number) => text(max).nullable().optional();
export const contactFields = z.object({
  displayName: text(200),
  email: z.email().max(254).nullable().optional(),
  phone: nullableText(40),
  country: nullableText(100),
  city: nullableText(100),
});
export const contactCreate = contactFields.extend({
  ownerId: resourceId.optional(), assignedUserId: resourceId.nullable().optional(),
  teamId: resourceId.nullable().optional(), companyId: resourceId.optional(),
  duplicateReason: text(500).optional(),
}).strict();
export const contactPatch = contactFields.partial().extend({
  expectedVersion: version, duplicateReason: text(500).optional(),
}).strict().refine(v => Object.keys(v).some(k => !["expectedVersion", "duplicateReason"].includes(k)), "Changes required");
export const contactCommand = z.object({ expectedVersion: version }).strict();
export const contactOwner = contactCommand.extend({ ownerId: resourceId, teamId: resourceId.nullable().optional(), reason: text(500) }).strict();
export const contactAssignment = contactCommand.extend({ assignedUserId: resourceId.nullable(), reason: text(500) }).strict();
export const contactCompany = contactCommand.extend({ companyId: resourceId.nullable(), reason: text(500) }).strict();
export const contactNote = contactCommand.extend({ body: text(4000), noteId: resourceId.optional() }).strict();
export const contactBulk = z.object({
  action: z.enum(["archive", "restore"]),
  items: z.array(z.object({ id: resourceId, expectedVersion: version }).strict()).min(1).max(50)
    .refine(items => new Set(items.map(i => i.id)).size === items.length),
}).strict();
export const contactList = pageQuery.extend({
  search: z.string().trim().max(200).optional(), state: z.enum(["ACTIVE", "ARCHIVED", "ALL"]).default("ACTIVE"),
  ownerId: resourceId.optional(), assignedUserId: resourceId.optional(), teamId: resourceId.optional(),
  country: z.string().trim().max(100).optional(),
  sort: z.enum(["name", "-name", "createdAt", "-createdAt", "updatedAt", "-updatedAt"]).default("name"),
}).strict();
export type ContactCreate = z.infer<typeof contactCreate>;
export type ContactPatch = z.infer<typeof contactPatch>;
export type ContactList = z.infer<typeof contactList>;

// Search keys are independent of display text and preserve Persian spelling in the UI.
export function contactNameKey(value: string) {
  return value.normalize("NFKC").toLowerCase().replace(/ي|ى/g, "ی").replace(/ك/g, "ک").replace(/[\s\u200c]+/g, " ").trim();
}
export function contactPhoneKey(value?: string | null) {
  if (!value) return null;
  const digits = value.replace(/[۰-۹]/g, c => String(c.charCodeAt(0) - 0x06f0))
    .replace(/[٠-٩]/g, c => String(c.charCodeAt(0) - 0x0660)).replace(/\D/g, "");
  return digits || null;
}
