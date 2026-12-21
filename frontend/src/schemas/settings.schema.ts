import { z } from "zod";

export const storeSettingsSchema = z.object({
  id: z.number(),
  storeName: z.string(),
  tagline: z.string().nullable(),
  logoUrl: z.string().nullable(),
  email: z.string().email(),
  phone: z.string(),
  address: z.string(),
  operationalHours: z.string().nullable(),
  timezone: z.enum(["wib", "wita", "wit"]),
  currency: z.enum(["idr", "usd"]),
  taxPercent: z.number(),
  priceFormat: z.string().nullable(),
  onlineStore: z.boolean(),
  createdAt: z.string(),
  updatedAt: z.string(),
});

export type StoreSettings = z.infer<typeof storeSettingsSchema>;

export const storeSettingsFormSchema = storeSettingsSchema.partial().omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type StoreSettingsFormValues = z.infer<typeof storeSettingsFormSchema>;

export type Integration = {
  name: string;
  sub: string;
  active: boolean;
};
