import mongoose from "mongoose";

const transactionSchema =
  new mongoose.Schema(
    {
      fromAccount: {
        type:
          mongoose.Schema.Types.ObjectId,
        ref: "Account",
        default: null
      },

      toAccount: {
        type:
          mongoose.Schema.Types.ObjectId,
        ref: "Account",
        default: null
      },

      amount: {
        type: Number,
        required: true,
        min: 0
      },

      type: {
        type: String,
        enum: [
          "transfer",
          "deposit",
          "withdraw",
          "loan_repayment"
        ],
        required: true
      },

      description: {
        type: String,
        default: ""
      },

      reference: {
        type: String,
        required: true,
        unique: true
      },

      status: {
        type: String,
        enum: [
          "pending",
          "completed",
          "failed"
        ],
        default: "completed"
      }
    },
    {
      timestamps: true
    }
  );

export default mongoose.model(
  "Transaction",
  transactionSchema
);