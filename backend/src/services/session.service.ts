import { prisma } from "../lib/prisma.js";

export const getUserSessions = async (userId: string) => {
  return prisma.session.findMany({
    where: { userId },
    orderBy: { updatedAt: "desc" },
    select: {
      id: true,
      ipAddress: true,
      userAgent: true,
      createdAt: true,
      updatedAt: true,
      expiresAt: true,
    },
  });
};

export const revokeSession = async (userId: string, sessionId: string) => {
  return prisma.session.deleteMany({
    where: { id: sessionId, userId },
  });
};

export const revokeOtherSessions = async (
  userId: string,
  currentSessionId: string,
) => {
  return prisma.session.deleteMany({
    where: { userId, id: { not: currentSessionId } },
  });
};