"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { userService } from "@/services/user.service";
import type { ListUsersQuery, UserStats } from "@/schemas/user.schema";

export const userKeys = {
  all: ["users"] as const,
  list: (params?: ListUsersQuery) => [...userKeys.all, "list", params ?? {}] as const,
};

export const userStatsKey = ["users", "stats"] as const;

export function useUserStats() {
  const query = useQuery({
    queryKey: userStatsKey,
    queryFn: () => userService.getStats(),
    staleTime: 60_000,
  });

  return {
    stats: query.data,
    isLoading: query.isLoading,
  };
}

export function useUsers(params?: ListUsersQuery) {
  const query = useQuery({
    queryKey: userKeys.list(params),
    queryFn: () => userService.getAll(params),
    staleTime: 60_000,
    placeholderData: keepPreviousData,
  });

  return {
    users: query.data?.data ?? [],
    meta: query.data?.meta,
    status: {
      isLoading: query.isLoading,
      isFetching: query.isFetching,
      isError: query.isError,
    },
    refetch: query.refetch,
  };
}