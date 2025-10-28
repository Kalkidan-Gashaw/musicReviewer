import express from "express";
import { verifyToken, isAdmin } from "../middleware/verifyToken.js";
import {
  addMusic,
  getAllMusic,
  getMusicById,
  deleteMusic,
} from "../controllers/musicController.js";
import multer from "multer";
import path from "path";

const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/"); // ensure this folder exists
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, Date.now() + ext);
  },
});

const upload = multer({ storage });

router.get("/music", getAllMusic);
router.get("/music/:id", getMusicById);
router.post("/music", upload.single("image"), verifyToken, isAdmin, addMusic);
router.delete("/music/:id", verifyToken, isAdmin, deleteMusic);

export default router;
