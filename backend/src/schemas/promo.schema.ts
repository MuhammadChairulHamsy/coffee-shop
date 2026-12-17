import { z } from "zod";

export const promoStatusEnum = z.enum(["all", "active", "terjadwal", "berakhir"]);

export const listPromosQuerySchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
  search: z.string().trim().optional(),
  status: promoStatusEnum.optional().optional(),
  type: z.enum(["all", "PERCENTAGE", "FIXED"]).optional(),
});

export type ListPromosQuery = z.infer<typeof listPromosQuerySchema>;

export const createPromoBodySchema = z.object({
  code: z.string().trim().min(3).max(50).toUpperCase(),
  name: z.string().trim().min(3).max(200),
  type: z.enum(["PERCENTAGE", "FIXED"]),
  value: z.coerce.number().int().positive(),
  minSpend: z.coerce.number().int().min(0).default(0),
  usageLimit: z.coerce.number().int().min(0).default(0),
  startDate: z.string().datetime(),
  endDate: z.string().datetime(),
  isActive: z.boolean().default(true),
});

export type CreatePromoBody = z.infer<typeof createPromoBodySchema>;

export const updatePromoBodySchema = createPromoBodySchema.partial();
export type UpdatePromoBody = z.infer<typeof updatePromoBodySchema>;

export const promoIdParamSchema = z.object({
  id: z.coerce.number().int().positive(),
});
