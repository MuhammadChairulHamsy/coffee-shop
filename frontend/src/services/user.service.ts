import { apiClient } from "@/utils/api";
import {
  paginatedUsersSchema,
  userStatsSchema,
  type UserStats,
  type ListUsersQuery,
  type PaginatedUsers,
} from "@/schemas/user.schema";
import type { CreateUserPayload } from "@/types/user";

export const userService = {
  getAll: async (params?: ListUsersQuery): Promise<PaginatedUsers> => {
    const { data } = await apiClient.get("/users", { params });
    return paginatedUsersSchema.parse(data);
  },

    create: async (payload: CreateUserPayload) => {
    const { data } = await apiClient.post("/users", payload);
    return data.data;
  },

  getStats: async (): Promise<UserStats> => {
    const { data } = await apiClient.get("/users/stats");
    return userStatsSchema.parse(data.data);
  },
};
