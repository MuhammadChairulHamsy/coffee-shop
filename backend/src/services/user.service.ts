import { prisma } from "@/lib/prisma.js";
import { ConflictError, NotFoundError } from "@/lib/errors.js";
import type {
  CreateUserBody,
  ListUsersQuery,
  UpdateUserBody,
} from "@/schemas/user.schema.js";

export const getUserStats = async () => {
  const [totalUsers, internalStaff, activeUsers, pendingVerification] =
    await prisma.$transaction([
      // 1. Total Semua Pengguna
      prisma.user.count(),

      // 2. Total Staff Internal
      prisma.user.count({
        where: { role: { in: ["admin", "staff", "user"] } },
      }),

      // 3. Pelanggan Aktif (Status active)
      prisma.user.count({
        where: { status: "active" },
      }),

      // 4. Menunggu Verifikasi (Status pending)
      prisma.user.count({
        where: { status: "pending" },
      }),
    ]);

  return {
    totalUsers,
    internalStaff,
    activeUsers,
    pendingVerification,
  };
};

export const getAllUsers = async (params: ListUsersQuery) => {
  const { page, limit, search, role } = params;
  const skip = (page - 1) * limit;

  const where = {
    ...(search && {
      OR: [
        { name: { contains: search, mode: "insensitive" as const } },
        { email: { contains: search, mode: "insensitive" as const } },
      ],
    }),
    ...(role && { role }),
  };

  const [data, total] = await prisma.$transaction([
    prisma.user.findMany({
      where,
      skip,
      take: limit,
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        name: true,
        email: true,
        image: true,
        role: true,
        emailVerified: true,
        status: true,
        createdAt: true,
      },
    }),
    prisma.user.count({ where }),
  ]);

  return {
    data,
    meta: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  };
};

export const getUserMe = async (userId: string) => {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    include: {
      accounts: {
        select: { providerId: true },
      },
    },
  });

  if (!user) {
    throw new NotFoundError("Pengguna tidak ditemukan");
  }

  return {
    id: user.id,
    name: user.name,
    email: user.email,
    image: user.image,
    role: user.role,
    status: user.status,
    emailVerified: user.emailVerified,
    providers: user.accounts.map((a) => a.providerId),
    hasPassword: user.accounts.some((a) => a.providerId === "credential"),
    twoFactorEnabled: user.twoFactorEnabled ?? false,
  };
};

export const createUser = async (body: CreateUserBody) => {
  // Cek apakah email sudah terdaftar
  const existingUser = await prisma.user.findUnique({
    where: { email: body.email },
  });

  if (existingUser) {
    throw new ConflictError("Email sudah terdaftar");
  }

  return prisma.user.create({
    data: {
      name: body.name,
      email: body.email,
      role: body.role,
      status: body.status,
      emailVerified: body.emailVerified,
    },
  });
};

export const updateUser = async (id: string, body: UpdateUserBody) => {
  // Cek apakah user ada
  const existingUser = await prisma.user.findUnique({ where: { id } });
  if (!existingUser) {
    throw new NotFoundError("Pengguna tidak ditemukan");
  }

  return prisma.user.update({
    where: { id },
    data: {
      ...(body.name && { name: body.name }),
      ...(body.role && { role: body.role }),
      ...(body.status && { status: body.status }),
      ...(body.emailVerified !== undefined && {
        emailVerified: body.emailVerified,
      }),
    },
  });
};

export const deleteUser = async (id: string) => {
  const existingUser = await prisma.user.findUnique({ where: { id } });
  if (!existingUser) {
    throw new NotFoundError("Pengguna tidak ditemukan");
  }

  return prisma.user.delete({ where: { id } });
};

export const deleteManyUsers = async (ids: string[]) => {
  return prisma.user.deleteMany({
    where: {
      id: { in: ids },
    },
  });
};

export const getAllUsersForExport = async () => {
  return prisma.user.findMany({
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      status: true,
      createdAt: true,
    },
  });
};
