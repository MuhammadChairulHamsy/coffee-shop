import { z } from "zod";

export const categorySortEnum = z.enum([
  "all",
  "most-products",
  "least-products",
  "name-asc",
]);

export type CategorySort = z.infer<typeof categorySortEnum>;

export const ListCategoriesQuerySchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
  search: z.string().trim().optional(),
  sort: categorySortEnum.optional().default("all"),
})

export type ListCategoriessQuery = z.infer<typeof ListCategoriesQuerySchema>;

export const categoryStatsSchema = z.object({
  id: z.number(),
  name: z.string(),
  description: z.string().nullable(),
  productCount: z.number(),
  totalValue: z.number(),
  status: z.enum(["active", "empty"]),
  lastUpdated: z.string(),
});

export type CategoryStats = z.infer<typeof categoryStatsSchema>;

export const paginatedCategoriesSchema = z.object({
  data: z.array(categoryStatsSchema),
  meta: z
    .object({
      page: z.number(),
      limit: z.number(),
      total: z.number(),
      totalPages: z.number(),
    })
    .optional(),
});
export type PaginatedCategories = z.infer<typeof paginatedCategoriesSchema>;

export const categoryFormSchema = z.object({
  name: z.string().trim().min(2, "Nama minimal 2 karakter").max(50),
  description: z.string().trim().max(200).optional().nullable(),
});

export type CategoryFormValues = z.infer<typeof categoryFormSchema>;
