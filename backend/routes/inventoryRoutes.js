const express = require("express");
const {
  getInventoryItems,
  getInventoryItemById,
  createInventoryItem,
  updateInventoryItem,
  deleteInventoryItem,
} = require("../controllers/inventoryController");
const { protect, authorize } = require("../middleware/authMiddleware");

const router = express.Router();

router.use(protect, authorize("admin"));

router.route("/").get(getInventoryItems).post(createInventoryItem);

router.route("/:id").get(getInventoryItemById).put(updateInventoryItem).delete(deleteInventoryItem);

module.exports = router;
