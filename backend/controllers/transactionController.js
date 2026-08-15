import mongoose from "mongoose";

import Account from "../models/Account.js";

import Transaction
  from "../models/Transaction.js";

import Notification
  from "../models/Notification.js";

import generateReference
  from "../utils/generateReference.js";

import PDFDocument
  from "pdfkit";


// ==========================================
// TRANSFER MONEY
// ==========================================

export const transferMoney =
  async (req, res) => {

    const session =
      await mongoose.startSession();

    try {

      const {
        receiverAccountNumber,
        amount,
        description
      } = req.body;

      const transferAmount =
        Number(amount);


      if (
        !receiverAccountNumber ||
        !transferAmount ||
        transferAmount <= 0
      ) {

        return res.status(400).json({
          message:
            "Enter valid transfer details"
        });

      }


      if (
        !Number.isFinite(
          transferAmount
        )
      ) {

        return res.status(400).json({
          message:
            "Invalid transfer amount"
        });

      }


      let createdTransaction;


      await session.withTransaction(
        async () => {

          // Find sender
          const sender =
            await Account.findOne({
              user: req.user._id
            }).session(session);


          if (!sender) {

            throw new Error(
              "Sender account not found"
            );

          }


          // Check sender status
          if (
            sender.status !==
            "active"
          ) {

            throw new Error(
              "Sender account is not active"
            );

          }


          // Find receiver
          const receiver =
            await Account.findOne({
              accountNumber:
                receiverAccountNumber
            }).session(session);


          if (!receiver) {

            throw new Error(
              "Receiver account not found"
            );

          }


          if (
            receiver.status !==
            "active"
          ) {

            throw new Error(
              "Receiver account is not active"
            );

          }


          // Prevent self transfer
          if (
            sender._id.equals(
              receiver._id
            )
          ) {

            throw new Error(
              "You cannot transfer money to your own account"
            );

          }


          // Check balance
          if (
            sender.balance <
            transferAmount
          ) {

            throw new Error(
              "Insufficient balance"
            );

          }


          // Debit sender
          sender.balance -=
            transferAmount;


          // Credit receiver
          receiver.balance +=
            transferAmount;


          await sender.save({
            session
          });


          await receiver.save({
            session
          });


          // Create transaction
          const transactions =
            await Transaction.create(
              [
                {
                  fromAccount:
                    sender._id,

                  toAccount:
                    receiver._id,

                  amount:
                    transferAmount,

                  type:
                    "transfer",

                  description:
                    description ||
                    "Money transfer",

                  reference:
                    generateReference(
                      "TRF"
                    ),

                  status:
                    "completed"
                }
              ],
              {
                session
              }
            );


          createdTransaction =
            transactions[0];


          // Sender notification
          await Notification.create(
            [
              {
                user:
                  sender.user,

                title:
                  "Money Transferred",

                message:
                  `₹${transferAmount} was transferred from your account.`,

                type:
                  "transaction"
              }
            ],
            {
              session
            }
          );


          // Receiver notification
          await Notification.create(
            [
              {
                user:
                  receiver.user,

                title:
                  "Money Received",

                message:
                  `₹${transferAmount} was credited to your account.`,

                type:
                  "transaction"
              }
            ],
            {
              session
            }
          );

        }
      );


      res.status(200).json({

        success: true,

        message:
          "Transfer successful",

        transaction:
          createdTransaction

      });


    } catch (error) {

      res.status(400).json({
        success: false,

        message:
          error.message
      });

    } finally {

      await session.endSession();

    }
  };


// ==========================================
// DEPOSIT
// ==========================================

export const depositMoney =
  async (req, res) => {

    const session =
      await mongoose.startSession();

    try {

      const amount =
        Number(req.body.amount);


      if (
        !Number.isFinite(amount) ||
        amount <= 0
      ) {

        return res.status(400).json({
          message:
            "Enter a valid deposit amount"
        });

      }


      let transaction;


      await session.withTransaction(
        async () => {

          const account =
            await Account.findOne({
              user: req.user._id
            }).session(session);


          if (!account) {
            throw new Error(
              "Account not found"
            );
          }


          if (
            account.status !==
            "active"
          ) {

            throw new Error(
              "Account is not active"
            );

          }


          account.balance += amount;


          await account.save({
            session
          });


          const records =
            await Transaction.create(
              [
                {
                  toAccount:
                    account._id,

                  amount,

                  type:
                    "deposit",

                  description:
                    "Cash deposit",

                  reference:
                    generateReference(
                      "DEP"
                    ),

                  status:
                    "completed"
                }
              ],
              {
                session
              }
            );


          transaction =
            records[0];


          await Notification.create(
            [
              {
                user:
                  req.user._id,

                title:
                  "Deposit Successful",

                message:
                  `₹${amount} has been added to your account.`,

                type:
                  "transaction"
              }
            ],
            {
              session
            }
          );

        }
      );


      res.json({

        success: true,

        message:
          "Deposit successful",

        transaction

      });


    } catch (error) {

      res.status(400).json({
        message:
          error.message
      });

    } finally {

      await session.endSession();

    }
  };


