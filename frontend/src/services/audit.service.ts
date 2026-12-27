import { apiClient } from "@/utils/api";
import { AuditLogEntry } from "@/types/audit";

export const auditService = {
  list: async (params?: { entity?: string; limit?: number }) => {
    const { data } = await apiClient.get("/audit-logs", { params });
    return data.data as AuditLogEntry[];
  },
};
