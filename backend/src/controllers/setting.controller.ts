import type { Request, Response, NextFunction } from "express";
import * as settingsService from "../services/setting.service.js";
import type { UpdateSettingsBody } from "../schemas/setting.schema.js";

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
    res.status(200).json({ success: true, data });
  } catch (error) {
    next(error);
  }
};