"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { settingsService } from "@/services/settings.service";
import { toApiError } from "@/lib/api-error";
import type { StoreSettings } from "@/schemas/settings.schema";

export const settingsKeys = {
  all: ["settings"] as const,
};

export function useSettings() {
  const query = useQuery({
    queryKey: settingsKeys.all,
    queryFn: settingsService.get,
    staleTime: 5 * 60 * 1000,
  });

  return {
    settings: query.data,
    isLoading: query.isLoading,
    isError: query.isError,
    error: query.error ? toApiError(query.error) : null,
    refetch: query.refetch,
  };
}

export function useUpdateSettings() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: Partial<StoreSettings>) => settingsService.update(payload),
    onSuccess: () => qc.invalidateQueries({ queryKey: settingsKeys.all }),
  });
}