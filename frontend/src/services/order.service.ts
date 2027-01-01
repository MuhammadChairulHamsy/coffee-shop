import { apiClient } from "@/utils/api";
import {
  paginatedOrdersSchema,
  orderStatsSchema,
  orderSchema,
  type PaginatedOrders,
  type OrderStats,
  type ListOrdersQuery,
  type Order,
  CreateOrderFormValues,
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
  create: async (payload: CreateOrderFormValues) => {
    const { data } = await apiClient.post("/orders", payload);
    return orderSchema.parse(data.data);
  },
  updateStatus: async (
    id: string,
    payload: {
      status: string;
      paymentStatus?: string;
      trackingNumber?: string;
    },
  ) => {
    const { data } = await apiClient.patch(`/orders/${id}/status`, payload);
    return data.data;
  },

  printLabels: async (params?: {
    status?: string;
    search?: string;
    range?: string;
    courier?: string;
  }) => {
    const { data } = await apiClient.get("/orders/labels", {
      params,
      responseType: "blob",
    });
    const blobUrl = URL.createObjectURL(
      new Blob([data], { type: "text/html" }),
    );
    window.open(blobUrl, "_blank");
    setTimeout(() => URL.revokeObjectURL(blobUrl), 60_000);
  },
  exportOrders: async (params?: {
    status?: string;
    search?: string;
    range?: string;
    courier?: string;
  }): Promise<Blob> => {
    const response = await apiClient.get("/orders/export", {
      params,
      responseType: "blob",
    });
    return response.data;
  },
};
