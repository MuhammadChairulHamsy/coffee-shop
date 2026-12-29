import { Router, type IRouter } from "express";
import { requireAuth } from "../middlewares/require-auth.js";
import {
  getAuditStats,
  listAuditLogs,
} from "../controllers/audit.controller.js";
import { requireAdmin } from "@/middlewares/require-admin.js";

const router: IRouter = Router();

router.get("/", requireAuth, requireAdmin, listAuditLogs);
router.get("/stats", requireAuth, requireAdmin, getAuditStats);

export default router;
