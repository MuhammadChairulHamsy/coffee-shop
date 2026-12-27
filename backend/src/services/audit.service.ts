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
  limit?: number;
}) {
  return prisma.auditLog.findMany({
    where: params.entity ? { entity: params.entity } : undefined,
    orderBy: { createdAt: "desc" },
    take: params.limit ?? 50,
    include: {
      user: { select: { name: true, email: true } },
    },
  });
}