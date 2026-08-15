import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import Account from "../models/Account.js";
import crypto from "crypto";
import sendEmail from "../utils/sendEmail.js";

const generateToken = (id) => {
  return jwt.sign(
    { id },
    process.env.JWT_SECRET,
    {
      expiresIn: "1d"
    }
  );
};

const generateAccountNumber = () => {
  return (
    "10" +
    Math.floor(
      1000000000 + Math.random() * 9000000000
    ).toString()
  );
};

export const register = async (req, res) => {
  try {
    const {
      name,
      email,
      phone,
      password
    } = req.body;

    if (!name || !email || !phone || !password) {
      return res.status(400).json({
        message: "All fields are required"
      });
    }

    const existingUser = await User.findOne({
      email
    });

    if (existingUser) {
      return res.status(400).json({
        message: "Email already registered"
      });
    }

    const hashedPassword = await bcrypt.hash(
      password,
      12
    );

    const user = await User.create({
      name,
      email,
      phone,
      password: hashedPassword
    });

    const account = await Account.create({
      user: user._id,
      accountNumber: generateAccountNumber(),
      accountType: "savings",
      balance: 0
    });

    res.status(201).json({
      message: "Registration successful",

      token: generateToken(user._id),

      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role
      },

      account: {
        accountNumber: account.accountNumber,
        balance: account.balance
      }
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

export const login = async (req, res) => {
  try {
    const {
      email,
      password
    } = req.body;

    const user = await User.findOne({
      email
    });

    if (!user) {
      return res.status(401).json({
        message: "Invalid email or password"
      });
    }

    const passwordMatch =
      await bcrypt.compare(
        password,
        user.password
      );

    if (!passwordMatch) {
      return res.status(401).json({
        message: "Invalid email or password"
      });
    }

    const account = await Account.findOne({
      user: user._id
    });

    res.json({
      message: "Login successful",

      token: generateToken(user._id),

      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role
      },

      account
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};
export const forgotPassword =
  async (req, res) => {
    try {
      const { email } = req.body;

      const user =
        await User.findOne({
          email
        });

      if (!user) {
        return res.status(200).json({
          message:
            "If the email exists, a reset link will be sent."
        });
      }

      const resetToken =
        crypto
          .randomBytes(32)
          .toString("hex");

      user.resetPasswordToken =
        crypto
          .createHash("sha256")
          .update(resetToken)
          .digest("hex");

      user.resetPasswordExpires =
        Date.now() +
        15 * 60 * 1000;

      await user.save();

      const resetUrl =
        `${process.env.CLIENT_URL}/reset-password/${resetToken}`;

      await sendEmail({
        to: user.email,

        subject:
          "SecureBank Password Reset",

        text:
          `Click the following link to reset your password:\n\n${resetUrl}\n\nThis link expires in 15 minutes.`
      });

      res.json({
        message:
          "If the email exists, a reset link will be sent."
      });

    } catch (error) {
      res.status(500).json({
        message: error.message
      });
    }
  };


export const resetPassword =
  async (req, res) => {
    try {
      const hashedToken =
        crypto
          .createHash("sha256")
          .update(req.params.token)
          .digest("hex");

      const user =
        await User.findOne({
          resetPasswordToken:
            hashedToken,

          resetPasswordExpires: {
            $gt: Date.now()
          }
        });

      if (!user) {
        return res.status(400).json({
          message:
            "Invalid or expired reset token"
        });
      }

      const {
        password
      } = req.body;

      if (
        !password ||
        password.length < 8
      ) {
        return res.status(400).json({
          message:
            "Password must contain at least 8 characters"
        });
      }

      user.password =
        await bcrypt.hash(
          password,
          12
        );

      user.resetPasswordToken =
        null;

      user.resetPasswordExpires =
        null;

      await user.save();

      res.json({
        message:
          "Password reset successful"
      });

    } catch (error) {
      res.status(500).json({
        message: error.message
      });
    }
  };