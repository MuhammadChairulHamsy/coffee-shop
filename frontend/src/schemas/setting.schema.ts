import { z } from "zod";

/* ---------- Enums ---------- */

export const timezoneEnum = z.enum(["wib", "wita", "wit"]);
export const currencyEnum = z.enum(["idr", "usd"]);
export const courierEnum = z.enum(["jne", "gosend", "jnt", "sicepat"]);
export const paymentGatewayEnum = z.enum(["midtrans", "qris", "xendit"]);

/* ---------- Entity (Response dari Backend) ---------- */

export const storeSettingsSchema = z.object({
  id: z.number(),
  storeName: z.string(),
  tagline: z.string().nullable(),
  logoUrl: z.string().nullable(),
  email: z.string().email(),
  phone: z.string(),
  address: z.string(),
  operationalHours: z.string().nullable(),
  timezone: timezoneEnum,
  currency: currencyEnum,
  taxPercent: z.number(),
  priceFormat: z.string().nullable(),
  onlineStore: z.boolean(),

  // Payment
  paymentGateways: z.array(paymentGatewayEnum),
  allowCod: z.boolean(),
  allowBankTransfer: z.boolean(),

  // Shipping
  activeCouriers: z.array(courierEnum),
  defaultWeightG: z.number(),
  defaultLengthCm: z.number(),
  defaultWidthCm: z.number(),
  pickupCity: z.string(),
  pickupPostalCode: z.string(),
  pickupAddress: z.string(),

  // Notification
  notifyEmailNewOrder: z.boolean(),
  notifyEmailPayment: z.boolean(),
  notifyEmailLowStock: z.boolean(),
  notifyEmailNewReview: z.boolean(),
  notifyPushUrgentOrder: z.boolean(),
  notifyPushLowRating: z.boolean(),
  whatsappNumber: z.string().nullable(),

  // Security
  enforce2FA: z.boolean(),
  sessionTimeoutMinutes: z.number(),
  autoLogoutEnabled: z.boolean(),

  createdAt: z.string(),
  updatedAt: z.string(),
});

export type StoreSettings = z.infer<typeof storeSettingsSchema>;

/* ---------- Form Schema (validasi input) ---------- */

export const storeSettingsFormSchema = z.object({
  // Brand
  storeName: z.string().trim().min(2, "Nama toko minimal 2 karakter").max(100),
  tagline: z.string().trim().max(200).optional().nullable(),
  logoUrl: z
    .string()
    .url("URL logo tidak valid")
    .optional()
    .nullable()
    .or(z.literal("")),
  email: z.string().email("Format email tidak valid"),
  phone: z.string().trim().min(8, "Nomor telepon minimal 8 digit").max(20),

  // Address
  address: z.string().trim().min(10, "Alamat minimal 10 karakter").max(500),
  operationalHours: z.string().trim().max(100).optional().nullable(),
  timezone: timezoneEnum,

  // Currency
  currency: currencyEnum,
  taxPercent: z.coerce.number().int().min(0).max(100),
  priceFormat: z.string().trim().max(50).optional().nullable(),

  // Status
  onlineStore: z.boolean(),

  // Payment
  paymentGateways: z.array(paymentGatewayEnum),
  allowCod: z.boolean(),
  allowBankTransfer: z.boolean(),

  // Shipping
  activeCouriers: z.array(courierEnum),
  defaultWeightG: z.coerce.number().int().positive(),
  defaultLengthCm: z.coerce.number().int().positive(),
  defaultWidthCm: z.coerce.number().int().positive(),
  pickupCity: z.string().trim().min(2, "Kota minimal 2 karakter"),
  pickupPostalCode: z
    .string()
    .trim()
    .min(4, "Kode pos minimal 4 digit")
    .max(10),
  pickupAddress: z.string().trim().min(5, "Alamat pickup minimal 5 karakter"),

  // Notification
  notifyEmailNewOrder: z.boolean(),
  notifyEmailPayment: z.boolean(),
  notifyEmailLowStock: z.boolean(),
  notifyEmailNewReview: z.boolean(),
  notifyPushUrgentOrder: z.boolean(),
  notifyPushLowRating: z.boolean(),
  whatsappNumber: z.string().trim().max(20).optional().nullable(),

  // Security
  enforce2FA: z.boolean(),
  sessionTimeoutMinutes: z.coerce.number().int().min(15).max(720),
  autoLogoutEnabled: z.boolean(),
});

export type StoreSettingsFormValues = z.infer<typeof storeSettingsFormSchema>;
export type StoreSettingsFormInput = z.input<typeof storeSettingsFormSchema>;
export type StoreSettingsFormOutput = z.output<typeof storeSettingsFormSchema>;
