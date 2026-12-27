import type { Request, Response, NextFunction } from "express";
import * as auditService from "../services/audit.service.js";

export const listAuditLogs = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const entity = req.query.entity as string | undefined;
    const limit = Math.min(Number(req.query.limit) || 50, 100);

    const logs = await auditService.getAuditLogs({ entity, limit });
    res.json({ success: true, data: logs });
  } catch (error) {
    next(error);
  }
};