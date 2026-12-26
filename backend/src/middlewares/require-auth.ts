import type { Request, Response, NextFunction } from "express";
import { fromNodeHeaders } from "better-auth/node";
import { auth } from "../lib/auth.js";
import { prisma } from "../lib/prisma.js";
import { UnauthorizedError, ForbiddenError } from "../lib/errors.js";

// Path yang tetap diizinkan meskipun user belum 2FA
const TWO_FACTOR_EXEMPT_PATHS = [
  "/api/auth",        
  "/api/users/me",    
  "/api/2fa",        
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

    req.user = session.user;
    req.session = session.session;

    const dbUser = await prisma.user.findUnique({
      where: { id: session.user.id },
      select: { role: true, twoFactorEnabled: true },
    });
    if (!dbUser) throw new UnauthorizedError();

    // Cek apakah path dikecualikan
    const isExempt = TWO_FACTOR_EXEMPT_PATHS.some((p) =>
      req.originalUrl.startsWith(p),
    );

    if (!isExempt && dbUser.role !== "admin") {
      const settings = await prisma.storeSettings.findUnique({
        where: { id: 1 },
        select: { enforce2FA: true },
      });

      if (settings?.enforce2FA && !dbUser.twoFactorEnabled) {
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