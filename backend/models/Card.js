import mongoose from "mongoose";

const cardSchema = new mongoose.Schema(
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

    cardNumber: {
      type: String,
      required: true,
      unique: true
    },

    cardType: {
      type: String,
      enum: ["debit"],
      default: "debit"
    },

    expiryDate: {
      type: String,
      required: true
    },

    status: {
      type: String,
      enum: [
        "active",
        "blocked",
        "expired"
      ],
      default: "active"
    },

    dailyLimit: {
      type: Number,
      default: 50000
    }
  },
  {
    timestamps: true
  }
);

export default mongoose.model(
  "Card",
  cardSchema
);