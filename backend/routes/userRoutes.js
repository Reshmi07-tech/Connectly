
const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  getAllUsers,
  getUserProfile,
  updateUserProfile,
  followUser,
} = require("../controllers/userController");

// Get all users
router.get("/", protect, getAllUsers);

// Get logged-in user profile
router.get("/profile", protect, getUserProfile);

// Update user profile
router.put("/profile", protect, updateUserProfile);

// Follow / Unfollow user
router.put("/:id/follow", protect, followUser);

module.exports = router;
