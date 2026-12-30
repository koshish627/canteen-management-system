const MenuItem = require("../models/MenuItem");

// @desc    Get all menu items (supports ?category= & ?search= & ?available=true)
// @route   GET /api/menu
// @access  Public
const getMenuItems = async (req, res, next) => {
  try {
    const { category, search, available } = req.query;
    const filter = {};

    if (category) filter.category = category;
    if (available === "true") filter.isAvailable = true;
    if (search) filter.name = { $regex: search, $options: "i" };

    const items = await MenuItem.find(filter).populate("category", "name").sort({ createdAt: -1 });
    res.json(items);
  } catch (error) {
    next(error);
  }
};

// @desc    Get single menu item
// @route   GET /api/menu/:id
// @access  Public
const getMenuItemById = async (req, res, next) => {
  try {
    const item = await MenuItem.findById(req.params.id).populate("category", "name");
    if (!item) return res.status(404).json({ message: "Menu item not found" });
    res.json(item);
  } catch (error) {
    next(error);
  }
};

// @desc    Create menu item
// @route   POST /api/menu
// @access  Private/Admin
const createMenuItem = async (req, res, next) => {
  try {
    const { name, category, price, description, image, stockQuantity } = req.body;

    if (!name || !category || price === undefined) {
      return res.status(400).json({ message: "Name, category and price are required" });
    }

    const item = await MenuItem.create({
      name,
      category,
      price,
      description,
      image,
      stockQuantity: stockQuantity ?? 0,
    });

    res.status(201).json(item);
  } catch (error) {
    next(error);
  }
};

// @desc    Update menu item
// @route   PUT /api/menu/:id
// @access  Private/Admin
const updateMenuItem = async (req, res, next) => {
  try {
    const item = await MenuItem.findById(req.params.id);
    if (!item) return res.status(404).json({ message: "Menu item not found" });

    const fields = ["name", "category", "price", "description", "image", "stockQuantity", "isAvailable"];
    fields.forEach((field) => {
      if (req.body[field] !== undefined) item[field] = req.body[field];
    });

    const updated = await item.save();
    res.json(updated);
  } catch (error) {
    next(error);
  }
};

// @desc    Delete menu item
// @route   DELETE /api/menu/:id
// @access  Private/Admin
const deleteMenuItem = async (req, res, next) => {
  try {
    const item = await MenuItem.findById(req.params.id);
    if (!item) return res.status(404).json({ message: "Menu item not found" });

    await item.deleteOne();
    res.json({ message: "Menu item removed" });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getMenuItems,
  getMenuItemById,
  createMenuItem,
  updateMenuItem,
  deleteMenuItem,
};
