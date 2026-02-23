import { Router } from "express";
import { login, signup } from "./index.js";
import { SuccessResponse } from "../../common/index.js";

const router = Router(); //app

router.post("/signup", async (req, res) => {
  const account = await signup(req.body);
  return SuccessResponse({ res, status: 201, data: { account } });
});

router.post("/login", async (req, res) => {
  const account = await login(req.body, `${req.protocol}://${req.host}`);
  return SuccessResponse({ res, data: { account, } });
});

export default router;
