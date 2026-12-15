"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { promoService } from "@/services/promo.service";

export const promoKeys = {
  all: ["promos"] as const,
  stats: () => [...promoKeys.all, "stats"] as const,
};

export function usePromos() {
  return useQuery({
    queryKey: promoKeys.all,
    queryFn: promoService.getAll,
  });
}

export function usePromoStats() {
  return useQuery({
    queryKey: promoKeys.stats(),
    queryFn: promoService.getStats,
  });
}

export function useCreatePromo() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: promoService.create,
    onSuccess: () => qc.invalidateQueries({ queryKey: promoKeys.all }),
  });
}

// ... hook update & delete yang mirip