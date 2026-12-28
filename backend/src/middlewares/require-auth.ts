import type { Request, Response, NextFunction } from "express";
import { fromNodeHeaders } from "better-auth/node";
import { auth } from "../lib/auth.js";
import { prisma } from "../lib/prisma.js";
import { UnauthorizedError, ForbiddenError } from "../lib/errors.js";
import { getSessionPolicy, isSessionExpired } from "../lib/session-policy.js";

const EXEMPT_PREFIXES = [
  "/api/auth",
  "/api/users/me",
  "/api/2fa",
  "/api/sessions",
];

export const requireAuth = async (
  req: Request,
  _res: Response,
  next: NextFunction,
) => {
  try {
    const session = await auth.api.getSession({
      headers: fromNodeHeaders(req.headers),
    });
    if (!session) throw new UnauthorizedError();

    const policy = await getSessionPolicy();
    if (
      policy.autoLogoutEnabled &&
      isSessionExpired(session.session.updatedAt, policy.timeoutMinutes)
    ) {
      await prisma.session.delete({ where: { id: session.session.id } });
      throw new UnauthorizedError(
        "Sesi telah berakhir karena tidak ada aktivitas",
      );
    }

    await prisma.session.update({
      where: { id: session.session.id },
      data: { updatedAt: new Date() },
    });

    const dbUser = await prisma.user.findUnique({
      where: { id: session.user.id },
      select: {
        role: true,
        twoFactorEnabled: true,
        accounts: { select: { providerId: true } },
      },
    });
    if (!dbUser) throw new UnauthorizedError();

    req.user = { ...session.user, role: dbUser?.role };
    req.session = session.session;

    const hasPassword = dbUser.accounts.some(
      (a) => a.providerId === "credential",
    );

    const isExempt = EXEMPT_PREFIXES.some((p) => req.originalUrl.startsWith(p));

    if (!isExempt && dbUser.role !== "admin") {
      const settings = await prisma.storeSettings.findUnique({
        where: { id: 1 },
        select: { enforce2FA: true },
      });

      if (settings?.enforce2FA && !dbUser.twoFactorEnabled && hasPassword) {
        throw new ForbiddenError(
          "2FA wajib diaktifkan untuk mengakses sistem",
          "2FA_REQUIRED",
        );
      }
    }

    next();
  } catch (error) {
    next(error);
  }
};
