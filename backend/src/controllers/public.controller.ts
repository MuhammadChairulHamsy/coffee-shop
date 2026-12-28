import type { Request, Response, NextFunction } from "express";
import * as publicService from "../services/public.service.js";

export const getPublicStore = async (
  _req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const data = await publicService.getPublicStoreInfo();
    res.status(200).json({ success: true, data });
  } catch (error) {
    next(error);
  }
};