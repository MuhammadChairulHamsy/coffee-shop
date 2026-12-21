import { Router, type IRouter } from "express";
import { getSettings, updateSettings } from "../controllers/setting.controller.js";
import { requireAuth } from "../middlewares/require-auth.js";
import { validate } from "../middlewares/validate.js";
import { updateSettingsBodySchema } from "../schemas/setting.schema.js";

const router: IRouter = Router();

router.get("/", requireAuth, getSettings);
router.patch("/", requireAuth, validate({ body: updateSettingsBodySchema }), updateSettings);

export { router as settingsRouter };