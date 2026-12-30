// require("dotenv").config();
// const express = require("express");
// const cors = require("cors");
// const morgan = require("morgan");
// const path = require("path"); // <--- १. path मोड्युल Import गरियो
// const connectDB = require("./config/db");
// const { notFound, errorHandler } = require("./middleware/errorMiddleware");

// const authRoutes = require("./routes/authRoutes");
// const categoryRoutes = require("./routes/categoryRoutes");
// const menuRoutes = require("./routes/menuRoutes");
// const inventoryRoutes = require("./routes/inventoryRoutes");
// const orderRoutes = require("./routes/orderRoutes");
// const billRoutes = require("./routes/billRoutes");
// const userRoutes = require("./routes/userRoutes");

// connectDB();

// const app = express();

// // CORS Configuration
// app.use(
//   cors({
//     origin: process.env.CLIENT_URL || "http://localhost:5002",
//     credentials: true,
//   })
// );

// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));
// if (process.env.NODE_ENV !== "production") app.use(morgan("dev"));

// // २. फोटोहरूको 404 Error हटाउन यो लाइन अनिवार्य छ:
// // यसले backend को root मा रहेको 'uploads' फोल्डरलाई Public बनाउँछ
// app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// app.get("/api/health", (req, res) => {
//   res.json({ status: "ok", message: "Canteen Management System API is running" });
// });

// app.use("/api/auth", authRoutes);
// app.use("/api/categories", categoryRoutes);
// app.use("/api/menu", menuRoutes);
// app.use("/api/inventory", inventoryRoutes);
// app.use("/api/orders", orderRoutes);
// app.use("/api/bills", billRoutes);
// app.use("/api/users", userRoutes);

// app.use(notFound);
// app.use(errorHandler);

// // ३. Port 5000 मा सेट गरियो (यदि Frontend ले 5000 खोज्दैछ भने)
// const PORT = process.env.PORT || 5002;
// app.listen(PORT, () => {
//   console.log(`Server running on port ${PORT}`);
//   console.log(`Images available at http://localhost:${PORT}/uploads/<filename>`);
// });




require("dotenv").config();
const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const path = require("path"); // <--- १. path मोड्युल Import गरियो
const connectDB = require("./config/db");
const { notFound, errorHandler } = require("./middleware/errorMiddleware");

const authRoutes = require("./routes/authRoutes");
const categoryRoutes = require("./routes/categoryRoutes");
const menuRoutes = require("./routes/menuRoutes");
const inventoryRoutes = require("./routes/inventoryRoutes");
const orderRoutes = require("./routes/orderRoutes");
const billRoutes = require("./routes/billRoutes");
const userRoutes = require("./routes/userRoutes");

connectDB();

const app = express();

// CORS Configuration (Updated to support dynamic local frontend origins)
const allowedOrigins = [
  process.env.CLIENT_URL,
  "http://localhost:5173",
  "http://localhost:5174",
  "http://localhost:5175",
  "http://localhost:5176",
];

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests with no origin (like Postman/mobile apps) or matching localhost/allowed origins
      if (!origin || allowedOrigins.includes(origin) || origin.startsWith("http://localhost:")) {
        callback(null, true);
      } else {
        callback(new Error("CORS policy violation"));
      }
    },
    credentials: true,
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
if (process.env.NODE_ENV !== "production") app.use(morgan("dev"));

// २. फोटोहरूको 404 Error हटाउन यो लाइन अनिवार्य छ:
// यसले backend को root मा रहेको 'uploads' फोल्डरलाई Public बनाउँछ
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "Canteen Management System API is running" });
});

app.use("/api/auth", authRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/menu", menuRoutes);
app.use("/api/inventory", inventoryRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/bills", billRoutes);
app.use("/api/users", userRoutes);

app.use(notFound);
app.use(errorHandler);

// ३. Port 5002 (or process.env.PORT) मा सेट गरियो
const PORT = process.env.PORT || 5002;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Images available at http://localhost:${PORT}/uploads/<filename>`);
});