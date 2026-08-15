import express from "express";

import protect
  from "../middleware/authMiddleware.js";

import adminOnly
  from "../middleware/adminMiddleware.js";

import {
  getDashboardStats,
  getAllUsers,
  blockUser,
  unblockUser,
  getAllAccounts,
  blockAccount,
  unblockAccount,
  getAllTransactions,
  getAllLoans,
  approveLoan,
  rejectLoan
} from "../controllers/adminController.js";

const router = express.Router();


// Every route below requires admin
router.use(protect);
router.use(adminOnly);


// Dashboard
router.get(
  "/dashboard",
  getDashboardStats
);


// Users
router.get(
  "/users",
  getAllUsers
);

router.put(
  "/users/:id/block",
  blockUser
);

router.put(
  "/users/:id/unblock",
  unblockUser
);


// Accounts
router.get(
  "/accounts",
  getAllAccounts
);

router.put(
  "/accounts/:id/block",
  blockAccount
);

router.put(
  "/accounts/:id/unblock",
  unblockAccount
);


// Transactions
router.get(
  "/transactions",
  getAllTransactions
);


// Loans
router.get(
  "/loans",
  getAllLoans
);

router.put(
  "/loans/:id/approve",
  approveLoan
);

router.put(
  "/loans/:id/reject",
  rejectLoan
);


export default router;