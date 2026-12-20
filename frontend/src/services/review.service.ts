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

  updateStatus: async (id: number, status: "published" | "hidden"): Promise<void> => {
    await apiClient.patch(`/reviews/${id}/status`, { status });
  },

  reply: async (id: number, replyMessage: string): Promise<void> => {
    await apiClient.patch(`/reviews/${id}/reply`, { replyMessage });
  },

  autoModerate: async (threshold = 3): Promise<{ hiddenCount: number }> => {
    const { data } = await apiClient.post("/reviews/auto-moderate", { threshold });
    return data.data;
  },

  delete: async (id: number): Promise<void> => {
    await apiClient.delete(`/reviews/${id}`);
  },

  deleteMany: async (ids: number[]): Promise<void> => {
    await apiClient.delete("/reviews/bulk", { data: { ids } });
  },

  exportReviews: async (): Promise<Blob> => {
    const response = await apiClient.get("/reviews/export", {
      responseType: "blob",
    });
    return response.data;
  },
};