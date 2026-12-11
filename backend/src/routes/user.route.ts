import { Router, type IRouter } from "express";
import { getUsers, getUserStats } from "../controllers/user.controller.js";
import { requireAuth } from "../middlewares/require-auth.js";
import { validate } from "../middlewares/validate.js";
import { listUsersQuerySchema } from "../schemas/user.schema.js";

const router: IRouter = Router();

router.get("/stats", requireAuth, getUserStats);
router.get("/", requireAuth, validate({ query: listUsersQuerySchema }), getUsers);


export { router as userRouter };