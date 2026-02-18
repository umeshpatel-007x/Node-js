import { Router } from "express";

import { asyncHandler } from "../middlewares/asyncHandler.middleware";
import { validate } from "../middlewares/validate.middleware";
import { createUserSchema } from "../validators/user.validator";
import * as authController from "../Controller/auth.controller";

const router = Router();

router.post("/login", asyncHandler(authController.login));
router.post("/sign-up", validate(createUserSchema), asyncHandler(authController.signUp));

export default router;
