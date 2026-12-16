"use client";

import {
  useQuery,
  useMutation,
  useQueryClient,
  keepPreviousData,
} from "@tanstack/react-query";
import { promoService } from "@/services/promo.service";
import type { ListPromosQuery } from "@/schemas/promo.schema";
import { toApiError } from "@/lib/api-error";

export const promoKeys = {
  all: ["promos"] as const,
  list: (params?: ListPromosQuery) =>
    [...promoKeys.all, "list", params ?? {}] as const,
  stats: () => [...promoKeys.all, "stats"] as const,
};

export function usePromos(params?: ListPromosQuery) {
  const query = useQuery({
    queryKey: promoKeys.list(params),
    queryFn: () => promoService.getAll(params),
    placeholderData: keepPreviousData,
    staleTime: 60_000,
  });

  return {
    promos: query.data?.data ?? [],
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

export function usePromoStats() {
  const query = useQuery({
    queryKey: promoKeys.stats(),
    queryFn: promoService.getStats,
    staleTime: 5 * 60 * 1000,
  });

  return {
    stats: query.data,
    isLoading: query.isLoading,
    isError: query.isError,
     error: query.error ? toApiError(query.error) : null,
  };
}

export function useCreatePromo() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: promoService.create,
    onSuccess: () => qc.invalidateQueries({ queryKey: promoKeys.all }),
  });
}

export function useUpdatePromo() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, payload }: { id: number; payload: any }) =>
      promoService.update(id, payload),
    onSuccess: () => qc.invalidateQueries({ queryKey: promoKeys.all }),
  });
}

export function useDeletePromo() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => promoService.delete(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: promoKeys.all }),
  });
}
