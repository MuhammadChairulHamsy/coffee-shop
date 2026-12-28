import { Router, type IRouter } from "express";
import { getPublicStore } from "../controllers/public.controller.js";

const router: IRouter = Router();
router.get("/store", getPublicStore);
export default router;