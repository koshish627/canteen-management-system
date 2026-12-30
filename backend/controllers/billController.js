const Bill = require("../models/Bill");
const Order = require("../models/Order");

// @desc    Get bills (admin: all, customer: own)
// @route   GET /api/bills
// @access  Private
const getBills = async (req, res, next) => {
  try {
    const filter = {};
    if (req.user.role !== "admin") {
      filter.customer = req.user._id;
    }

    const bills = await Bill.find(filter)
      .populate("customer", "name email")
      .populate("order")
      .sort({ createdAt: -1 });

    res.json(bills);
  } catch (error) {
    next(error);
  }
};

// @desc    Get single bill
// @route   GET /api/bills/:id
// @access  Private
const getBillById = async (req, res, next) => {
  try {
    const bill = await Bill.findById(req.params.id).populate("customer", "name email").populate("order");
    if (!bill) return res.status(404).json({ message: "Bill not found" });

    if (req.user.role !== "admin" && bill.customer._id.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized to view this bill" });
    }

    res.json(bill);
  } catch (error) {
    next(error);
  }
};

// @desc    Mark a bill as paid and sync the related order
// @route   PUT /api/bills/:id/pay
// @access  Private/Admin
const markBillPaid = async (req, res, next) => {
  try {
    const bill = await Bill.findById(req.params.id);
    if (!bill) return res.status(404).json({ message: "Bill not found" });

    const { paymentMethod } = req.body;
    bill.paymentStatus = "Paid";
    if (paymentMethod) bill.paymentMethod = paymentMethod;
    await bill.save();

    await Order.findByIdAndUpdate(bill.order, {
      paymentStatus: "Paid",
      ...(paymentMethod ? { paymentMethod } : {}),
    });

    res.json(bill);
  } catch (error) {
    next(error);
  }
};

module.exports = { getBills, getBillById, markBillPaid };
