
const jwt = require("jsonwebtoken");
const Message = require("../models/Message");
const User = require("../models/User");

const socketHandler = (io) => {
  // Verify user token before connecting
  io.use((socket, next) => {
    try {
      const token = socket.handshake.auth.token;

      if (!token) {
        return next(new Error("Authentication token missing"));
      }

      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      socket.userId = decoded.id;
      next();
    } catch (error) {
      next(new Error("Invalid or expired token"));
    }
  });

  io.on("connection", (socket) => {
    console.log("Connected user:", socket.userId);

    // Join personal room
    socket.join(`user:${socket.userId}`);

    // Send real-time message
    socket.on("sendMessage", async (data, callback) => {
      try {
        const { receiverId, message } = data;

        if (!receiverId || !message || !message.trim()) {
          throw new Error("Receiver and message are required");
        }

        if (receiverId === socket.userId) {
          throw new Error("You cannot message yourself");
        }

        const receiver = await User.findById(receiverId);

        if (!receiver) {
          throw new Error("Receiver not found");
        }

        const newMessage = await Message.create({
          sender: socket.userId,
          receiver: receiverId,
          message: message.trim(),
        });

        const populatedMessage = await Message.findById(newMessage._id)
          .populate("sender", "username profilePicture")
          .populate("receiver", "username profilePicture");

        // Deliver to receiver and sender
        io.to(`user:${receiverId}`).emit(
          "newMessage",
          populatedMessage
        );

        io.to(`user:${socket.userId}`).emit(
          "newMessage",
          populatedMessage
        );

        if (callback) {
          callback({
            success: true,
            data: populatedMessage,
          });
        }
      } catch (error) {
        if (callback) {
          callback({
            success: false,
            message: error.message,
          });
        }
      }
    });

    socket.on("disconnect", () => {
      console.log("Disconnected user:", socket.userId);
    });
  });
};

module.exports = socketHandler;
