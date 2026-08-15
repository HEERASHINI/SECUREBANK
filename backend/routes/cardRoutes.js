import express from "express";

import protect
  from "../middleware/authMiddleware.js";

import {
  createCard,
  getMyCards,
  getCardById,
  blockCard,
  unblockCard,
  closeCard
} from "../controllers/cardController.js";

const router = express.Router();


// Create new card
router.post(
  "/",
  protect,
  createCard
);


// Get all cards of logged-in user
router.get(
  "/",
  protect,
  getMyCards
);


// Get a specific card
router.get(
  "/:id",
  protect,
  getCardById
);


// Block card
router.put(
  "/:id/block",
  protect,
  blockCard
);


// Unblock card
router.put(
  "/:id/unblock",
  protect,
  unblockCard
);


// Close card
router.put(
  "/:id/close",
  protect,
  closeCard
);


export default router;