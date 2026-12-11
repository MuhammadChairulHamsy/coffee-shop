import { apiClient } from "@/utils/api";
import {
  paginatedUsersSchema,
  userStatsSchema,
  type UserStats,
  type ListUsersQuery,
  type PaginatedUsers,
} from "@/schemas/user.schema";

export const userService = {
  getAll: async (params?: ListUsersQuery): Promise<PaginatedUsers> => {
    const { data } = await apiClient.get("/users", { params });
    return paginatedUsersSchema.parse(data);
  },

  getStats: async (): Promise<UserStats> => {
    const { data } = await apiClient.get("/users/stats");
    return userStatsSchema.parse(data.data);
  },
};
