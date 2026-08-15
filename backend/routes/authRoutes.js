import express from "express";

import {
  register,
  login,
  forgotPassword,
  resetPassword
} from "../controllers/authController.js";

import {
  loginLimiter
} from "../middleware/rateLimitMiddleware.js";

const router = express.Router();

router.post(
  "/register",
  register
);

router.post(
  "/login",
  loginLimiter,
  login
);
router.post(
  "/forgot-password",
  forgotPassword
);
router.put(
  "/reset-password/:token",
  resetPassword
);



export default router;