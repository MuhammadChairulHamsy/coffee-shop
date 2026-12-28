"use client";

import { useQuery } from "@tanstack/react-query";
import { publicService } from "@/services/public.service";

export const publicStoreKeys = {
  store: ["public-store"] as const,
};

export function usePublicStore() {
  const query = useQuery({
    queryKey: publicStoreKeys.store,
    queryFn: publicService.getStoreInfo,
    staleTime: 5 * 60 * 1000,
  });

  return {
    store: query.data,
    isLoading: query.isLoading,
    isError: query.isError,
  };
}