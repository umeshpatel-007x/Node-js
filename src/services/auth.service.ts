import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

import { User } from "../entities/User";
import { AppDataSource } from "../config/data-source";

interface UserData {
  name: string;
  email: string;
  password: string;
}

type LoginCreds = Omit<UserData, "name">;

const userRepo = AppDataSource.getRepository(User);

export const signUp = async ({ email, name, password }: UserData) => {
  const existingUser = await userRepo.findOneBy({ email });

  if (existingUser) {
    throw new Error("User already exists!");
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = userRepo.create({
    email,
    name,
    password: hashedPassword
  });

  await userRepo.save(user);

  return {
    message: "User created successfully"
  };
};

export const login = async ({ email, password }: LoginCreds) => {
  const existingUser = await userRepo.findOneBy({ email });

  if (!existingUser) {
    throw new Error("Invalid Credentials!");
  }

  const isMatch = await bcrypt.compare(password, existingUser?.password);

  if (!isMatch) {
    throw new Error("Invalid Credentials!");
  }

  const token = jwt.sign(
    {
      id: existingUser?.id,
      email: existingUser?.email
    },
    process.env.JWT_SECRET as string,
    { expiresIn: "1h" }
  );

  return { token };
};
