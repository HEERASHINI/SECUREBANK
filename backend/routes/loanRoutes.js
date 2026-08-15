import express from "express";

import protect
  from "../middleware/authMiddleware.js";

import {
  applyLoan,
  getMyLoans,
  getLoanById,
  repayLoan
} from "../controllers/loanController.js";

const router = express.Router();


// Apply for loan
router.post(
  "/apply",
  protect,
  applyLoan
);


// Get all user's loans
router.get(
  "/",
  protect,
  getMyLoans
);


// Get one loan
router.get(
  "/:id",
  protect,
  getLoanById
);


// Repay loan
router.post(
  "/:id/repay",
  protect,
  repayLoan
);


export default router;