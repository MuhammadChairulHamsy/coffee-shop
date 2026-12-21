import { Router, type IRouter } from "express";
import multer from "multer";
import { uploadImage } from "../controllers/upload.controller.js";
import { requireAuth } from "../middlewares/require-auth.js";

const router: IRouter = Router();

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 2 * 1024 * 1024 },
});

router.post(
  "/",
  requireAuth,
  upload.single("file"),
  uploadImage,
);

export { router as uploadRouter };