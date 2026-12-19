import { apiClient } from "@/utils/api";
import {
  paginatedReviewsSchema,
  reviewStatsSchema,
  type PaginatedReviews,
  type ListReviewsQuery,
  type ReviewStats,
} from "@/schemas/review.schema";

export const reviewService = {
  getAll: async (params?: ListReviewsQuery): Promise<PaginatedReviews> => {
    const { data } = await apiClient.get("/reviews", { params });
    return paginatedReviewsSchema.parse(data);
  },

  getStats: async (): Promise<ReviewStats> => {
    const { data } = await apiClient.get("/reviews/stats");
    return reviewStatsSchema.parse(data.data);
  },

  delete: async (id: number): Promise<void> => {
    await apiClient.delete(`/reviews/${id}`);
  },
  exportReviews: async (): Promise<Blob> => {
    const response = await apiClient.get("/reviews/export", {
      responseType: "blob",
    });
    return response.data;
  },
};
