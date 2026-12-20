import { z } from "zod";

/* ---------- Enum ---------- */

export const reviewStatusEnum = z.enum(["published", "hidden"]);
export type ReviewStatus = z.infer<typeof reviewStatusEnum>;

export const reviewSortEnum = z.enum([
  "newest",
  "oldest",
  "rating-desc",
  "rating-asc",
]);

/* ---------- Query ---------- */

export const listReviewsQuerySchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
  search: z.string().trim().optional(),
  status: reviewStatusEnum.optional(),
  rating: z.coerce.number().int().min(1).max(5).optional(),
  sort: reviewSortEnum.optional().default("newest"),
});

export type ListReviewsQuery = z.infer<typeof listReviewsQuerySchema>;

/* ---------- Params ---------- */

export const reviewIdParamSchema = z.object({
  id: z.coerce.number().int().positive(),
});

/* ---------- Body ---------- */

export const updateReviewStatusSchema = z.object({
  status: reviewStatusEnum,
});

export type UpdateReviewStatusBody = z.infer<typeof updateReviewStatusSchema>;

export const replyReviewSchema = z.object({
  replyMessage: z.string().trim().min(1, "Balasan tidak boleh kosong").max(1000),
});
export type ReplyReviewBody = z.infer<typeof replyReviewSchema>;