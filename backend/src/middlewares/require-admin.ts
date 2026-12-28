import { ForbiddenError, UnauthorizedError } from "@/lib/errors.js";
import type { Request, Response, NextFunction } from "express";

export const requireAdmin = async (
  req: Request,
  _res: Response,
  next: NextFunction,
) => {
  try {
    if (!req.user?.id) {
      throw new UnauthorizedError();
    }

    if (req.user.role !== "admin") {
      throw new ForbiddenError(
        "Akses ditolak. Hanya admin yang dapat mengakses fitur ini.",
        "ADMIN_REQUIRED",
      );
    }

    next();
  } catch (error) {
    next(error);
  }
};
