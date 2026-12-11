import { prisma } from "@/lib/prisma.js";
import type { CreateUserBody, ListUsersQuery } from "@/schemas/user.schema.js";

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

export const createUser = async (body: CreateUserBody) => {
  // Cek apakah email sudah terdaftar
  const existingUser = await prisma.user.findUnique({
    where: { email: body.email },
  });

  if (existingUser) {
    throw new Error("Email sudah terdaftar"); // Nanti ditangkap oleh error handler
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

export const getUserStats = async () => {
  const [totalUsers, internalStaff, activeUsers, pendingVerification] =
    await prisma.$transaction([
      // 1. Total Semua Pengguna
      prisma.user.count(),
      
      // 2. Total Staff Internal (Admin, Staff, Roaster, Barista)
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