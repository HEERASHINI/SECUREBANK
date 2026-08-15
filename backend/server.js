import dns from "dns";

dns.setServers(["8.8.8.8", "1.1.1.1"]);
import express from "express";

import dotenv from "dotenv";

import cors from "cors";

import helmet from "helmet";

import morgan from "morgan";


import connectDB
  from "./config/db.js";


import authRoutes
  from "./routes/authRoutes.js";

import accountRoutes
  from "./routes/accountRoutes.js";

import transactionRoutes
  from "./routes/transactionRoutes.js";

import cardRoutes
  from "./routes/cardRoutes.js";

import loanRoutes
  from "./routes/loanRoutes.js";

import notificationRoutes
  from "./routes/notificationRoutes.js";

import adminRoutes
  from "./routes/adminRoutes.js";


import errorHandler
  from "./middleware/errorMiddleware.js";


dotenv.config();


connectDB();


const app =
  express();


app.use(
  helmet()
);


app.use(
  cors({
    origin:
      process.env.CLIENT_URL,

    credentials: true
  })
);


app.use(
  express.json()
);


app.use(
  express.urlencoded({
    extended: true
  })
);


app.use(
  morgan("dev")
);


// Health check
app.get(
  "/",
  (req, res) => {

    res.json({
      success: true,

      message:
        "SecureBank API is running"
    });

  }
);


// Routes

app.use(
  "/api/auth",
  authRoutes
);


app.use(
  "/api/accounts",
  accountRoutes
);


app.use(
  "/api/transactions",
  transactionRoutes
);


app.use(
  "/api/cards",
  cardRoutes
);


app.use(
  "/api/loans",
  loanRoutes
);


app.use(
  "/api/notifications",
  notificationRoutes
);


app.use(
  "/api/admin",
  adminRoutes
);


// 404
app.use(
  (req, res) => {

    res.status(404).json({
      message:
        "API route not found"
    });

  }
);


// Error handler
app.use(
  errorHandler
);


const PORT =
  process.env.PORT || 5000;


app.listen(
  PORT,

  () => {

    console.log(
      `Server running on http://localhost:${PORT}`
    );

  }
);