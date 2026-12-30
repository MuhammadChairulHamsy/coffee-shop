"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { auditService } from "@/services/audit.service";
import { toApiError } from "@/lib/api-error";
import type { ListAuditQuery } from "@/schemas/audit.schema";

export const auditKeys = {
  all: ["audit-logs"] as const,
  list: (params?: ListAuditQuery) =>
    [...auditKeys.all, "list", params ?? {}] as const,
  stats: () => [...auditKeys.all, "stats"] as const,
};

export function useAuditLogs(params?: ListAuditQuery) {
  const query = useQuery({
    queryKey: auditKeys.list(params),
    queryFn: () => auditService.getAll(params),
    staleTime: 60_000,
    placeholderData: keepPreviousData,
  });

  return {
    logs: query.data?.data ?? [],
    meta: query.data?.meta,
    status: {
      isLoading: query.isLoading,
      isFetching: query.isFetching,
      isError: query.isError,
      isSuccess: query.isSuccess,
    },
    error: query.error ? toApiError(query.error) : null,
    refetch: query.refetch,
  };
}

export function useAuditStats() {
  const query = useQuery({
    queryKey: auditKeys.stats(),
    queryFn: () => auditService.getStats(),
    staleTime: 60_000,
  });

  return {
    stats: query.data,
    status: {
      isLoading: query.isLoading,
      isFetching: query.isFetching,
      isError: query.isError,
      isSuccess: query.isSuccess,
    },
    error: query.error ? toApiError(query.error) : null,
    refetch: query.refetch,
  };
}
