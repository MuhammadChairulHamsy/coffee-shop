import { apiClient } from "@/utils/api";
import { paginatedUsersSchema, type ListUsersQuery, type PaginatedUsers } from "@/schemas/user.schema";

export const userService = {
  getAll: async (params?: ListUsersQuery): Promise<PaginatedUsers> => {
    const { data } = await apiClient.get("/users", { params });
    return paginatedUsersSchema.parse(data);
  },
};