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
