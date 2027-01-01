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

export const createOrderItemFormSchema = z.object({
  productName: z.string().min(1, "Nama produk wajib diisi"),
  variant: z.string().optional(),
  weight: z.string().optional(),
  grind: z.string().optional(),
  quantity: z.number().int().min(1, "Minimal 1"),
  price: z.number().int().min(0, "Harga tidak valid"),
});

export const createOrderFormSchema = z.object({
  orderNumber: z.string().min(1, "Nomor order wajib diisi"),
  customerName: z.string().min(2, "Nama minimal 2 karakter"),
  customerPhone: z.string().min(6, "Nomor telepon tidak valid"),
  customerEmail: z
    .string()
    .trim()
    .optional()
    .refine((val) => !val || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val), {
      message: "Format email tidak valid (contoh: nama@domain.com)",
    }),
  address: z.string().min(5, "Alamat minimal 5 karakter"),
  city: z.string().min(2, "Kota minimal 2 karakter"),
  postalCode: z.string().optional(),
  note: z.string().optional(),
  channel: z.enum(["web", "whatsapp", "b2b", "marketplace"]),
  status: z.enum([
    "pending",
    "confirmed",
    "roasting",
    "shipping",
    "completed",
    "cancelled",
  ]),
  paymentStatus: z.enum(["unpaid", "paid", "refunded"]),
  paymentMethod: z.string().min(1, "Metode bayar wajib diisi"),
  courier: z.string().min(1, "Kurir wajib diisi"),
  courierService: z.string().optional(),
  shippingCost: z.number().int().min(0),
  discount: z.number().int().min(0),
  items: z.array(createOrderItemFormSchema).min(1, "Minimal 1 item"),
});

export type CreateOrderFormValues = z.infer<typeof createOrderFormSchema>;
