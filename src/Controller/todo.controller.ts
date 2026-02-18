import { Response, Request } from "express";

import * as todoServices from "../services/todos.service";

export const CreateTodo = async (req: Request, res: Response) => {
  const result = await todoServices.CreateTodo(req.body);

  res.status(201).json(result);
};

export const getTodos = async (req: Request, res: Response) => {
  const result = await todoServices.getTodos();

  res.status(200).json(result);
};

export const getOneTodo = async (req: Request, res: Response) => {
  const id = Number(req.params.id);

  if (!id) {
    return res.status(400).json({ message: "Todo not found" });
  }

  const result = await todoServices.getTodo(id);

  res.status(200).json(result);
};

export const updateTodo = async (req: Request, res: Response) => {
  const id = Number(req.params.id);

  if (!id) {
    return res.status(400).json({ message: "Todo not found" });
  }

  const result = await todoServices.UpdateTodo(id, req.body);

  res.status(200).json(result);
};

export const deleteTodo = async (req: Request, res: Response) => {
  const id = Number(req.params.id);

  if (!id) {
    return res.status(400).json({ message: "Todo not found" });
  }

  const result = await todoServices.deleteTodo(id);

  res.status(200).json(result);
};
