import { z } from "zod";

export const reviewStatusEnum = z.enum(["published", "hidden"]);
export type ReviewStatus = z.infer<typeof reviewStatusEnum>;

export const reviewSchema = z.object({
  id: z.number(),
  customerName: z.string(),
  customerEmail: z.string().email(),
  customerLocation: z.string().nullable().optional(),
  productName: z.string(),
  productVariant: z.string().nullable().optional(),
  productWeight: z.string().nullable().optional(),
  rating: z.number().int().min(1).max(5),
  comment: z.string(),
  status: reviewStatusEnum,
  isReplied: z.boolean(),
  replyMessage: z.string().nullable().optional(),
  repliedAt: z.string().nullable().optional(),
  createdAt: z.string(),
});

export type Review = z.infer<typeof reviewSchema>;

export const paginatedReviewsSchema = z.object({
  data: z.array(reviewSchema),
  meta: z.object({
    page: z.number(),
    limit: z.number(),
    total: z.number(),
    totalPages: z.number(),
  }),
});

export type PaginatedReviews = z.infer<typeof paginatedReviewsSchema>;

export const listReviewsQuerySchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
  search: z.string().trim().optional(),
  status: reviewStatusEnum.optional(),
  rating: z.coerce.number().int().min(1).max(5).optional(),
  sort: z.enum(["rating-desc", "rating-asc", "newest", "oldest"]).optional(),
});
export type ListReviewsQuery = z.infer<typeof listReviewsQuerySchema>;

export const reviewStatsSchema = z.object({
  averageRating: z.number(),
  totalReviews: z.number(),
  pendingReplies: z.number(),
});
export type ReviewStats = z.infer<typeof reviewStatsSchema>;

export const replyReviewBodySchema = z.object({
  replyMessage: z.string().trim().min(1, "Balasan tidak boleh kosong").max(1000),
});
export type ReplyReviewBody = z.infer<typeof replyReviewBodySchema>;