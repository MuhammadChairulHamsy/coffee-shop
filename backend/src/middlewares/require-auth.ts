import type { Request, Response, NextFunction } from "express";
import { fromNodeHeaders } from "better-auth/node";
import { auth } from "../lib/auth.js";
import { prisma } from "../lib/prisma.js";
import { UnauthorizedError, ForbiddenError } from "../lib/errors.js";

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

    // Tegakkan kebijakan enforce2FA untuk staff non-admin
    if (session.user.role !== "admin") {
      const settings = await prisma.storeSettings.findUnique({
        where: { id: 1 },
        select: { enforce2FA: true },
      });

      if (settings?.enforce2FA && !(session.user as any).twoFactorEnabled) {
        throw new ForbiddenError(
          "2FA wajib diaktifkan untuk mengakses sistem",
        );
      }
    }

    next();
  } catch (error) {
    next(error);
  }
};