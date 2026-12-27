import { Router, type IRouter } from "express";
import { requireAuth } from "../middlewares/require-auth.js";
import { listAuditLogs } from "../controllers/audit.controller.js";

const router: IRouter = Router();

router.get("/", requireAuth, listAuditLogs);

export default router;