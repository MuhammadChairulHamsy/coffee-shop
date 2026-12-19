import { Router, type IRouter } from "express";
import {
  getReviews,
  getReviewStats,
  updateReviewStatus,
  deleteReview,
  exportReviews,
  deleteManyReviews,
} from "../controllers/review.controller.js";
import { requireAuth } from "../middlewares/require-auth.js";
import { validate } from "../middlewares/validate.js";
import {
  listReviewsQuerySchema,
  reviewIdParamSchema,
  updateReviewStatusSchema,
} from "../schemas/review.schema.js";

const router: IRouter = Router();

router.get("/stats", requireAuth, getReviewStats);
router.get(
  "/",
  requireAuth,
  validate({ query: listReviewsQuerySchema }),
  getReviews,
);
router.patch(
  "/:id/status",
  requireAuth,
  validate({ params: reviewIdParamSchema, body: updateReviewStatusSchema }),
  updateReviewStatus,
);

router.delete("/bulk", requireAuth, deleteManyReviews);

router.delete(
  "/:id",
  requireAuth,
  validate({ params: reviewIdParamSchema }),
  deleteReview,
);

router.get("/export", requireAuth, exportReviews);

export { router as reviewRouter };