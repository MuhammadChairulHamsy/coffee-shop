"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { orderService } from "@/services/order.service";
import { toApiError } from "@/lib/api-error";
import type { ListOrdersQuery } from "@/schemas/order.schema";

export const orderKeys = {
  all: ["orders"] as const,
  list: (params?: ListOrdersQuery) =>
    [...orderKeys.all, "list", params ?? {}] as const,
  stats: () => [...orderKeys.all, "stats"] as const,
};

export function useOrders(params?: ListOrdersQuery) {
  const query = useQuery({
    queryKey: orderKeys.list(params),
    queryFn: () => orderService.getAll(params),
    staleTime: 60_000,
    placeholderData: keepPreviousData,
  });

  return {
    orders: query.data?.data ?? [],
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

export function useOrderStats() {
  const query = useQuery({
    queryKey: orderKeys.stats(),
    queryFn: () => orderService.getStats(),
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