import { Router } from "express";
import {
  confirmEmail,
  login,
  loginWithGmail,
  requestForgotPassword,
  resendEmail,
  resetForgotPassword,
  signup,
  signupWithGmail,
  verifyForgotPassword,
} from "./index.js";
import { SuccessResponse } from "../../common/index.js";
import * as validators from "./auth.validation.js";
import { validation } from "../../middleware/validation.middleware.js";

const router = Router(); //app

router.post(
  "/signup",
  validation(validators.signupSchema),
  async (req, res) => {
    const account = await signup(req.body);
    return SuccessResponse({ res, status: 201, data: { account } });
  },
);

router.post("/login", 
  validation(validators.loginSchema), 
  async (req, res) => {
  const credentials = await login(req.body, `${req.protocol}://${req.host}`);
  return SuccessResponse({ res, data: { ...credentials } });
});

router.patch(
  "/confirm-email",
  validation(validators.confirmEmailSchema),
  async (req, res) => {
    const account = await confirmEmail(req.body);
    return SuccessResponse({ res });
  },
);

router.patch(
  "/resend-confirm-email",
  validation(validators.resendConfirmEmailSchema),
  async (req, res) => {
    const account = await resendEmail(req.body);
    return SuccessResponse({ res });
  },
);

router.post(
  "/request-forgot-password",
  validation(validators.resendConfirmEmailSchema),
  async (req, res) => {
    const account = await requestForgotPassword(req.body);
    return SuccessResponse({ res });
  },
);

router.patch(
  "/verify-forgot-password",
  validation(validators.confirmEmailSchema),
  async (req, res) => {
    const account = await verifyForgotPassword(req.body);
    return SuccessResponse({ res });
  },
);

router.patch(
  "/reset-forgot-password",
  validation(validators.resetPasswordSchema),
  async (req, res) => {
    const account = await resetForgotPassword(req.body);
    return SuccessResponse({ res });
  },
);

router.post("/signup/gmail", async (req, res) => {
  const message = await signupWithGmail(req.body);
  return SuccessResponse({ res, status: 201, data: { message } });
});

router.post("/login/gmail", async (req, res) => {
  const message = await loginWithGmail(
    req.body,
    `${req.protocol}://${req.host}`,
  );
  return SuccessResponse({ res, data: { message } });
});

export default router;
