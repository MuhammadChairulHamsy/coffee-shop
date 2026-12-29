import { apiClient } from "@/utils/api";
import {
  paginatedAuditLogsSchema,
  auditStatsSchema,
  type PaginatedAuditLogs,
  type AuditStats,
  type ListAuditQuery,
} from "@/schemas/audit.schema";

export const auditService = {
  getAll: async (params?: ListAuditQuery): Promise<PaginatedAuditLogs> => {
    const { data } = await apiClient.get("/audit-logs", { params });
    return paginatedAuditLogsSchema.parse(data);
  },

  getStats: async (): Promise<AuditStats> => {
    const { data } = await apiClient.get("/audit-logs/stats");
    return auditStatsSchema.parse(data.data);
  },
};