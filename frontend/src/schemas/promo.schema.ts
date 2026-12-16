import { z } from "zod";

export const promoStatusEnum = z.enum(["all", "active", "scheduled", "end"]);

export type PromoStatus = z.infer<typeof promoStatusEnum>;

export const promoSchema = z.object({
  id: z.number(),
  code: z.string(),
  name: z.string(),
  type: z.enum(["PERCENTAGE", "FIXED"]),
  value: z.number(),
  minSpend: z.number(),
  usageLimit: z.number(),
  usedCount: z.number(),
  startDate: z.string(),
  endDate: z.string(),
  isActive: z.boolean(),
  createdAt: z.string(),
  updatedAt: z.string(),
});

export type Promo = z.infer<typeof promoSchema>;

export const promoStatsSchema = z.object({
  activePromos: z.number(),
  totalUsage: z.number(),
  totalDiscount: z.number(),
});

export type PromoStats = z.infer<typeof promoStatsSchema>;

export const promoFormSchema = z.object({
  code: z
    .string()
    .trim()
    .min(3, "Kode minimal 3 karakter")
    .max(50)
    .toUpperCase(),
  name: z.string().trim().min(3, "Nama minimal 3 karakter").max(200),
  type: z.enum(["PERCENTAGE", "FIXED"]),
  value: z.coerce.number().int().positive("Nilai harus lebih dari 0"),
  minSpend: z.coerce.number().int().min(0).default(0),
  usageLimit: z.coerce.number().int().min(0).default(0),
  startDate: z.string().min(1, "Tanggal mulai wajib diisi"),
  endDate: z.string().min(1, "Tanggal selesai wajib diisi"),
  isActive: z.boolean().default(true),
});

export type PromoFormInput = z.input<typeof promoFormSchema>;
export type PromoFormOutput = z.output<typeof promoFormSchema>;

export const listPromosQuerySchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
  search: z.string().trim().optional(),
  status: z.enum(["all", "active", "scheduled", "end"]).optional().optional(),
  type: z.enum(["all", "PERCENTAGE", "FIXED"]).optional(),
});

export type ListPromosQuery = z.infer<typeof listPromosQuerySchema>;

export const paginatedPromosSchema = z.object({
  data: z.array(promoSchema),
  meta: z.object({
    page: z.number(),
    limit: z.number(),
    total: z.number(),
    totalPages: z.number(),
  }),
});

export type PaginatedPromos = z.infer<typeof paginatedPromosSchema>;
