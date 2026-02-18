import "reflect-metadata";
import dotenv from "dotenv";
import { DataSource } from "typeorm";

import { User } from "../entities/User";
import { Todos } from "../entities/Todos";

dotenv.config();

export const AppDataSource = new DataSource({
  type: "postgres",
  host: process.env.DB_HOST || "",
  port: 5432,
  username: process.env.DB_USER || "",
  password: "",
  database: process.env.DB_NAME || "node_ts_db",
  entities: [User, Todos],
  synchronize: true
});
