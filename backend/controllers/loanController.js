import Loan from "../models/Loan.js";
import Account from "../models/Account.js";
import Transaction from "../models/Transaction.js";
import generateReference from "../utils/generateReference.js";

// Apply for a loan
export const applyLoan = async (req, res) => {
  try {
    const {
      loanType,
      amount,
      interestRate,
      tenureMonths
    } = req.body;

    if (
      !loanType ||
      !amount ||
      !interestRate ||
      !tenureMonths
    ) {
      return res.status(400).json({
        message:
          "All loan fields are required"
      });
    }

    if (Number(amount) <= 0) {
      return res.status(400).json({
        message:
          "Loan amount must be greater than zero"
      });
    }

    const account =
      await Account.findOne({
        user: req.user._id
      });

    if (!account) {
      return res.status(404).json({
        message: "Account not found"
      });
    }

    const loan = await Loan.create({
      user: req.user._id,
      account: account._id,
      loanType,
      amount: Number(amount),
      interestRate: Number(
        interestRate
      ),
      tenureMonths: Number(
        tenureMonths
      ),
      remainingAmount: Number(
        amount
      ),
      status: "pending"
    });

    res.status(201).json({
      message:
        "Loan application submitted",
      loan
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};


// Get user's loans
export const getMyLoans = async (
  req,
  res
) => {
  try {
    const loans = await Loan.find({
      user: req.user._id
    }).sort({
      createdAt: -1
    });

    res.json(loans);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};


// Get single loan
export const getLoanById = async (
  req,
  res
) => {
  try {
    const loan = await Loan.findOne({
      _id: req.params.id,
      user: req.user._id
    });

    if (!loan) {
      return res.status(404).json({
        message: "Loan not found"
      });
    }

    res.json(loan);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};


// Repay loan
export const repayLoan = async (
  req,
  res
) => {
  try {
    const {
      amount
    } = req.body;

    if (
      !amount ||
      Number(amount) <= 0
    ) {
      return res.status(400).json({
        message:
          "Enter a valid repayment amount"
      });
    }

    const loan = await Loan.findOne({
      _id: req.params.id,
      user: req.user._id
    });

    if (!loan) {
      return res.status(404).json({
        message: "Loan not found"
      });
    }

    if (loan.status !== "approved") {
      return res.status(400).json({
        message:
          "Only approved loans can be repaid"
      });
    }

    const account =
      await Account.findOne({
        user: req.user._id
      });

    if (!account) {
      return res.status(404).json({
        message: "Account not found"
      });
    }

    if (
      account.balance <
      Number(amount)
    ) {
      return res.status(400).json({
        message:
          "Insufficient account balance"
      });
    }

    if (
      Number(amount) >
      loan.remainingAmount
    ) {
      return res.status(400).json({
        message:
          "Repayment exceeds remaining loan amount"
      });
    }

    account.balance -= Number(
      amount
    );

    loan.remainingAmount -=
      Number(amount);

    if (
      loan.remainingAmount === 0
    ) {
      loan.status = "completed";
    }

    await account.save();
    await loan.save();

    const transaction =
      await Transaction.create({
        fromAccount: account._id,
        amount: Number(amount),
        type: "withdraw",
        description:
          "Loan repayment",
        reference:
          generateReference("LOAN")
      });

    res.json({
      message:
        "Loan repayment successful",

      loan,

      transaction
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};