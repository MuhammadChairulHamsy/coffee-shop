import { Router, type IRouter } from "express";
import { requireAuth } from "../middlewares/require-auth.js";
import { requireAdmin } from "../middlewares/require-admin.js";
import { getOverview } from "../controllers/dashboard.controller.js";

const router: IRouter = Router();
router.get("/overview", requireAuth, requireAdmin, getOverview);

export {router as dashboardRoute} ;