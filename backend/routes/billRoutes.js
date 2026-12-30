const express = require("express");
const { getBills, getBillById, markBillPaid } = require("../controllers/billController");
const { protect, authorize } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", protect, getBills);
router.get("/:id", protect, getBillById);
router.put("/:id/pay", protect, authorize("admin"), markBillPaid);

module.exports = router;
