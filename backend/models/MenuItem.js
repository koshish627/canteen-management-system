const mongoose = require("mongoose");

const menuItemSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Food name is required"],
      trim: true,
    },
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      required: [true, "Category is required"],
    },
    price: {
      type: Number,
      required: [true, "Price is required"],
      min: 0,
    },
    description: {
      type: String,
      trim: true,
      default: "",
    },
    image: {
      type: String, // URL or filename
      default: "",
    },
    stockQuantity: {
      type: Number,
      required: true,
      min: 0,
      default: 0,
    },
    isAvailable: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

// Keep availability in sync with stock automatically
menuItemSchema.pre("save", function (next) {
  if (this.stockQuantity <= 0) {
    this.isAvailable = false;
  }
  next();
});

module.exports = mongoose.model("MenuItem", menuItemSchema);
