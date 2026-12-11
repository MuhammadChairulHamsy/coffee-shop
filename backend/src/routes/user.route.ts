import { Router, type IRouter } from "express";
import { createUser, getUsers, getUserStats, updateUser } from "../controllers/user.controller.js";
import { requireAuth } from "../middlewares/require-auth.js";
import { validate } from "../middlewares/validate.js";
import { createUserBodySchema, listUsersQuerySchema, updateUserBodySchema, userIdParamSchema } from "../schemas/user.schema.js";

const router: IRouter = Router();

router.get("/stats", requireAuth, getUserStats);
router.get("/", requireAuth, validate({ query: listUsersQuerySchema }), getUsers);
router.post(
  "/",
  requireAuth,
  validate({ body: createUserBodySchema }),
  createUser
);
router.patch(
  "/:id",
  requireAuth,
  validate({ params: userIdParamSchema, body: updateUserBodySchema }),
  updateUser
);


export { router as userRouter };