import { Router } from "express";
import {
  getUsers,
  createUser,
  getUserById,
  deleteUser,
  updateUser
} from "../Controller/user.controller";

import { validate } from "../middlewares/validate.middleware";
import { asyncHandler } from "../middlewares/asyncHandler.middleware";
import { createUserSchema, updateUserSchema } from "../validators/user.validator";
import { verifyToken } from "../middlewares/auth.middleware";

const router = Router();

router.get("/getUsers/:id", verifyToken, getUserById);
router.delete("/deleteUser/:id", verifyToken, deleteUser);
router.get("/getUsers", verifyToken, asyncHandler(getUsers));
// router.post("/createUser", validate(createUserSchema), asyncHandler(createUser));
router.put("/updateUser/:id", verifyToken, validate(updateUserSchema), asyncHandler(updateUser));

export default router;
