import { Router } from "express";
import { GetUser } from "./user.service.js";
import { SuccessResponse } from "../../common/index.js";

const router = Router();

router.get("/", async (req, res) => {
  const account = await GetUser(req.headers);
  return SuccessResponse({ res, data: { account } });
});

export default router;
