import type { Request, Response, NextFunction } from "express";
import * as settingsService from "../services/setting.service.js";
import type { UpdateSettingsBody } from "../schemas/setting.schema.js";
import { logAudit } from "@/services/audit.service.js";
import { getClientIp } from "@/utils/request-ip.js";

export const getSettings = async (
  _req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const data = await settingsService.getSettings();
    res.status(200).json({ success: true, data });
  } catch (error) {
    next(error);
  }
};

export const updateSettings = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const body = req.validated!.body as UpdateSettingsBody;
    const before = await settingsService.getSettings();

    const data = await settingsService.updateSettings(body);

    const changedFields: string[] = [];
    const beforeMap: Record<string, unknown> = {};
    const afterMap: Record<string, unknown> = {};

    for (const key of Object.keys(body) as (keyof UpdateSettingsBody)[]) {
      const oldVal = (before as Record<string, unknown>)[key];
      const newVal = (body as Record<string, unknown>)[key];
      if (JSON.stringify(oldVal) !== JSON.stringify(newVal)) {
        changedFields.push(key);
        beforeMap[key] = oldVal;
        afterMap[key] = newVal;
      }
    }

    if (changedFields.length > 0) {
      await logAudit({
        userId: req.user!.id,
        action: "UPDATE_SETTINGS",
        entity: "StoreSettings",
        entityId: "1",
        ipAddress: getClientIp(req),
        userAgent: req.headers["user-agent"] ?? null,
        meta: {
          changedFields,
          before: beforeMap,
          after: afterMap,
        },
      });
    }

    res.status(200).json({ success: true, data });
  } catch (error) {
    next(error);
  }
};
