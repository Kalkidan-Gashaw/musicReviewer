import Music from "../models/Music.js";
import MusicCategory from "../models/MusicCategory.js";
import Review from "../models/Review.js";
import { Op } from "sequelize";

// get all music

export const addMusic = async (req, res) => {
  try {
    const { title, artist, categoryId, description } = req.body;

    // The uploaded file is available as req.file
    let imagePath = null;
    if (req.file) {
      // Store the relative path or URL to the uploaded file
      imagePath = `/uploads/${req.file.filename}`;
    }

    const category = await MusicCategory.findByPk(Number(categoryId));
    if (!category) {
      return res.status(404).json({ message: "Invalid music category" });
    }

    const music = await Music.create({
      title,
      artist,
      categoryId,
      description,
      image: imagePath, // Save image path instead of URL in body
    });

    res.status(201).json({ message: "Music added", music });
  } catch (error) {
    console.error("Add music error:", error);
    res
      .status(500)
      .json({ message: "Failed to add music", error: error.message });
  }
};


// get all music
export const getAllMusic = async (req, res) => {
  try {
    const { search, categoryId } = req.query;

    const where = {};

    // Filter by search (title or artist)
    if (search) {
      where[Op.or] = [
        { title: { [Op.iLike]: `%${search}%` } },
        { artist: { [Op.iLike]: `%${search}%` } },
      ];
    }

    // Filter by category
    if (categoryId) {
      where.categoryId = categoryId;
    }

    const musicList = await Music.findAll({
      where,
      include: [
        {
          model: MusicCategory,
          attributes: ["category"],
        },
      ],
      order: [["createdAt", "DESC"]],
    });

    res.json(musicList);
  } catch (err) {
    res.status(500).json({
      message: "Failed to get music",
      error: err.message,
    });
  }
};

// Get music by id

export const getMusicById = async (req, res) => {
  try {
    const { id } = req.params;
    const music = await Music.findByPk(id, {
      include: [
        {
          model: MusicCategory,
          attributes: ["category"], // fixed
        },
      ],
    });

    if (!music) {
      return res.status(404).json({ message: "Music not found" });
    }

    res.json(music);
  } catch (err) {
    res
      .status(500)
      .json({ message: "Failed to fetch music", error: err.message });
  }
};

// delete music


export const deleteMusic = async (req, res) => {
  try {
    const { id } = req.params;

    const music = await Music.findByPk(id);
    if (!music) {
      return res.status(404).json({ message: "Music not found" });
    }

    // Delete all reviews associated with the music
    await Review.destroy({ where: { music_id: id } });

    // Now delete the music
    await music.destroy();

    res.json({ message: "Music and its reviews deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Delete failed", error: err.message });
  }
};

