
const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  sendMessage,
  getMessages,
} = require("../controllers/messageController");

// Send message
router.post("/", protect, sendMessage);

// Get conversation messages
router.get("/:userId", protect, getMessages);

module.exports = router;
