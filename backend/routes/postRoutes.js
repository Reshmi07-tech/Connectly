
const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  createPost,
  getAllPosts,
  likePost,
  addComment,
} = require("../controllers/postController");

// Create post
router.post("/", protect, createPost);

// Get all posts
router.get("/", getAllPosts);

// Like / Unlike post
router.put("/:id/like", protect, likePost);

// Add comment
router.post("/:id/comment", protect, addComment);

module.exports = router;
