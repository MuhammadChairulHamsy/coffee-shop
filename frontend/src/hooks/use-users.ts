"use client";

import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { userService } from "@/services/user.service";
import type {
  ListUsersQuery,
  CreateUserPayload,
  UpdateUserPayload,
} from "@/schemas/user.schema";
import { toApiError } from "@/lib/api-error";
import type { MeResponse } from "@/types/user";

export const userKeys = {
  all: ["users"] as const,
  list: (params?: ListUsersQuery) =>
    [...userKeys.all, "list", params ?? {}] as const,
  stats: () => [...userKeys.all, "stats"] as const,
  me: () => [...userKeys.all, "me"] as const,
};

export function useUserStats() {
  const query = useQuery({
    queryKey: userKeys.stats(),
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
      isSuccess: query.isSuccess,
    },
    error: query.error ? toApiError(query.error) : null,
    refetch: query.refetch,
  };
}

export function useMe() {
  const query = useQuery<MeResponse>({
    queryKey: userKeys.me(),
    queryFn: () => userService.getMe(),
    staleTime: 5 * 60 * 1000,
    retry: false,
  });

  return {
    data: query.data,
    isLoading: query.isLoading,
    isError: query.isError,
    error: query.error ? toApiError(query.error) : null,
  };
}

export function useCreateUser() {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateUserPayload) => userService.create(payload),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: userKeys.all });
      qc.invalidateQueries({ queryKey: userKeys.stats() });
    },
  });
}

export function useUpdateUser() {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: UpdateUserPayload }) =>
      userService.update(id, payload),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: userKeys.all });
      qc.invalidateQueries({ queryKey: userKeys.stats() });
    },
  });
}

export function useDeleteUser() {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => userService.delete(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: userKeys.all });
      qc.invalidateQueries({ queryKey: userKeys.stats() });
    },
  });
}

export function useUpdateUserStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      status,
    }: {
      id: string;
      status: "active" | "inactive" | "pending";
    }) => userService.update(id, { status }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: userKeys.all });
      queryClient.invalidateQueries({ queryKey: userKeys.stats() }); 
    },
  });
}