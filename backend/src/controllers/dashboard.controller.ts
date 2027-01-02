import type { Request, Response, NextFunction } from "express";
import * as dashboardService from "../services/dashboard.service.js";

export const getOverview = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const range = (req.query.range as "7d" | "30d" | "90d") ?? "7d";
    const data = await dashboardService.getDashboardOverview(range);
    res.status(200).json({ success: true, data });
  } catch (error) {
    next(error);
  }
};