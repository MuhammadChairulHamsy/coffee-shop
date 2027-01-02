import { Router, type IRouter } from "express";
import { requireAuth } from "../middlewares/require-auth.js";
import {
  exportAudit,
  getAuditStats,
  listAuditLogs,
} from "../controllers/audit.controller.js";
import { requireAdmin } from "@/middlewares/require-admin.js";

const router: IRouter = Router();

router.get("/", requireAuth, requireAdmin, listAuditLogs);
router.get("/stats", requireAuth, requireAdmin, getAuditStats);
router.get("/export", requireAuth, requireAdmin, exportAudit);

export default router;
