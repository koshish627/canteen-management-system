// Seeds an initial admin account, a few categories, menu items and inventory
// records so the system can be demonstrated immediately after setup.
//
// Usage: npm run seed   (run from the backend folder, after configuring .env)

require("dotenv").config();
const mongoose = require("mongoose");
const connectDB = require("./config/db");
const User = require("./models/User");
const Category = require("./models/Category");
const MenuItem = require("./models/MenuItem");
const Inventory = require("./models/Inventory");

const run = async () => {
  await connectDB();

  console.log("Clearing existing demo data...");
  await Promise.all([
    User.deleteMany({ email: "admin@canteen.com" }),
    Category.deleteMany({}),
    MenuItem.deleteMany({}),
    Inventory.deleteMany({}),
  ]);

  console.log("Creating admin account...");
  await User.create({
    name: "Canteen Admin",
    email: "admin@canteen.com",
    password: "Admin@123",
    role: "admin",
  });

  console.log("Creating categories...");
  const categories = await Category.insertMany([
    { name: "Breakfast", description: "Morning meals" },
    { name: "Lunch", description: "Main course meals" },
    { name: "Snacks", description: "Light bites" },
    { name: "Beverages", description: "Drinks, tea and coffee" },
    { name: "Desserts", description: "Sweets" },
  ]);

  const byName = (name) => categories.find((c) => c.name === name)._id;

  console.log("Creating menu items...");
  const menuItems = await MenuItem.insertMany([
    { name: "Vegetable Momo", category: byName("Snacks"), price: 120, stockQuantity: 40, description: "Steamed dumplings with vegetable filling" },
    { name: "Chicken Chowmein", category: byName("Lunch"), price: 150, stockQuantity: 30, description: "Stir-fried noodles with chicken" },
    { name: "Masala Tea", category: byName("Beverages"), price: 30, stockQuantity: 100, description: "Spiced milk tea" },
    { name: "Aalu Paratha", category: byName("Breakfast"), price: 90, stockQuantity: 25, description: "Stuffed potato flatbread" },
    { name: "Chocolate Cake", category: byName("Desserts"), price: 80, stockQuantity: 15, description: "Slice of chocolate cake" },
  ]);

  console.log("Creating inventory records...");
  await Inventory.insertMany([
    { itemName: "Flour", unit: "kg", quantity: 25, reorderLevel: 5, linkedMenuItems: [menuItems[3]._id] },
    { itemName: "Chicken", unit: "kg", quantity: 10, reorderLevel: 3, linkedMenuItems: [menuItems[1]._id] },
    { itemName: "Milk", unit: "litre", quantity: 20, reorderLevel: 5, linkedMenuItems: [menuItems[2]._id] },
    { itemName: "Vegetables (mixed)", unit: "kg", quantity: 15, reorderLevel: 4, linkedMenuItems: [menuItems[0]._id] },
  ]);

  console.log("\nSeed complete.");
  console.log("Admin login -> email: admin@canteen.com | password: Admin@123");

  await mongoose.connection.close();
  process.exit(0);
};

run().catch((error) => {
  console.error("Seeding failed:", error);
  process.exit(1);
});
