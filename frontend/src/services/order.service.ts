import { apiClient } from "@/utils/api";
import {
  paginatedOrdersSchema,
  orderStatsSchema,
  orderSchema,
  type PaginatedOrders,
  type OrderStats,
  type ListOrdersQuery,
  type Order,
} from "@/schemas/order.schema";

export const orderService = {
  getAll: async (params?: ListOrdersQuery): Promise<PaginatedOrders> => {
    const { data } = await apiClient.get("/orders", { params });
    return paginatedOrdersSchema.parse(data);
  },
  getStats: async (): Promise<OrderStats> => {
    const { data } = await apiClient.get("/orders/stats");
    return orderStatsSchema.parse(data.data);
  },
  getById: async (id: string): Promise<Order> => {
    const { data } = await apiClient.get(`/orders/${id}`);
    return orderSchema.parse(data.data);
  },
  updateStatus: async (
    id: string,
    payload: { status: string; paymentStatus?: string; trackingNumber?: string },
  ) => {
    const { data } = await apiClient.patch(`/orders/${id}/status`, payload);
    return data.data;
  },
};