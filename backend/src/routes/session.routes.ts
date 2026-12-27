import { Router, type IRouter } from "express";
import { requireAuth } from "../middlewares/require-auth.js";
import {
  getUserSessions,
  revokeSession,
  revokeOtherSessions,
} from "../controllers/session.controller.js";

const router: IRouter = Router();

router.get("/", requireAuth, getUserSessions);
router.delete("/:sessionId", requireAuth, revokeSession);
router.post("/revoke-others", requireAuth, revokeOtherSessions);

export default router;
