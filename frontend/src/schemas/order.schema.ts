import { z } from "zod";

export const orderItemSchema = z.object({
  id: z.string(),
  productName: z.string(),
  variant: z.string().nullable().optional(),
  weight: z.string().nullable().optional(),
  grind: z.string().nullable().optional(),
  quantity: z.number(),
  price: z.number(),
});

export const orderSchema = z.object({
  id: z.string(),
  orderNumber: z.string(),
  customerName: z.string(),
  customerPhone: z.string(),
  customerEmail: z.string().nullable().optional(),
  address: z.string(),
  city: z.string(),
  postalCode: z.string().nullable().optional(),
  note: z.string().nullable().optional(),
  channel: z.string(),
  status: z.string(),
  paymentStatus: z.string(),
  paymentMethod: z.string(),
  courier: z.string(),
  courierService: z.string().nullable().optional(),
  trackingNumber: z.string().nullable().optional(),
  subtotal: z.number(),
  shippingCost: z.number(),
  discount: z.number(),
  total: z.number(),
  createdAt: z.string(),
  updatedAt: z.string(),
  items: z.array(orderItemSchema),
});

export type Order = z.infer<typeof orderSchema>;

export const paginatedOrdersSchema = z.object({
  data: z.array(orderSchema),
  meta: z.object({
    page: z.number(),
    limit: z.number(),
    total: z.number(),
    totalPages: z.number(),
  }),
});

export type PaginatedOrders = z.infer<typeof paginatedOrdersSchema>;

export const orderStatsSchema = z.object({
  todayRevenue: z.number(),
  todayOrders: z.number(),
  shippingBatches: z.number(),
  pendingOrders: z.number(),
});

export type OrderStats = z.infer<typeof orderStatsSchema>;

export type ListOrdersQuery = {
  page?: number;
  limit?: number;
  search?: string;
  status?: string;
  courier?: string;
  range?: "24h" | "7d" | "30d" | "all";
};

