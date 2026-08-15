import express from "express";

import protect
  from "../middleware/authMiddleware.js";

import {
  transferMoney,
  depositMoney,
  withdrawMoney,
  getTransactions,
  downloadStatement
} from "../controllers/transactionController.js";

const router = express.Router();


router.post(
  "/transfer",
  protect,
  transferMoney
);


router.post(
  "/deposit",
  protect,
  depositMoney
);


router.post(
  "/withdraw",
  protect,
  withdrawMoney
);


router.get(
  "/",
  protect,
  getTransactions
);


router.get(
  "/statement",
  protect,
  downloadStatement
);


export default router;