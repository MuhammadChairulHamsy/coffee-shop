import { z } from "zod";

export const listUsersQuerySchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
  search: z.string().trim().optional(),
  role: z.enum(["admin", "user", "staff"]).optional(),
  status: z.string().optional(),
});
export type ListUsersQuery = z.infer<typeof listUsersQuerySchema>;

export const createUserBodySchema = z.object({
  name: z.string().trim().min(2, "Nama minimal 2 karakter"),
  email: z.string().trim().email("Format email tidak valid"),
  role: z.enum(["admin", "staff", "user"]).default("user"),
  status: z.enum(["active", "pending", "inactive"]).default("active"),
  emailVerified: z.boolean().default(false),
});

export type CreateUserBody = z.infer<typeof createUserBodySchema>;


export const updateUserBodySchema = createUserBodySchema.partial();
export type UpdateUserBody = z.infer<typeof updateUserBodySchema>;

export const userIdParamSchema = z.object({
 id: z.string().trim().min(1, "ID Pengguna tidak valid"),
});