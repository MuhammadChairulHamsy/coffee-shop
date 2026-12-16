import type { Request, Response, NextFunction } from "express";
import * as promoService from "../services/promo.service.js";
import type {
  CreatePromoBody,
  ListPromosQuery,
  UpdatePromoBody,
} from "../schemas/promo.schema.js";

export const getPromos = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const query = req.validated!.query as ListPromosQuery;
    const data = await promoService.getAllPromos(query);
    res.status(200).json({ success: true, ...data });
  } catch (error) {
    next(error);
  }
};

export const getPromoStats = async (
  _req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const stats = await promoService.getPromoStats();
    res.status(200).json({ success: true, data: stats });
  } catch (error) {
    next(error);
  }
};

export const createPromo = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const body = req.validated!.body as CreatePromoBody;
    const data = await promoService.createPromo(body);
    res.status(201).json({ success: true, data });
  } catch (error) {
    next(error);
  }
};

export const updatePromo = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = req.validated!.params as { id: number };
    const body = req.validated!.body as UpdatePromoBody;
    const data = await promoService.updatePromo(id, body);
    res.status(200).json({ success: true, data });
  } catch (error) {
    next(error);
  }
};

export const deletePromo = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = req.validated!.params as { id: number };
    await promoService.deletePromo(id);
    res.status(200).json({ success: true, message: "Promo berhasil dihapus" });
  } catch (error) {
    next(error);
  }
};
