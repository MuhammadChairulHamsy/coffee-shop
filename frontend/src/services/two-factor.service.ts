import { apiClient } from "@/utils/api";

export const twoFactorService = {
  regenerateBackupCodes: async (password: string) => {
    const { data } = await apiClient.post("/2fa/backup-codes/regenerate", {
      password,
    });
    return data.data as { backupCodes: string[] };
  },
};