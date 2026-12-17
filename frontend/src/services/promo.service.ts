import {
  ListPromosQuery,
  PaginatedPromos,
  paginatedPromosSchema,
  PromoStats,
  promoStatsSchema,
} from "@/schemas/promo.schema";
import { apiClient } from "@/utils/api";

export const promoService = {
  getAll: async (params?: ListPromosQuery): Promise<PaginatedPromos> => {
   const { data } = await apiClient.get("/promos", { params });
    return paginatedPromosSchema.parse(data);
  },
  getStats: async (): Promise<PromoStats> => {
    const { data } = await apiClient.get("/promos/stats");
    return promoStatsSchema.parse(data.data);
  },
  create: async (payload: any) => {
    const { data } = await apiClient.post("/promos", payload);
    return data.data;
  },
  update: async (id: number, payload: any) => {
    const { data } = await apiClient.patch(`/promos/${id}`, payload);
    return data.data;
  },
  delete: async (id: number) => {
    await apiClient.delete(`/promos/${id}`);
  },
   deleteMany: async (ids: number[]): Promise<void> => {
    await apiClient.delete("/promos/bulk", {
      data: { ids },
    });
  },
    exportPromos: async (): Promise<Blob> => {
    const  response = await apiClient.get("/promos/export", {
      responseType: "blob",
    });
    return response.data;
  },
};
