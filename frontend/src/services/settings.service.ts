import { apiClient } from "@/utils/api";
import { storeSettingsSchema, type StoreSettings } from "@/schemas/settings.schema";

export const settingsService = {
  get: async (): Promise<StoreSettings> => {
    const { data } = await apiClient.get("/settings");
    return storeSettingsSchema.parse(data.data);
  },

  update: async (payload: Partial<StoreSettings>): Promise<StoreSettings> => {
    const { data } = await apiClient.patch("/settings", payload);
    return storeSettingsSchema.parse(data.data);
  },
};