const Inventory = require("../models/Inventory");

// @desc    Get all inventory items
// @route   GET /api/inventory
// @access  Private/Admin
const getInventoryItems = async (req, res, next) => {
  try {
    const items = await Inventory.find().sort({ itemName: 1 });
    res.json(items);
  } catch (error) {
    next(error);
  }
};

// @desc    Get single inventory item
// @route   GET /api/inventory/:id
// @access  Private/Admin
const getInventoryItemById = async (req, res, next) => {
  try {
    const item = await Inventory.findById(req.params.id);
    if (!item) return res.status(404).json({ message: "Inventory item not found" });
    res.json(item);
  } catch (error) {
    next(error);
  }
};

// @desc    Create inventory item
// @route   POST /api/inventory
// @access  Private/Admin
const createInventoryItem = async (req, res, next) => {
  try {
    const { itemName, unit, quantity, reorderLevel, linkedMenuItems } = req.body;
    if (!itemName || !unit) {
      return res.status(400).json({ message: "Item name and unit are required" });
    }

    const item = await Inventory.create({
      itemName,
      unit,
      quantity: quantity ?? 0,
      reorderLevel: reorderLevel ?? 5,
      linkedMenuItems: linkedMenuItems ?? [],
    });

    res.status(201).json(item);
  } catch (error) {
    next(error);
  }
};

// @desc    Update inventory item (e.g. restock, adjust levels)
// @route   PUT /api/inventory/:id
// @access  Private/Admin
const updateInventoryItem = async (req, res, next) => {
  try {
    const item = await Inventory.findById(req.params.id);
    if (!item) return res.status(404).json({ message: "Inventory item not found" });

    const fields = ["itemName", "unit", "quantity", "reorderLevel", "linkedMenuItems"];
    fields.forEach((field) => {
      if (req.body[field] !== undefined) item[field] = req.body[field];
    });

    const updated = await item.save();
    res.json(updated);
  } catch (error) {
    next(error);
  }
};

// @desc    Delete inventory item
// @route   DELETE /api/inventory/:id
// @access  Private/Admin
const deleteInventoryItem = async (req, res, next) => {
  try {
    const item = await Inventory.findById(req.params.id);
    if (!item) return res.status(404).json({ message: "Inventory item not found" });

    await item.deleteOne();
    res.json({ message: "Inventory item removed" });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getInventoryItems,
  getInventoryItemById,
  createInventoryItem,
  updateInventoryItem,
  deleteInventoryItem,
};
