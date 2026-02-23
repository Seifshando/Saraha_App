import express from "express";
import { PORT } from "../config/config.service.js";
import { authRouter, userRouter } from "./module/index.js";
import { globalErrorHandling } from "./common/index.js";
import { connectDB } from "./DB/index.js";

async function bootstrap() {
  const app = express();
  app.use(express.json());

  //DB
  await connectDB();

  // Application Routing
  app.use("/auth", authRouter);
  app.use("/user", userRouter);

  app.use(globalErrorHandling);

  app.get("/", (req, res) => res.send("Hello World!"));
  app.listen(PORT, () => console.log(`Example app listening on PORT ${PORT}!`));
}

export default bootstrap;
