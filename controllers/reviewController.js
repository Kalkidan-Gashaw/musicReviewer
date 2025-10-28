import Review from "../models/Review.js";
import User from "../models/User.js";
import Music from "../models/Music.js";

// add review

import { UniqueConstraintError } from "sequelize";

export const addReview = async (req, res) => {
  try {
    const { musicId, rating, comment } = req.body;
    const userId = req.user?.id;

    if (!userId) {
      return res.status(401).json({ message: "User not authenticated" });
    }

    if (!musicId || !rating) {
      return res
        .status(400)
        .json({ message: "musicId and rating are required" });
    }

    const review = await Review.create({
      music_id: Number(musicId),
      user_id: userId,
      rating,
      comment,
    });

    res.status(201).json({ message: "Review added", review });
  } catch (err) {
    console.error("Add review error:", err);

    if (err instanceof UniqueConstraintError) {
      
      return res.status(400).json({ message: "You already added a review" });
    }

    res
      .status(500)
      .json({ message: "Failed to add review", error: err.message });
  }
};


// Get all reviews (Admin only)

export const getAllReviews = async (req, res) => {
  try {
    const reviews = await Review.findAll({
      include: [
        {
          model: Music,
          attributes: ["title"]
        },
        {
          model: User,
          attributes: ["name"]
        }
      ]
    });

    res.json(reviews);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};


// Get reviews for a music
export const getReviewsForMusic = async (req, res) => {
  try {
    const { musicId } = req.params;

    // Validate musicId
    if (!musicId || isNaN(musicId)) {
      return res.status(400).json({ message: "Invalid musicId" });
    }

    const reviews = await Review.findAll({
      where: { music_id: Number(musicId) },
      include: [{ model: User, attributes: ["name"] }],
    });
    res.json(reviews);
  } catch (err) {
    console.error("Error fetching reviews:", err);
    res
      .status(500)
      .json({ message: "Failed to fetch reviews", error: err.message });
  }
};

// Delete a review
export const deleteReview = async (req, res) => {
  try {
    const { id } = req.params; // review ID
    const userId = req.user.userId; // ID from token (consider changing to req.user.id)

    const review = await Review.findByPk(id);

    if (!review) {
      return res.status(404).json({ message: "Review not found" });
    }

    // Only the review owner can delete
    if (review.userId !== userId) {
      return res
        .status(403)
        .json({ message: "Unauthorized to delete this review" });
    }

    await review.destroy();

    res.json({ message: "Review deleted successfully" });
  } catch (err) {
    res
      .status(500)
      .json({ message: "Failed to delete review", error: err.message });
  }
};

// Get review by ID
export const getReviewById = async (req, res) => {
  try {
    const { id } = req.params;

    // Validate review ID
    if (!id || isNaN(id)) {
      return res.status(400).json({ message: "Invalid review ID" });
    }

    const review = await Review.findByPk(id, {
      include: [{ model: User, attributes: ["name"] }],
    });

    if (!review) {
      return res.status(404).json({ message: "Review not found" });
    }

    res.json(review);
  } catch (err) {
    console.error("Error fetching review by ID:", err);
    res
      .status(500)
      .json({ message: "Failed to fetch review", error: err.message });
  }
};

