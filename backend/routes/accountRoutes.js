import express from "express";

import protect
  from "../middleware/authMiddleware.js";

import {
  createAccount,
  getMyAccount
} from "../controllers/accountController.js";

const router = express.Router();


router.post(
  "/",
  protect,
  createAccount
);


router.get(
  "/me",
  protect,
  getMyAccount
);


export default router;