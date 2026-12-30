import type { Request, Response, NextFunction } from "express";
import * as auditService from "../services/audit.service.js";
import { prisma } from "../lib/prisma.js";
import { generateCSV } from "@/utils/csv.js";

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

export const exportAudit = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const entity = req.query.entity as string | undefined;
    const action = req.query.action as string | undefined;
    const search = req.query.search as string | undefined;
    const range = req.query.range as string | undefined;

    const logs = await auditService.getAllAuditForExport({
      entity,
      action,
      search,
      range,
    });

    const formatted = logs.map((l) => {
      const meta =
        l.meta && typeof l.meta === "object" && !Array.isArray(l.meta)
          ? (l.meta as Record<string, unknown>)
          : {};

      const target =
        typeof meta.target === "string" ? meta.target : (l.entityId ?? "-");

      return {
        id: l.id,
        waktu: new Date(l.createdAt).toLocaleString("id-ID"),
        pengguna: l.user?.name ?? "-",
        email: l.user?.email ?? "-",
        role: l.user?.role ?? "-",
        aksi: l.action,
        modul: l.entity,
        target,
        detail: JSON.stringify(meta),
      };
    });

    const csv = generateCSV(formatted, [
      { key: "id", title: "ID Log" },
      { key: "waktu", title: "Waktu" },
      { key: "pengguna", title: "Pengguna" },
      { key: "email", title: "Email" },
      { key: "role", title: "Role" },
      { key: "aksi", title: "Aksi" },
      { key: "modul", title: "Modul" },
      { key: "target", title: "Target" },
      { key: "detail", title: "Detail Perubahan" },
    ]);

    res.setHeader("Content-Type", "text/csv");
    res.setHeader(
      "Content-Disposition",
      `attachment; filename="Audit_Log_Coffesy_${new Date().toISOString().split("T")[0]}.csv"`,
    );
    res.status(200).send("\uFEFF" + csv);
  } catch (error) {
    next(error);
  }
};
