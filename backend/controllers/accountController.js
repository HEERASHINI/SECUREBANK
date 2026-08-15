import Account from "../models/Account.js";
import generateAccountNumber
  from "../utils/generateAccountNumber.js";


export const createAccount =
  async (req, res) => {

    try {

      const existing =
        await Account.findOne({
          user: req.user._id
        });

      if (existing) {

        return res.status(400).json({
          message:
            "Account already exists"
        });

      }

      const accountNumber =
        await generateAccountNumber();

      const account =
        await Account.create({
          user: req.user._id,

          accountNumber,

          accountType:
            req.body.accountType ||
            "savings",

          balance: 0,

          status: "active"
        });

      res.status(201).json({
        message:
          "Account created successfully",

        account
      });

    } catch (error) {

      res.status(500).json({
        message: error.message
      });

    }
  };


export const getMyAccount =
  async (req, res) => {

    try {

      const account =
        await Account.findOne({
          user: req.user._id
        }).populate(
          "user",
          "name email phone"
        );

      if (!account) {

        return res.status(404).json({
          message:
            "Bank account not found"
        });

      }

      res.json(account);

    } catch (error) {

      res.status(500).json({
        message: error.message
      });

    }
  };