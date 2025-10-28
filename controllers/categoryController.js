import MusicCategory from "../models/MusicCategory.js";
// create category
export const addCategory = async (req, res) => {
  try {
    const { category } = req.body;
    const newCategory = await MusicCategory.create({ category });

    // 👇 Only send the category object
    res.status(201).json(newCategory);
  } catch (err) {
    res
      .status(500)
      .json({ message: "Failed to create category", error: err.message });
  }
};


// get all category
export const getAllCategories = async (req, res) => {
  try {
    const categoriesList = await MusicCategory.findAll();
    res.json(categoriesList);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Failed to fetch categories", error: error.message });
  }
};

// delete category by ID
export const deleteCategory = async (req, res) => {
  try {
    const { id } = req.params;

    const category = await MusicCategory.findByPk(id);
    if (!category) {
      return res.status(404).json({ message: "Category not found" });
    }

    await category.destroy();
    res.json({ message: "Category deleted successfully" });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Failed to delete category", error: error.message });
  }
};
