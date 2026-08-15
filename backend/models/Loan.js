import mongoose from "mongoose";

const loanSchema = new mongoose.Schema(
  {
    user: {
      type:
        mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    account: {
      type:
        mongoose.Schema.Types.ObjectId,
      ref: "Account",
      required: true
    },

    loanType: {
      type: String,
      enum: [
        "personal",
        "education",
        "home",
        "vehicle"
      ],
      required: true
    },

    amount: {
      type: Number,
      required: true,
      min: 1
    },

    interestRate: {
      type: Number,
      required: true
    },

    tenureMonths: {
      type: Number,
      required: true
    },

    remainingAmount: {
      type: Number,
      required: true
    },

    status: {
      type: String,
      enum: [
        "pending",
        "approved",
        "rejected",
        "completed"
      ],
      default: "pending"
    }
  },
  {
    timestamps: true
  }
);

export default mongoose.model(
  "Loan",
  loanSchema
);