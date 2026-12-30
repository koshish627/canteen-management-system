const mongoose = require("mongoose");

// Tracks ingredient / raw stock levels used by menu items
const inventorySchema = new mongoose.Schema(
  {
    itemName: {
      type: String,
      required: [true, "Inventory item name is required"],
      trim: true,
    },
    unit: {
      type: String,
      required: [true, "Unit is required (e.g. kg, litre, piece)"],
      trim: true,
    },
    quantity: {
      type: Number,
      required: true,
      min: 0,
      default: 0,
    },
    reorderLevel: {
      type: Number,
      default: 5,
      min: 0,
    },
    linkedMenuItems: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "MenuItem",
      },
    ],
  },
  { timestamps: true }
);

inventorySchema.virtual("isLowStock").get(function () {
  return this.quantity <= this.reorderLevel;
});

inventorySchema.set("toJSON", { virtuals: true });
inventorySchema.set("toObject", { virtuals: true });

module.exports = mongoose.model("Inventory", inventorySchema);
