import { Promo, promoSchema, PromoStats, promoStatsSchema } from "@/schemas/promo.schema";
import { apiClient } from "@/utils/api";

export const promoService = {
  getAll: async (): Promise<Promo[]> => {
    const { data } = await apiClient.get("/promos");
   return promoSchema.array().parse(data.data);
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
};