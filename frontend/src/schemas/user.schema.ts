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

export const createUserBodySchema = z.object({
  name: z.string().trim().min(2, "Nama minimal 2 karakter"),
  email: z.string().trim().email("Format email tidak valid"),
  role: userRoleEnum,
  status: userStatusEnum,
  emailVerified: z.boolean().default(false),
});

export type CreateUserPayload = z.infer<typeof createUserBodySchema>;
export type UpdateUserPayload = Partial<CreateUserPayload>;
export const userFormSchema = createUserBodySchema.omit({ emailVerified: true });
export type UserFormValues = z.infer<typeof userFormSchema>;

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

export const changePasswordSchema = z
  .object({
    currentPassword: z.string().min(1, "Password lama wajib diisi"),
    newPassword: z.string().min(8, "Password baru minimal 8 karakter"),
    confirmPassword: z.string().min(1, "Konfirmasi password wajib diisi"),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Password baru dan konfirmasi tidak cocok",
    path: ["confirmPassword"],
  });

export type ChangePasswordValues = z.infer<typeof changePasswordSchema>;
