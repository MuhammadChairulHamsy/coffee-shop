import { z } from "zod";

export const storeSettingsSchema = z.object({
  // Brand
  storeName: z.string().trim().min(2, "Nama toko minimal 2 karakter"),
  tagline: z.string().trim().optional(),
  logoUrl: z.string().url().optional().nullable(),
  email: z.string().email("Format email tidak valid"),
  phone: z.string().trim().min(8, "Nomor telepon minimal 8 digit"),

  // Address
  address: z.string().trim().min(10, "Alamat minimal 10 karakter"),
  operationalHours: z.string().trim().optional(),
  timezone: z.enum(["wib", "wita", "wit"]),

  // Currency & Tax
  currency: z.enum(["idr", "usd"]),
  taxPercent: z.coerce.number().min(0).max(100),
  priceFormat: z.string().optional(),

  // Status
  onlineStore: z.boolean().default(true),
});

export type StoreSettings = z.infer<typeof storeSettingsSchema>;

export const storeSettingsFormSchema = storeSettingsSchema.partial();

export type StoreSettingsFormValues = z.infer<typeof storeSettingsFormSchema>;

export type Integration = {
  name: string;
  sub: string;
  active: boolean;
};