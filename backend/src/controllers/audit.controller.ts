import type { Request, Response, NextFunction } from "express";
import * as auditService from "../services/audit.service.js";
import { prisma } from "../lib/prisma.js";

export const getAuditStats = async (
  _req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const stats = await auditService.getAuditStats();
    res.status(200).json({ success: true, data: stats });
  } catch (error) {
    next(error);
  }
};

export const listAuditLogs = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const entity = req.query.entity as string | undefined;
    const action = req.query.action as string | undefined;
    const search = req.query.search as string | undefined;
    const range = req.query.range as string | undefined;
    const page = Number(req.query.page) || 1;
    const limit = Math.min(Number(req.query.limit) || 10, 100);

    const { data, meta } = await auditService.getAuditLogs({
      entity,
      action,
      search,
      range,
      page,
      limit,
    });

    // Statistik ringkas untuk kartu atas
    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);

    const [totalToday, dataChanges, securityAlerts, activeSessions] =
      await prisma.$transaction([
        prisma.auditLog.count({ where: { createdAt: { gte: startOfDay } } }),
        prisma.auditLog.count({
          where: {
            action: {
              in: ["UPDATE", "CREATE", "DELETE", "UPDATE_SETTINGS"],
            },
          },
        }),
        prisma.auditLog.count({
          where: {
            action: {
              in: [
                "ENABLE_2FA",
                "DISABLE_2FA",
                "CHANGE_PASSWORD",
                "REVOKE_SESSION",
                "REVOKE_OTHER_SESSIONS",
              ],
            },
          },
        }),
        prisma.session.count({ where: { expiresAt: { gt: new Date() } } }),
      ]);

    res.json({
      success: true,
      data,
      meta,
      stats: { totalToday, dataChanges, securityAlerts, activeSessions },
    });
  } catch (error) {
    next(error);
  }
};
