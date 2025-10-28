import express from "express";
import { verifyToken, isAdmin } from "../middleware/verifyToken.js";
import {
  addCategory,
  deleteCategory,
  getAllCategories,
} from "../controllers/categoryController.js";

const router = express.Router();

router.get("/category", getAllCategories);
router.post("/category", verifyToken, isAdmin, addCategory);
router.delete("/category/:id", verifyToken, isAdmin, deleteCategory);

export default router;
