import { apiClient } from "@/utils/api";
import {
  paginatedUsersSchema,
  userStatsSchema,
  type UserStats,
  type ListUsersQuery,
  type PaginatedUsers,
  type CreateUserPayload,
  type UpdateUserPayload,
} from "@/schemas/user.schema";
import { MeResponse } from "@/types/user";

export const userService = {
  getAll: async (params?: ListUsersQuery): Promise<PaginatedUsers> => {
    const { data } = await apiClient.get("/users", { params });
    return paginatedUsersSchema.parse(data);
  },
  create: async (payload: CreateUserPayload) => {
    const { data } = await apiClient.post("/users", payload);
    return data.data;
  },
  update: async (id: string, payload: UpdateUserPayload) => {
    const { data } = await apiClient.patch(`/users/${id}`, payload);
    return data.data;
  },
  delete: async (id: string): Promise<void> => {
    await apiClient.delete(`/users/${id}`);
  },
  deleteMany: async (ids: string[]): Promise<void> => {
    await apiClient.delete("/users/bulk", {
      data: { ids },
    });
  },
  getStats: async (): Promise<UserStats> => {
    const { data } = await apiClient.get("/users/stats");
    return userStatsSchema.parse(data.data);
  },
  exportUsers: async (): Promise<Blob> => {
    const response = await apiClient.get("/users/export", {
      responseType: "blob",
    });
    return response.data;
  },
    getMe: async (): Promise<MeResponse> => {
    const { data } = await apiClient.get("/users/me");
    return data.data;
  },
};
