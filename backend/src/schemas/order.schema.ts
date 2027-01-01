import { z } from "zod";

export const orderIdParamsSchema = z.object({
  id: z.string().min(1, "ID order wajib diisi"),
});

export type OrderIdParams = z.infer<typeof orderIdParamsSchema>;

export const orderStatusEnum = z.enum([
  "pending",
  "confirmed",
  "roasting",
  "shipping",
  "completed",
  "cancelled",
]);
export const paymentStatusEnum = z.enum(["unpaid", "paid", "refunded"]);
export const orderChannelEnum = z.enum([
  "web",
  "whatsapp",
  "b2b",
  "marketplace",
]);

export const listOrdersQuerySchema = z.object({
  page: z.coerce.number().int().min(1).optional(),
  limit: z.coerce.number().int().min(1).max(100).optional(),
  search: z.string().trim().optional(),
  status: orderStatusEnum.optional(),
  courier: z.string().trim().optional(),
  range: z.enum(["24h", "7d", "30d", "all"]).optional(),
});

export type ListOrdersQuery = z.infer<typeof listOrdersQuerySchema>;

export const createOrderItemSchema = z.object({
  productName: z.string().min(1),
  variant: z.string().trim().optional().nullable(),
  weight: z.string().trim().optional().nullable(),
  grind: z.string().trim().optional().nullable(),
  quantity: z.coerce.number().int().min(1),
  price: z.coerce.number().int().min(0),
});

export const createOrderBodySchema = z.object({
  orderNumber: z.string().trim().min(1, "Nomor order wajib diisi"),
  customerName: z.string().trim().min(2, "Nama pelanggan minimal 2 karakter"),
  customerPhone: z.string().trim().min(6, "Nomor telepon tidak valid"),
  customerEmail: z
    .string()
    .trim()
    .optional()
    .refine((val) => !val || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val), {
      message: "Format email tidak valid (contoh: nama@domain.com)",
    }),
  address: z.string().trim().min(5, "Alamat minimal 5 karakter"),
  city: z.string().trim().min(2, "Kota minimal 2 karakter"),
  postalCode: z.string().trim().optional().nullable(),
  note: z.string().trim().optional().nullable(),
  channel: z.enum(["web", "whatsapp", "b2b", "marketplace"]).default("web"),
  status: z
    .enum([
      "pending",
      "confirmed",
      "roasting",
      "shipping",
      "completed",
      "cancelled",
    ])
    .default("pending"),
  paymentStatus: z.enum(["unpaid", "paid", "refunded"]).default("unpaid"),
  paymentMethod: z.string().trim().min(1, "Metode bayar wajib diisi"),
  courier: z.string().trim().min(1, "Kurir wajib diisi"),
  courierService: z.string().trim().optional().nullable(),
  trackingNumber: z.string().trim().optional().nullable(),
  shippingCost: z.coerce.number().int().min(0).default(0),
  discount: z.coerce.number().int().min(0).default(0),
  items: z.array(createOrderItemSchema).min(1, "Minimal 1 item"),
});

export type CreateOrderBody = z.infer<typeof createOrderBodySchema>;