// ==========================================
// WITHDRAW
// ==========================================

export const withdrawMoney =
  async (req, res) => {

    const session =
      await mongoose.startSession();

    try {

      const amount =
        Number(req.body.amount);


      if (
        !Number.isFinite(amount) ||
        amount <= 0
      ) {

        return res.status(400).json({
          message:
            "Enter a valid withdrawal amount"
        });

      }


      let transaction;


      await session.withTransaction(
        async () => {

          const account =
            await Account.findOne({
              user: req.user._id
            }).session(session);


          if (!account) {
            throw new Error(
              "Account not found"
            );
          }


          if (
            account.status !==
            "active"
          ) {

            throw new Error(
              "Account is not active"
            );

          }


          if (
            account.balance <
            amount
          ) {

            throw new Error(
              "Insufficient balance"
            );

          }


          account.balance -= amount;


          await account.save({
            session
          });


          const records =
            await Transaction.create(
              [
                {
                  fromAccount:
                    account._id,

                  amount,

                  type:
                    "withdraw",

                  description:
                    "Cash withdrawal",

                  reference:
                    generateReference(
                      "WTH"
                    ),

                  status:
                    "completed"
                }
              ],
              {
                session
              }
            );


          transaction =
            records[0];


          await Notification.create(
            [
              {
                user:
                  req.user._id,

                title:
                  "Withdrawal Successful",

                message:
                  `₹${amount} was withdrawn from your account.`,

                type:
                  "transaction"
              }
            ],
            {
              session
            }
          );

        }
      );


      res.json({

        success: true,

        message:
          "Withdrawal successful",

        transaction

      });


    } catch (error) {

      res.status(400).json({
        message:
          error.message
      });

    } finally {

      await session.endSession();

    }
  };


// ==========================================
// GET TRANSACTIONS
// ==========================================

export const getTransactions =
  async (req, res) => {

    try {

      const account =
        await Account.findOne({
          user: req.user._id
        });


      if (!account) {

        return res.status(404).json({
          message:
            "Account not found"
        });

      }


      const transactions =
        await Transaction.find({
          $or: [
            {
              fromAccount:
                account._id
            },

            {
              toAccount:
                account._id
            }
          ]
        })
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
        message:
          error.message
      });

    }
  };


// ==========================================
// PDF STATEMENT
// ==========================================

export const downloadStatement =
  async (req, res) => {

    try {

      const account =
        await Account.findOne({
          user: req.user._id
        });


      if (!account) {

        return res.status(404).json({
          message:
            "Account not found"
        });

      }


      const transactions =
        await Transaction.find({
          $or: [
            {
              fromAccount:
                account._id
            },

            {
              toAccount:
                account._id
            }
          ]
        })
        .sort({
          createdAt: -1
        });


      const doc =
        new PDFDocument({
          margin: 50
        });


      res.setHeader(
        "Content-Type",
        "application/pdf"
      );


      res.setHeader(
        "Content-Disposition",
        "attachment; filename=securebank-statement.pdf"
      );


      doc.pipe(res);


      doc
        .fontSize(22)
        .text(
          "SecureBank",
          {
            align: "center"
          }
        );


      doc.moveDown();


      doc
        .fontSize(12)
        .text(
          `Account Number: ${account.accountNumber}`
        );


      doc.text(
        `Account Type: ${account.accountType}`
      );


      doc.text(
        `Balance: ₹${account.balance.toFixed(2)}`
      );


      doc.moveDown();


      doc
        .fontSize(16)
        .text(
          "Transaction Statement"
        );


      doc.moveDown();


      transactions.forEach(
        (transaction) => {

          doc
            .fontSize(10)
            .text(
              `Reference: ${transaction.reference}`
            );

          doc.text(
            `Type: ${transaction.type}`
          );

          doc.text(
            `Amount: ₹${transaction.amount}`
          );

          doc.text(
            `Status: ${transaction.status}`
          );

          doc.text(
            `Date: ${new Date(
              transaction.createdAt
            ).toLocaleString()}`
          );

          doc.text(
            `Description: ${
              transaction.description ||
              "-"
            }`
          );

          doc.moveDown();

        }
      );


      doc.end();

    } catch (error) {

      res.status(500).json({
        message:
          error.message
      });

    }
  };