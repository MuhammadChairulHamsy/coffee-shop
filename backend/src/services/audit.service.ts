import { prisma } from "../lib/prisma.js";
import type { Prisma } from "../generated/prisma/index.js";

export async function logAudit(params: {
  userId: string;
  action: string;
  entity: string;
  entityId?: string;
  meta?: unknown;
}) {
  try {
    await prisma.auditLog.create({
      data: {
        userId: params.userId,
        action: params.action,
        entity: params.entity,
        entityId: params.entityId,
        meta: (params.meta ?? {}) as Prisma.InputJsonValue,
      },
    });
  } catch (err) {
    console.error("[audit] gagal mencatat:", err);
  }
}

export async function getAuditLogs(params: {
  entity?: string;
  action?: string;
  search?: string;
  page?: number;
  limit?: number;
}) {
  const page = params.page ?? 1;
  const limit = Math.min(params.limit ?? 10, 100);
  const skip = (page - 1) * limit;

  const where = {
    ...(params.entity && { entity: params.entity }),
    ...(params.action && { action: params.action }),
    ...(params.search && {
      OR: [
        { user: { name: { contains: params.search, mode: "insensitive" as const } } },
        { user: { email: { contains: params.search, mode: "insensitive" as const } } },
        { action: { contains: params.search, mode: "insensitive" as const } },
        { entity: { contains: params.search, mode: "insensitive" as const } },
      ],
    }),
  };

  const [data, total] = await prisma.$transaction([
    prisma.auditLog.findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip,
      take: limit,
      include: { user: { select: { name: true, email: true, role: true } } },
    }),
    prisma.auditLog.count({ where }),
  ]);

  return {
    data,
    meta: { page, limit, total, totalPages: Math.ceil(total / limit) || 1 },
  };
}