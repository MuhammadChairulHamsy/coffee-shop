import { Router, type IRouter } from "express";
import { requireAuth } from "../middlewares/require-auth.js";
import { listAuditLogs } from "../controllers/audit.controller.js";
import { requireAdmin } from "@/middlewares/require-admin.js";

const router: IRouter = Router();

router.get("/", requireAuth, requireAdmin, listAuditLogs);

export default router;
