import { Router, type IRouter } from "express";
import {
  getReviews,
  getReviewStats,
  updateReviewStatus,
  deleteReview,
  exportReviews,
  deleteManyReviews,
  autoModerateReviews,
  replyReview,
} from "../controllers/review.controller.js";
import { requireAuth } from "../middlewares/require-auth.js";
import { validate } from "../middlewares/validate.js";
import {
  listReviewsQuerySchema,
  replyReviewSchema,
  reviewIdParamSchema,
  updateReviewStatusSchema,
} from "../schemas/review.schema.js";

const router: IRouter = Router();

router.get("/stats", requireAuth, getReviewStats);
router.get("/export", requireAuth, exportReviews);
router.post("/auto-moderate", requireAuth, autoModerateReviews);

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

router.patch(
  "/:id/reply",
  requireAuth,
  validate({ params: reviewIdParamSchema, body: replyReviewSchema }),
  replyReview,
);

router.delete("/bulk", requireAuth, deleteManyReviews);

router.delete(
  "/:id",
  requireAuth,
  validate({ params: reviewIdParamSchema }),
  deleteReview,
);

export { router as reviewRouter };
