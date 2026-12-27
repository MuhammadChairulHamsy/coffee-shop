import { prisma } from "./prisma.js";

export async function getSessionPolicy() {
  const settings = await prisma.storeSettings.findUnique({
    where: { id: 1 },
    select: { sessionTimeoutMinutes: true, autoLogoutEnabled: true },
  });

  return {
    timeoutMinutes: settings?.sessionTimeoutMinutes ?? 60,
    autoLogoutEnabled: settings?.autoLogoutEnabled ?? true,
  };
}

export function isSessionExpired(
  sessionUpdatedAt: Date,
  timeoutMinutes: number,
): boolean {
  const ageMs = Date.now() - sessionUpdatedAt.getTime();
  return ageMs > timeoutMinutes * 60_000;
}