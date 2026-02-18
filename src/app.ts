import express from "express";
import cors from "cors";
import type { Request, Response } from "express";

import authRouter from "./Routes/auth.router";
import userRouter from "./Routes/user.routes";
import todoRouter from "./Routes/todo.routes";

import { globalErrorHandler } from "./middlewares/globalErrorHandler.middleware";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req: Request, res: Response) => {
  res.status(200).json({ message: "Node js app running" });
});

app.use("/api/v1", userRouter);
app.use("/api/v1", authRouter);
app.use("/api/v1", todoRouter);

app.use(globalErrorHandler);

export default app;
