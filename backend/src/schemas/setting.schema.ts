import { z } from "zod";

export const timezoneEnum = z.enum(["wib", "wita", "wit"]);
export const currencyEnum = z.enum(["idr", "usd"]);
export const courierEnum = z.enum(["jne", "gosend", "jnt", "sicepat"]);
export const paymentGatewayEnum = z.enum(["midtrans", "qris", "xendit"]);

export const updateSettingsBodySchema = z.object({
  // Brand
  storeName: z.string().trim().min(2).max(100).optional(),
  tagline: z.string().trim().max(200).optional().nullable(),
  logoUrl: z
    .string()
    .url("URL logo tidak valid")
    .optional()
    .nullable()
    .or(z.literal("")),
  email: z.string().email().optional(),
  phone: z.string().trim().min(8).max(20).optional(),

  // Address
  address: z.string().trim().min(10).max(500).optional(),
  operationalHours: z.string().trim().max(100).optional().nullable(),
  timezone: timezoneEnum.optional(),

  // Currency
  currency: currencyEnum.optional(),
  taxPercent: z.coerce.number().int().min(0).max(100).optional(),
  priceFormat: z.string().trim().max(50).optional().nullable(),

  // Status
  onlineStore: z.boolean().optional(),

  // Payment
  paymentGateways: z.array(paymentGatewayEnum).optional(),
  allowCod: z.boolean().optional(),
  allowBankTransfer: z.boolean().optional(),

  // Shipping
  activeCouriers: z.array(courierEnum).optional(),
  defaultWeightG: z.coerce.number().int().positive().optional(),
  defaultLengthCm: z.coerce.number().int().positive().optional(),
  defaultWidthCm: z.coerce.number().int().positive().optional(),
  pickupCity: z.string().trim().min(2).optional(),
  pickupPostalCode: z.string().trim().min(4).max(10).optional(),
  pickupAddress: z.string().trim().min(5).optional(),

  // Notification
  notifyEmailNewOrder: z.boolean().optional(),
  notifyEmailPayment: z.boolean().optional(),
  notifyEmailLowStock: z.boolean().optional(),
  notifyEmailNewReview: z.boolean().optional(),
  notifyPushUrgentOrder: z.boolean().optional(),
  notifyPushLowRating: z.boolean().optional(),
  whatsappNumber: z.string().trim().max(20).optional().nullable(),

  // Security
  twoFactorEnabled: z.boolean().optional(),
  sessionTimeoutMinutes: z.coerce.number().int().min(15).max(720).optional(),
  autoLogoutEnabled: z.boolean().optional(),
});

export type UpdateSettingsBody = z.infer<typeof updateSettingsBodySchema>;