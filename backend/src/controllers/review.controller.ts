import type { Request, Response, NextFunction } from "express";
import * as reviewService from "../services/review.service.js";
import type {
  ListReviewsQuery,
  UpdateReviewStatusBody,
} from "../schemas/review.schema.js";

export const getReviews = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const query = req.validated!.query as ListReviewsQuery;
    const result = await reviewService.getAllReviews(query);
    res.status(200).json({ success: true, ...result });
  } catch (error) {
    next(error);
  }
};

export const getReviewStats = async (
  _req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const data = await reviewService.getReviewStats();
    res.status(200).json({ success: true, data });
  } catch (error) {
    next(error);
  }
};

export const updateReviewStatus = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = req.validated!.params as { id: number };
    const body = req.validated!.body as UpdateReviewStatusBody;
    const data = await reviewService.updateReviewStatus(id, body);
    res.status(200).json({ success: true, data });
  } catch (error) {
    next(error);
  }
};

export const deleteReview = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = req.validated!.params as { id: number };
    await reviewService.deleteReview(id);
    res.status(200).json({ success: true, message: "Ulasan berhasil dihapus" });
  } catch (error) {
    next(error);
  }
};