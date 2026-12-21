import { z } from "zod";

export const timezoneEnum = z.enum(["wib", "wita", "wit"]);
export const currencyEnum = z.enum(["idr", "usd"]);

export const updateSettingsBodySchema = z.object({
  storeName: z.string().trim().min(2, "Nama toko minimal 2 karakter").max(100).optional(),
  tagline: z.string().trim().max(200).optional().nullable(),
  logoUrl: z.string().url("URL logo tidak valid").optional().nullable().or(z.literal("")),
  email: z.string().email("Format email tidak valid").optional(),
  phone: z.string().trim().min(8, "Nomor telepon minimal 8 digit").max(20).optional(),
  address: z.string().trim().min(10, "Alamat minimal 10 karakter").max(500).optional(),
  operationalHours: z.string().trim().max(100).optional().nullable(),
  timezone: timezoneEnum.optional(),
  currency: currencyEnum.optional(),
  taxPercent: z.coerce.number().int().min(0, "Pajak minimal 0").max(100, "Pajak maksimal 100").optional(),
  priceFormat: z.string().trim().max(50).optional().nullable(),
  onlineStore: z.boolean().optional(),
});

export type UpdateSettingsBody = z.infer<typeof updateSettingsBodySchema>;