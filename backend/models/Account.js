import mongoose from "mongoose";

const accountSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true
    },

    accountNumber: {
      type: String,
      required: true,
      unique: true
    },

    accountType: {
      type: String,
      enum: ["savings", "current"],
      default: "savings"
    },

    balance: {
      type: Number,
      default: 0,
      min: 0
    },

    status: {
      type: String,
      enum: [
        "active",
        "blocked",
        "closed"
      ],
      default: "active"
    }
  },
  {
    timestamps: true
  }
);

export default mongoose.model(
  "Account",
  accountSchema
);