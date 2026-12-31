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
      res
        .status(404)
        .json({ success: false, message: "Order tidak ditemukan" });
      return;
    }

    res.status(200).json({ success: true, data: order });
  } catch (error) {
    next(error);
  }
};

export const getOrderLabels = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const query = (req.validated?.query ?? {}) as {
      status?: string;
      search?: string;
      range?: string;
      courier?: string;
    };

    const orders = await orderService.getOrdersForLabels(query);

    if (orders.length === 0) {
      res
        .status(200)
        .send(
          `<html><body style="font-family:sans-serif;padding:24px"><h3>Tidak ada pesanan untuk dicetak.</h3></body></html>`,
        );
      return;
    }

    const labelsHtml = orders
      .map(
        (o) => `
        <div class="label">
          <div class="row"><strong>#${o.orderNumber}</strong> <span>${new Date(
            o.createdAt,
          ).toLocaleDateString("id-ID")}</span></div>
          <div class="row"><span>Kurir:</span> <span>${o.courier} — ${
            o.courierService ?? "-"
          }</span></div>
          <div class="row"><span>Resi:</span> <span>${
            o.trackingNumber ?? "Belum tersedia"
          }</span></div>
          <hr />
          <div class="to">
            <div><strong>${o.customerName}</strong></div>
            <div>${o.customerPhone}</div>
            <div>${o.address}</div>
            <div>${o.city} ${o.postalCode ?? ""}</div>
          </div>
          <hr />
          <div class="items">
            ${o.items
              .map(
                (i) =>
                  `<div>${i.quantity}x ${i.productName} ${
                    i.variant ? `(${i.variant})` : ""
                  }</div>`,
              )
              .join("")}
          </div>
        </div>
      `,
      )
      .join("");

    const html = `<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<title>Label Resi Massal</title>
<style>
  * { box-sizing: border-box; }
  body { font-family: Arial, sans-serif; margin: 16px; }
  .grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; }
  .label { border: 1px solid #000; padding: 10px; font-size: 12px; page-break-inside: avoid; }
  .row { display: flex; justify-content: space-between; margin-bottom: 4px; }
  .to { margin: 6px 0; line-height: 1.3; }
  .items { margin-top: 6px; font-size: 11px; }
  @media print {
    body { margin: 0; }
    .grid { gap: 8px; }
  }
</style>
</head>
<body>
  <div class="grid">${labelsHtml}</div>
  <script>
    window.onload = () => window.print();
  </script>
</body>
</html>`;

    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.status(200).send(html);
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


