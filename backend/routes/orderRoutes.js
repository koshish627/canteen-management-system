const express = require("express");
const {
  createOrder,
  getOrders,
  getOrderById,
  updateOrderStatus,
  cancelOwnOrder,
} = require("../controllers/orderController");
const { protect, authorize } = require("../middleware/authMiddleware");

const router = express.Router();

router.route("/").get(protect, getOrders).post(protect, authorize("customer"), createOrder);

router.route("/:id").get(protect, getOrderById);
router.put("/:id/status", protect, authorize("admin"), updateOrderStatus);
router.put("/:id/cancel", protect, authorize("customer"), cancelOwnOrder);

module.exports = router;
