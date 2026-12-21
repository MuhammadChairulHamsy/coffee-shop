import { Router, type IRouter } from "express";
import { getSettings, updateSettings } from "../controllers/settings.controller.js";
import { requireAuth } from "../middlewares/require-auth.js";
import { validate } from "../middlewares/validate.js";
import { updateSettingsBodySchema } from "../schemas/settings.schema.js";

const router: IRouter = Router();

router.get("/", requireAuth, getSettings);
router.patch("/", requireAuth, validate({ body: updateSettingsBodySchema }), updateSettings);

export { router as settingsRouter };