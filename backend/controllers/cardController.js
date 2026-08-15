import Card from "../models/Card.js";
import Account from "../models/Account.js";


// Generate unique 16-digit card number
const generateCardNumber = async () => {
  let cardNumber;
  let exists = true;

  while (exists) {
    cardNumber =
      "4" +
      Math.floor(
        100000000000000 +
          Math.random() * 900000000000000
      ).toString();

    exists = await Card.findOne({
      cardNumber
    });
  }

  return cardNumber;
};


// Generate expiry date — 5 years from now
const generateExpiryDate = () => {
  const date = new Date();

  date.setFullYear(
    date.getFullYear() + 5
  );

  const month = String(
    date.getMonth() + 1
  ).padStart(2, "0");

  const year = String(
    date.getFullYear()
  ).slice(-2);

  return `${month}/${year}`;
};


// CREATE CARD
export const createCard = async (
  req,
  res
) => {
  try {
    const account =
      await Account.findOne({
        user: req.user._id
      });

    if (!account) {
      return res.status(404).json({
        message: "Account not found"
      });
    }

    const existingCard =
      await Card.findOne({
        user: req.user._id,
        status: "active"
      });

    if (existingCard) {
      return res.status(400).json({
        message:
          "You already have an active card"
      });
    }

    const cardNumber =
      await generateCardNumber();

    const card =
      await Card.create({
        user: req.user._id,
        account: account._id,
        cardNumber,
        expiryDate:
          generateExpiryDate()
      });

    res.status(201).json({
      message:
        "Card created successfully",
      card
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};


// GET ALL CARDS
export const getMyCards = async (
  req,
  res
) => {
  try {
    const cards =
      await Card.find({
        user: req.user._id
      }).select("-__v");

    res.json(cards);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};


// GET CARD BY ID
export const getCardById = async (
  req,
  res
) => {
  try {
    const card =
      await Card.findOne({
        _id: req.params.id,
        user: req.user._id
      }).select("-__v");

    if (!card) {
      return res.status(404).json({
        message: "Card not found"
      });
    }

    res.json(card);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};


// BLOCK CARD
export const blockCard = async (
  req,
  res
) => {
  try {
    const card =
      await Card.findOne({
        _id: req.params.id,
        user: req.user._id
      });

    if (!card) {
      return res.status(404).json({
        message: "Card not found"
      });
    }

    if (card.status === "closed") {
      return res.status(400).json({
        message:
          "Closed cards cannot be blocked"
      });
    }

    if (card.status === "blocked") {
      return res.status(400).json({
        message:
          "Card is already blocked"
      });
    }

    card.status = "blocked";

    await card.save();

    res.json({
      message:
        "Card blocked successfully",
      card
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};


// UNBLOCK CARD
export const unblockCard = async (
  req,
  res
) => {
  try {
    const card =
      await Card.findOne({
        _id: req.params.id,
        user: req.user._id
      });

    if (!card) {
      return res.status(404).json({
        message: "Card not found"
      });
    }

    if (card.status === "closed") {
      return res.status(400).json({
        message:
          "Closed cards cannot be unblocked"
      });
    }

    if (card.status === "active") {
      return res.status(400).json({
        message:
          "Card is already active"
      });
    }

    card.status = "active";

    await card.save();

    res.json({
      message:
        "Card unblocked successfully",
      card
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};


// CLOSE CARD
export const closeCard = async (
  req,
  res
) => {
  try {
    const card =
      await Card.findOne({
        _id: req.params.id,
        user: req.user._id
      });

    if (!card) {
      return res.status(404).json({
        message: "Card not found"
      });
    }

    if (card.status === "closed") {
      return res.status(400).json({
        message:
          "Card is already closed"
      });
    }

    card.status = "closed";

    await card.save();

    res.json({
      message:
        "Card closed successfully",
      card
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};