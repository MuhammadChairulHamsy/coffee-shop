import type { Request, Response, NextFunction } from "express";
import * as sessionService from "../services/session.service.js";
import { logAudit } from "@/services/audit.service.js";
import { getClientIp } from "@/utils/request-ip.js";

export const getUserSessions = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const sessions = await sessionService.getUserSessions(req.user!.id);
    res.status(200).json({ success: true, data: sessions });
  } catch (error) {
    next(error);
  }
};

export const revokeSession = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { sessionId } = req.validated!.params as { sessionId: string };
    await sessionService.revokeSession(req.user!.id, sessionId);

    await logAudit({
      userId: req.user!.id,
      action: "REVOKE_SESSION",
      entity: "Session",
      entityId: sessionId,
      ipAddress: getClientIp(req),
      userAgent: req.headers["user-agent"] ?? null,
      meta: {},
    });

    res.status(200).json({ success: true, message: "Sesi dicabut" });
  } catch (error) {
    next(error);
  }
};

export const revokeOtherSessions = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const currentSessionId = req.session?.id;
    if (!currentSessionId) {
      return res.status(400).json({ message: "Sesi saat ini tidak ditemukan" });
    }

    await sessionService.revokeOtherSessions(req.user!.id, currentSessionId);

    await logAudit({
      userId: req.user!.id,
      action: "REVOKE_OTHER_SESSIONS",
      entity: "Session",
      entityId: currentSessionId,
      ipAddress: getClientIp(req),
      userAgent: req.headers["user-agent"] ?? null,
      meta: {},
    });
    return res
      .status(200)
      .json({ success: true, message: "Semua sesi lain dicabut" });
  } catch (error) {
    next(error);
    return;
  }
};
