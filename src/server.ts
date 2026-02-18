import dotenv from "dotenv";

dotenv.config();

import app from "./app";
import DB from "./config/db";
import { AppDataSource } from "./config/data-source";

const PORT = process.env.PORT;

const startServer = async () => {
  try {
    await DB.connect();
    await AppDataSource.initialize();
    console.log("DB connected successfully");

    app.listen(PORT, () => {
      console.log(`Server started listening to http://localhost:${PORT}`);
    });
  } catch (error) {
    console.log(error, "DB connection failed");
    process.exit(1);
  }
};

startServer();
