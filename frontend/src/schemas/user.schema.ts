import { z } from "zod";


export const userRoleEnum = z.enum(["admin", "staff", "user"]);
export const userStatusEnum = z.enum(["active", "pending", "inactive"]);

export type UserRole = z.infer<typeof userRoleEnum>;
export type UserStatus = z.infer<typeof userStatusEnum>;

export const userSchema = z.object({
  id: z.string(),
  name: z.string(),
  email: z.string().email(),
  image: z.string().nullable(),
  role: z.string(),
  emailVerified: z.boolean(),
  status: z.string(),
  createdAt: z.string(),
});

export type User = z.infer<typeof userSchema>;

export const paginatedUsersSchema = z.object({
  data: z.array(userSchema),
  meta: z.object({
    page: z.number(),
    limit: z.number(),
    total: z.number(),
    totalPages: z.number(),
  }),
});

export type PaginatedUsers = z.infer<typeof paginatedUsersSchema>;

export type ListUsersQuery = {
  page?: number;
  limit?: number;
  search?: string;
  role?: string;
  status?: string;
};

export const userStatsSchema = z.object({
  totalUsers: z.number(),
  internalStaff: z.number(),
  activeUsers: z.number(),
  pendingVerification: z.number(),
});

export type UserStats = z.infer<typeof userStatsSchema>;
