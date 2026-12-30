const express = require("express");
const {
  getUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
} = require("../controllers/userController");
const { protect, authorize } = require("../middleware/authMiddleware");

const router = express.Router();

router.use(protect, authorize("admin"));

router.route("/").get(getUsers).post(createUser);
router.route("/:id").get(getUserById).put(updateUser).delete(deleteUser);

module.exports = router;


// const express = require("express");

// const {
//   registerUser,
//   loginUser,
//   getMe,
//   updateUserProfile
// } = require("../controllers/authController");

// const { protect } = require("../middleware/authMiddleware");

// const router = express.Router();

// // Register user
// router.post("/register", registerUser);

// // Login user
// router.post("/login", loginUser);

// // Get logged-in user's profile
// router.get("/me", protect, getMe);

// // Update logged-in user's profile
// router.put("/profile", protect, updateUserProfile);

// module.exports = router;