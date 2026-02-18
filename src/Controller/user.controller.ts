import type { Request, Response } from "express";
import { AppDataSource } from "../config/data-source";
import { User } from "../entities/User";

const userRepo = AppDataSource.getRepository(User);

export const getUsers = async (req: Request, res: Response) => {
  const users = await userRepo.find();
  res.json(users);
};

export const createUser = async (req: Request, res: Response) => {
  const user = userRepo.create(req.body);
  const savedUser = await userRepo.save(user);

  res.status(201).json(savedUser);
};

export const getUserById = async (req: Request, res: Response) => {
  const user = await userRepo.findOneBy({ id: Number(req.params.id) });

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  res.json(user);
};

export const updateUser = async (req: Request<{ id: string }>, res: Response) => {
  const id = Number(req.params.id);

  if (Number.isNaN(id)) {
    return res.status(400).json({ message: "Invalid user ID" });
  }

  const user = await userRepo.findOneBy({ id });

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  userRepo.merge(user, req.body);

  const updatedUser = await userRepo.save(user);

  return res.status(200).json({
    message: "User updated successfully",
    data: updatedUser
  });
};

export const deleteUser = async (req: Request, res: Response) => {
  const id = Number(req.params.id);

  if (!id) {
    return res.status(400).json({ message: "Invalid user id" });
  }

  await userRepo.delete(id);

  return res.status(200).json({
    message: "User removed successfully"
  });
};
