const Order = require("../models/Order");
const MenuItem = require("../models/MenuItem");
const Bill = require("../models/Bill");

const VALID_STATUSES = ["Pending", "Preparing", "Ready", "Completed", "Cancelled"];

const generateBillNumber = () => {
  const timestamp = Date.now().toString().slice(-8);
  const random = Math.floor(100 + Math.random() * 900);
  return `BILL-${timestamp}-${random}`;
};

// NOTE: A standalone (non-replica-set) MongoDB instance -- the typical setup for
// running this project locally for demonstration -- does not support multi-document
// transactions, so stock is validated up-front and then updated sequentially instead.

// @desc    Place a new order (customer adds items from cart and checks out)
// @route   POST /api/orders
// @access  Private/Customer
const createOrder = async (req, res, next) => {
  try {
    const { items, paymentMethod, notes } = req.body;

    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ message: "Order must contain at least one item" });
    }

    // Step 1: fetch and validate every menu item before changing anything
    const menuItems = await MenuItem.find({
      _id: { $in: items.map((i) => i.menuItem) },
    });

    let totalAmount = 0;
    const orderItems = [];

    for (const cartItem of items) {
      const menuItem = menuItems.find((m) => m._id.toString() === cartItem.menuItem);

      if (!menuItem) {
        return res.status(404).json({ message: `Menu item not found: ${cartItem.menuItem}` });
      }
      if (!menuItem.isAvailable) {
        return res.status(400).json({ message: `${menuItem.name} is currently unavailable` });
      }
      if (!cartItem.quantity || cartItem.quantity < 1) {
        return res.status(400).json({ message: `Invalid quantity for ${menuItem.name}` });
      }
      if (menuItem.stockQuantity < cartItem.quantity) {
        return res
          .status(400)
          .json({ message: `Insufficient stock for ${menuItem.name}. Available: ${menuItem.stockQuantity}` });
      }

      orderItems.push({
        menuItem: menuItem._id,
        name: menuItem.name,
        price: menuItem.price,
        quantity: cartItem.quantity,
      });

      totalAmount += menuItem.price * cartItem.quantity;
    }

    // Step 2: deduct stock now that every item has been validated
    for (const orderItem of orderItems) {
      const menuItem = menuItems.find((m) => m._id.toString() === orderItem.menuItem.toString());
      menuItem.stockQuantity -= orderItem.quantity;
      if (menuItem.stockQuantity <= 0) menuItem.isAvailable = false;
      await menuItem.save();
    }

    // Step 3: create the order
    const order = await Order.create({
      customer: req.user._id,
      items: orderItems,
      totalAmount,
      paymentMethod: paymentMethod || "Cash",
      notes: notes || "",
    });

    // Step 4: automatically generate a bill for the order
    await Bill.create({
      order: order._id,
      customer: req.user._id,
      billNumber: generateBillNumber(),
      amount: totalAmount,
      paymentMethod: paymentMethod || "Cash",
      paymentStatus: "Unpaid",
    });

    res.status(201).json(order);
  } catch (error) {
    next(error);
  }
};

// @desc    Get orders (admin: all orders, customer: own orders). Supports ?status=
// @route   GET /api/orders
// @access  Private
const getOrders = async (req, res, next) => {
  try {
    const filter = {};
    if (req.user.role !== "admin") {
      filter.customer = req.user._id;
    }
    if (req.query.status) filter.status = req.query.status;

    const orders = await Order.find(filter)
      .populate("customer", "name email")
      .sort({ createdAt: -1 });

    res.json(orders);
  } catch (error) {
    next(error);
  }
};

// @desc    Get single order by id
// @route   GET /api/orders/:id
// @access  Private
const getOrderById = async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id).populate("customer", "name email");
    if (!order) return res.status(404).json({ message: "Order not found" });

    if (req.user.role !== "admin" && order.customer._id.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized to view this order" });
    }

    res.json(order);
  } catch (error) {
    next(error);
  }
};

// @desc    Update order status (Pending, Preparing, Ready, Completed, Cancelled)
// @route   PUT /api/orders/:id/status
// @access  Private/Admin
const updateOrderStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    if (!VALID_STATUSES.includes(status)) {
      return res.status(400).json({ message: `Status must be one of: ${VALID_STATUSES.join(", ")}` });
    }

    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: "Order not found" });

    // Restock items if the order is cancelled
    if (status === "Cancelled" && order.status !== "Cancelled") {
      for (const item of order.items) {
        await MenuItem.findByIdAndUpdate(item.menuItem, {
          $inc: { stockQuantity: item.quantity },
          $set: { isAvailable: true },
        });
      }
    }

    order.status = status;
    const updated = await order.save();
    res.json(updated);
  } catch (error) {
    next(error);
  }
};

// @desc    Cancel own order (customer, only while Pending)
// @route   PUT /api/orders/:id/cancel
// @access  Private/Customer
const cancelOwnOrder = async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: "Order not found" });

    if (order.customer.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized to cancel this order" });
    }
    if (order.status !== "Pending") {
      return res.status(400).json({ message: "Only pending orders can be cancelled" });
    }

    for (const item of order.items) {
      await MenuItem.findByIdAndUpdate(item.menuItem, {
        $inc: { stockQuantity: item.quantity },
        $set: { isAvailable: true },
      });
    }

    order.status = "Cancelled";
    const updated = await order.save();
    res.json(updated);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createOrder,
  getOrders,
  getOrderById,
  updateOrderStatus,
  cancelOwnOrder,
};
