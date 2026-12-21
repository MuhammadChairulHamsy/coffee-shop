import { z } from "zod";

export const timezoneEnum = z.enum(["wib", "wita", "wit"]);
export const currencyEnum = z.enum(["idr", "usd"]);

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
  createdAt: z.string(),
  updatedAt: z.string(),
});

export type StoreSettings = z.infer<typeof storeSettingsSchema>;

/** Schema untuk form (tanpa field readonly) */
export const storeSettingsFormSchema = z.object({
  storeName: z.string().trim().min(2, "Nama toko minimal 2 karakter").max(100),
  tagline: z.string().trim().max(200).optional().nullable(),
  logoUrl: z.string().url("URL logo tidak valid").optional().nullable().or(z.literal("")),
  email: z.string().email("Format email tidak valid"),
  phone: z.string().trim().min(8, "Nomor telepon minimal 8 digit").max(20),
  address: z.string().trim().min(10, "Alamat minimal 10 karakter").max(500),
  operationalHours: z.string().trim().max(100).optional().nullable(),
  timezone: timezoneEnum,
  currency: currencyEnum,
  taxPercent: z.coerce.number().int().min(0).max(100),
  priceFormat: z.string().trim().max(50).optional().nullable(),
  onlineStore: z.boolean(),
});

export type StoreSettingsFormValues = z.infer<typeof storeSettingsFormSchema>;
export type StoreSettingsFormInput = z.input<typeof storeSettingsFormSchema>;
export type StoreSettingsFormOutput = z.output<typeof storeSettingsFormSchema>;