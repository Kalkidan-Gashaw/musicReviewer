import express from "express";
import { verifyToken, isAdmin } from "../middleware/verifyToken.js";
import {
  addReview,
  getReviewById,
  deleteReview,
  getAllReviews,
  getReviewsForMusic,
} from "../controllers/reviewController.js";

const router = express.Router()

router.get("/reviews/all", verifyToken, isAdmin, getAllReviews);
router.get("/review/:id", getReviewById);
router.get("/reviews/:musicId", getReviewsForMusic);
router.post("/review", verifyToken, addReview);
router.delete("/review/:id", verifyToken, isAdmin, deleteReview);


export default router;