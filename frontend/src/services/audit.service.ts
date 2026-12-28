import { apiClient } from "@/utils/api";
import type { AuditLogEntry, AuditStats, ListAuditParams } from "@/types/audit";


export type ListAuditResponse = {
  data: AuditLogEntry[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
  stats?: Partial<AuditStats>;
};

export const auditService = {
  list: async (params?: ListAuditParams): Promise<ListAuditResponse> => {
    const { data } = await apiClient.get("/audit-logs", { params });
    return {
      data: Array.isArray(data?.data) ? data.data : [],
      meta: data?.meta ?? { page: 1, limit: 10, total: 0, totalPages: 1 },
      stats: data?.stats,
    };
  },
};