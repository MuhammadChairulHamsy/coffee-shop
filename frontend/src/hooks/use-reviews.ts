"use client";

import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { reviewService } from "@/services/review.service";
import { toApiError } from "@/lib/api-error";
import type { ListReviewsQuery } from "@/schemas/review.schema";

export const reviewKeys = {
  all: ["reviews"] as const,
  list: (params?: ListReviewsQuery) =>
    [...reviewKeys.all, "list", params ?? {}] as const,
  stats: () => [...reviewKeys.all, "stats"] as const,
};

export function useReviewStats() {
  const query = useQuery({
    queryKey: reviewKeys.stats(),
    queryFn: reviewService.getStats,
    staleTime: 5 * 60 * 1000,
  });

  return {
    stats: query.data,
    isLoading: query.isLoading,
    isError: query.isError,
    error: query.error ? toApiError(query.error) : null,
  };
}

export function useReviews(params?: ListReviewsQuery) {
  const query = useQuery({
    queryKey: reviewKeys.list(params),
    queryFn: () => reviewService.getAll(params),
    placeholderData: keepPreviousData,
    staleTime: 60_000,
  });

  return {
    reviews: query.data?.data ?? [],
    meta: query.data?.meta,
    status: {
      isLoading: query.isLoading,
      isFetching: query.isFetching,
      isError: query.isError,
    },
    error: query.error ? toApiError(query.error) : null,
    refetch: query.refetch,
  };
}

export function useUpdateReviewStatus() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, status }: { id: number; status: "published" | "hidden" }) =>
      reviewService.updateStatus(id, status),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: reviewKeys.all });
    },
  });
}

export function useReplyReview() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, replyMessage }: { id: number; replyMessage: string }) =>
      reviewService.reply(id, replyMessage),
    onSuccess: () => qc.invalidateQueries({ queryKey: reviewKeys.all }),
  });
}

export function useAutoModerateReviews() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (threshold: number) => reviewService.autoModerate(threshold),
    onSuccess: () => qc.invalidateQueries({ queryKey: reviewKeys.all }),
  });
}

export function useDeleteReview() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => reviewService.delete(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: reviewKeys.all });
    },
  });
}