import { Router, type IRouter } from "express";
import { createUser, getUsers, getUserStats } from "../controllers/user.controller.js";
import { requireAuth } from "../middlewares/require-auth.js";
import { validate } from "../middlewares/validate.js";
import { createUserBodySchema, listUsersQuerySchema } from "../schemas/user.schema.js";

const router: IRouter = Router();

router.get("/stats", requireAuth, getUserStats);
router.get("/", requireAuth, validate({ query: listUsersQuerySchema }), getUsers);
router.post(
  "/",
  requireAuth,
  validate({ body: createUserBodySchema }),
  createUser
);


export { router as userRouter };