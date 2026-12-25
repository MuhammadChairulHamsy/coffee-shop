import { Router, type IRouter } from "express";
import {
  getUserStats,
  getUsers,
  getMe,
  createUser,
  updateUser,
  deleteUser,
  deleteManyUsers,
  exportUsers,
} from "../controllers/user.controller.js";
import { requireAuth } from "../middlewares/require-auth.js";
import { validate } from "../middlewares/validate.js";
import {
  listUsersQuerySchema,
  createUserBodySchema,
  updateUserBodySchema,
  userIdParamSchema,
} from "../schemas/user.schema.js";

const router: IRouter = Router();

router.get("/stats", requireAuth, getUserStats);
router.get(
  "/",
  requireAuth,
  validate({ query: listUsersQuerySchema }),
  getUsers,
);
router.get("/me", requireAuth, getMe);
router.post(
  "/",
  requireAuth,
  validate({ body: createUserBodySchema }),
  createUser,
);
router.patch(
  "/:id",
  requireAuth,
  validate({ params: userIdParamSchema, body: updateUserBodySchema }),
  updateUser,
);


router.delete("/bulk", requireAuth, deleteManyUsers);

router.delete(
  "/:id",
  requireAuth,
  validate({ params: userIdParamSchema }),
  deleteUser,
);

router.get("/export", requireAuth, exportUsers);

export { router as userRouter };
