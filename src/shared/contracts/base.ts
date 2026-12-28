import { z } from "zod";

export const resourceId = z.string().min(1).max(128);
export const version = z.number().int().positive();
export const pageQuery = z.object({
  limit: z.coerce.number().int().min(1).max(100).default(25),
  cursor: z.string().max(512).optional(),
  sort: z.string().max(64).optional(),
}).strict();
export const problemSchema = z.object({
  type: z.string(), title: z.string(), status: z.number().int(),
  code: z.string(), requestId: z.string(),
  fieldErrors: z.array(z.object({ path: z.string(), code: z.string() })).optional(),
  matches: z.array(z.object({ id: resourceId, displayName: z.string(), match: z.string() })).max(20).optional(),
});
export const sessionProjection = z.object({
  user: z.object({ id: resourceId, name: z.string(), email: z.email() }),
  permissions: z.array(z.string()),
  accessRevision: z.string().optional(),
  expiresAt: z.iso.datetime(),
});
export const roleAssignmentInput = z.object({
  expectedVersion: version, roleIds: z.array(resourceId).max(32).refine(a => new Set(a).size === a.length),
}).strict();
export const invitationInput = z.object({
  email: z.email().max(254), name: z.string().trim().min(1).max(200),
}).strict();
