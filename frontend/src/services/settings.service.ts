import { apiClient } from "@/utils/api";
import { storeSettingsSchema, type StoreSettings } from "@/schemas/settings.schema";

export const settingsService = {
  get: async (): Promise<StoreSettings> => {
    // TODO: GET /settings dari backend
    // const { data } = await apiClient.get("/settings");
    // return storeSettingsSchema.parse(data.data);
    
    // Dummy fallback sementara
    return {
      storeName: "Coffesy Roastery",
      tagline: "Artisanal Specialty Coffee & Micro-lot",
      logoUrl: null,
      email: "hello@coffesy.id",
      phone: "+62 812-3456-7890",
      address: "Jl. Kemang Raya No. 45, Jakarta Selatan",
      operationalHours: "Senin - Minggu, 08:00 - 20:00 WIB",
      timezone: "wib",
      currency: "idr",
      taxPercent: 11,
      priceFormat: "Rp 150.000",
      onlineStore: true,
    };
  },

  update: async (payload: Partial<StoreSettings>): Promise<StoreSettings> => {
    // TODO: PATCH /settings
    // const { data } = await apiClient.patch("/settings", payload);
    // return storeSettingsSchema.parse(data.data);
    return payload as StoreSettings;
  },
};