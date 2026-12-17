import { Router, type IRouter } from "express";
import {
  getPromos,
  getPromoStats,
  createPromo,
  updatePromo,
  deletePromo,
  deleteManyPromos,
  exportPromos,
} from "../controllers/promo.controller.js";
import { requireAuth } from "../middlewares/require-auth.js";
import { validate } from "../middlewares/validate.js";
import {
  listPromosQuerySchema,
  createPromoBodySchema,
  updatePromoBodySchema,
  promoIdParamSchema,
} from "../schemas/promo.schema.js";

const router: IRouter = Router();

router.get("/stats", requireAuth, getPromoStats);
router.get(
  "/",
  requireAuth,
  validate({ query: listPromosQuerySchema }),
  getPromos,
);
router.post("/", requireAuth, validate({ body: createPromoBodySchema }), createPromo);
router.patch(
  "/:id",
  requireAuth,
  validate({ params: promoIdParamSchema, body: updatePromoBodySchema }),
  updatePromo,
);

router.delete("/bulk", requireAuth, deleteManyPromos);

router.delete(
  "/:id",
  requireAuth,
  validate({ params: promoIdParamSchema }),
  deletePromo,
);

router.get("/export", requireAuth, exportPromos);

export { router as promoRouter };