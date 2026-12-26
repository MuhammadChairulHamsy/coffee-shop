import { Router, type IRouter } from "express";
import { requireAuth } from "@/middlewares/require-auth.js";
import { validate } from "../middlewares/validate.js";
import { regenerateBackupCodesBodySchema } from "@/schemas/two-factor.schema.js";
import { regenerateBackupCodes } from "@/controllers/two-factor.controller.js";

const router: IRouter = Router();

router.post(
  "/backup-codes/regenerate",
  requireAuth,
  validate({ body: regenerateBackupCodesBodySchema }),
  regenerateBackupCodes,
);
export default router;
