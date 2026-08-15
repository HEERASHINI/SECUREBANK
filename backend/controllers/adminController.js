import User from "../models/User.js";
import Account from "../models/Account.js";
import Transaction from "../models/Transaction.js";
import Loan from "../models/Loan.js";


// Dashboard statistics
export const getDashboardStats =
  async (req, res) => {
    try {
      const users =
        await User.countDocuments({
          role: "customer"
        });

      const accounts =
        await Account.countDocuments();

      const transactions =
        await Transaction.countDocuments();

      const pendingLoans =
        await Loan.countDocuments({
          status: "pending"
        });

      const balanceResult =
        await Account.aggregate([
          {
            $group: {
              _id: null,
              totalBalance: {
                $sum: "$balance"
              }
            }
          }
        ]);

      const totalBalance =
        balanceResult.length > 0
          ? balanceResult[0].totalBalance
          : 0;

      res.json({
        users,
        accounts,
        transactions,
        pendingLoans,
        totalBalance
      });
    } catch (error) {
      res.status(500).json({
        message: error.message
      });
    }
  };


// Get all users
export const getAllUsers =
  async (req, res) => {
    try {
      const users =
        await User.find()
          .select("-password")
          .sort({
            createdAt: -1
          });

      res.json(users);
    } catch (error) {
      res.status(500).json({
        message: error.message
      });
    }
  };


// Block user
export const blockUser =
  async (req, res) => {
    try {
      const user =
        await User.findById(
          req.params.id
        );

      if (!user) {
        return res.status(404).json({
          message: "User not found"
        });
      }

      user.isBlocked = true;

      await user.save();

      res.json({
        message:
          "User blocked successfully"
      });
    } catch (error) {
      res.status(500).json({
        message: error.message
      });
    }
  };


// Unblock user
export const unblockUser =
  async (req, res) => {
    try {
      const user =
        await User.findById(
          req.params.id
        );

      if (!user) {
        return res.status(404).json({
          message: "User not found"
        });
      }

      user.isBlocked = false;

      await user.save();

      res.json({
        message:
          "User unblocked successfully"
      });
    } catch (error) {
      res.status(500).json({
        message: error.message
      });
    }
  };


// Get all accounts
export const getAllAccounts =
  async (req, res) => {
    try {
      const accounts =
        await Account.find()
          .populate(
            "user",
            "name email phone"
          )
          .sort({
            createdAt: -1
          });

      res.json(accounts);
    } catch (error) {
      res.status(500).json({
        message: error.message
      });
    }
  };


// Block bank account
export const blockAccount =
  async (req, res) => {
    try {
      const account =
        await Account.findById(
          req.params.id
        );

      if (!account) {
        return res.status(404).json({
          message:
            "Account not found"
        });
      }

      account.status = "blocked";

      await account.save();

      res.json({
        message:
          "Account blocked successfully"
      });
    } catch (error) {
      res.status(500).json({
        message: error.message
      });
    }
  };


// Unblock bank account
export const unblockAccount =
  async (req, res) => {
    try {
      const account =
        await Account.findById(
          req.params.id
        );

      if (!account) {
        return res.status(404).json({
          message:
            "Account not found"
        });
      }

      account.status = "active";

      await account.save();

      res.json({
        message:
          "Account unblocked successfully"
      });
    } catch (error) {
      res.status(500).json({
        message: error.message
      });
    }
  };


// Get all transactions
export const getAllTransactions =
  async (req, res) => {
    try {
      const transactions =
        await Transaction.find()
          .populate(
            "fromAccount",
            "accountNumber"
          )
          .populate(
            "toAccount",
            "accountNumber"
          )
          .sort({
            createdAt: -1
          });

      res.json(transactions);
    } catch (error) {
      res.status(500).json({
        message: error.message
      });
    }
  };


// Get all loans
export const getAllLoans =
  async (req, res) => {
    try {
      const loans =
        await Loan.find()
          .populate(
            "user",
            "name email"
          )
          .populate(
            "account",
            "accountNumber"
          )
          .sort({
            createdAt: -1
          });

      res.json(loans);
    } catch (error) {
      res.status(500).json({
        message: error.message
      });
    }
  };


// Approve loan
export const approveLoan =
  async (req, res) => {
    try {
      const loan =
        await Loan.findById(
          req.params.id
        );

      if (!loan) {
        return res.status(404).json({
          message: "Loan not found"
        });
      }

      if (loan.status !== "pending") {
        return res.status(400).json({
          message:
            "Loan is not pending"
        });
      }

      loan.status = "approved";

      await loan.save();

      res.json({
        message:
          "Loan approved successfully",
        loan
      });
    } catch (error) {
      res.status(500).json({
        message: error.message
      });
    }
  };


// Reject loan
export const rejectLoan =
  async (req, res) => {
    try {
      const loan =
        await Loan.findById(
          req.params.id
        );

      if (!loan) {
        return res.status(404).json({
          message: "Loan not found"
        });
      }

      loan.status = "rejected";

      await loan.save();

      res.json({
        message:
          "Loan rejected successfully"
      });
    } catch (error) {
      res.status(500).json({
        message: error.message
      });
    }
  };