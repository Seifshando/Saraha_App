import express from "express";
import { PORT } from "../config/config.service.js";
import { authRouter, messageRouter, userRouter } from "./module/index.js";
import { globalErrorHandling, sendEmail } from "./common/index.js";
import { checkConnection, connectDB } from "./DB/index.js";
import cors from "cors";
import { resolve } from "node:path";

async function bootstrap() {
  const app = express();

  app.use(
    cors({
      origin: "http://localhost:5173", // اللينك بتاع الـ React بتاعك
      credentials: true,
      methods: ["GET", "POST", "PATCH", "DELETE", "PUT"],
      allowedHeaders: ["Content-Type", "Authorization"],
    }),
  );
  app.use(express.json());
  app.use("/uploads", express.static(resolve("../uploads/")));

  //DB
  await connectDB();
  await checkConnection();

  // Application Routing
  app.use("/auth", authRouter);
  app.use("/user", userRouter);
  app.use("/message", messageRouter);

  app.use(globalErrorHandling);

  app.get("/", (req, res) => res.send("Hello World!"));
  app.listen(PORT, () => console.log(`Example app listening on PORT ${PORT}!`));
}

export default bootstrap;
