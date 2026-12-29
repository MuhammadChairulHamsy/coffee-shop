"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { auditService } from "@/services/audit.service";
import { ListAuditParams } from "@/types/audit";

export const auditKeys = {
  all: ["audit-logs"] as const,
  list: (params: ListAuditParams) =>
    [...auditKeys.all, "list", params] as const,
};

export function useAuditLogs(params: ListAuditParams) {
  const query = useQuery({
    queryKey: auditKeys.list(params),
    queryFn: () => auditService.list(params),
    placeholderData: keepPreviousData,
    staleTime: 30_000,
  });

  return {
    logs: Array.isArray(query.data?.data) ? query.data.data : [],
    meta: query.data?.meta,
    stats: query.data?.stats,
    isLoading: query.isLoading,
    isFetching: query.isFetching,
    isError: query.isError,
    error: query.error ? { message: (query.error as Error).message } : null,
    refetch: query.refetch,
  };
}
