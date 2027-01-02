"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { dashboardService } from "@/services/dashboard.service";
import { toApiError } from "@/lib/api-error";
import type { DashboardRange } from "@/schemas/dashboard.schema";

export const dashboardKeys = {
  all: ["dashboard"] as const,
  overview: (range: DashboardRange) => [...dashboardKeys.all, range] as const,
};

export function useDashboardOverview(range: DashboardRange = "7d") {
  const query = useQuery({
    queryKey: dashboardKeys.overview(range),
    queryFn: () => dashboardService.getOverview(range),
    staleTime: 60_000,
    placeholderData: keepPreviousData,
  });

  return {
    overview: query.data,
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