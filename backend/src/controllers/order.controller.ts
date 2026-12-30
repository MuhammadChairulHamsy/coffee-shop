import type { Request, Response, NextFunction } from "express";
import * as orderService from "../services/order.service.js";
import type {
  ListOrdersQuery,
  OrderIdParams,
} from "../schemas/order.schema.js";

export const listOrders = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const query = (req.validated?.query ?? {}) as ListOrdersQuery;
    const result = await orderService.getOrders(query);
    res.status(200).json({ success: true, ...result });
  } catch (error) {
    next(error);
  }
};

export const getOrderStats = async (
  _req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const stats = await orderService.getOrderStats();
    res.status(200).json({ success: true, data: stats });
  } catch (error) {
    next(error);
  }
};

export const getOrderDetail = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const { id } = req.validated!.params as OrderIdParams;
    const order = await orderService.getOrderById(id);

    if (!order) {
      res.status(404).json({ success: false, message: "Order tidak ditemukan" });
      return;
    }

    res.status(200).json({ success: true, data: order });
  } catch (error) {
    next(error);
  }
};

export const updateOrderStatus = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const { id } = req.validated!.params as OrderIdParams;
    const { status, paymentStatus, trackingNumber } = req.body as {
      status: string;
      paymentStatus?: string;
      trackingNumber?: string;
    };

    const updated = await orderService.updateOrderStatus(
      id,
      status,
      paymentStatus,
      trackingNumber,
    );

    res.status(200).json({ success: true, data: updated });
  } catch (error) {
    next(error);
  }
};