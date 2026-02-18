import { Router } from "express";

import * as todoController from "../Controller/todo.controller";
import { verifyToken } from "../middlewares/auth.middleware";

const router = Router();

router.get("/getTodos", verifyToken, todoController.getTodos);
router.get("/update-todo", verifyToken, todoController.updateTodo);
router.post("/create-todo", verifyToken, todoController.CreateTodo);
router.get("/getTodos/:id", verifyToken, todoController.getOneTodo);
router.get("/deleteTodo/:id", verifyToken, todoController.deleteTodo);

export default router;
