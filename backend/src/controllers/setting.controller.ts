import type { Request, Response, NextFunction } from "express";
import * as settingsService from "../services/setting.service.js";
import type { UpdateSettingsBody } from "../schemas/setting.schema.js";
import { logAudit } from "@/services/audit.service.js";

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
    const data = await settingsService.updateSettings(body);

    await logAudit({
      userId: req.user!.id,
      action: "UPDATE_SETTINGS",
      entity: "StoreSettings",
      entityId: "1",
      meta: { changedFields: Object.keys(body) },
    });

    res.status(200).json({ success: true, data });
  } catch (error) {
    next(error);
  }
};