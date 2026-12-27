import { Router, type IRouter } from "express";
import { requireAuth } from "../middlewares/require-auth.js";
import { validate } from "../middlewares/validate.js";
import { sessionParamsSchema } from "../schemas/session.schema.js";
import {
  getUserSessions,
  revokeSession,
  revokeOtherSessions,
} from "../controllers/session.controller.js";

const router: IRouter = Router();

router.get("/", requireAuth, getUserSessions);
router.delete(
  "/:sessionId",
  requireAuth,
  validate({ params: sessionParamsSchema }),
  revokeSession,
);
router.post("/revoke-others", requireAuth, revokeOtherSessions);

export default router;
