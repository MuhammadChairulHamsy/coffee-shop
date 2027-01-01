import { Router, type IRouter } from "express";
import { requireAuth } from "../middlewares/require-auth.js";
import { validate } from "../middlewares/validate.js";
import {
    createOrderBodySchema,
  listOrdersQuerySchema,
  orderIdParamsSchema,
} from "../schemas/order.schema.js";
import * as orderController from "../controllers/order.controller.js";

const router: IRouter = Router();

router.get(
  "/",
  requireAuth,
  validate({ query: listOrdersQuerySchema }),
  orderController.listOrders,
);
router.get("/stats", requireAuth, orderController.getOrderStats);
router.get(
  "/labels",
  requireAuth,
  validate({ query: listOrdersQuerySchema }),
  orderController.getOrderLabels,
);
router.get(
  "/:id",
  requireAuth,
  validate({ params: orderIdParamsSchema }),
  orderController.getOrderDetail,
);
router.patch(
  "/:id/status",
  requireAuth,
  validate({ params: orderIdParamsSchema }),
  orderController.updateOrderStatus,
);
router.post(
  "/",
  requireAuth,
  validate({ body: createOrderBodySchema }),
  orderController.createOrder,
);

export { router as orderRoutes };
