
const Post = require("../models/Post");
const Notification = require("../models/Notification");

// CREATE POST
const createPost = async (req, res) => {
  try {
    const { caption, image } = req.body;

    if (!caption?.trim() && !image?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Please add a caption or image",
      });
    }

    const post = await Post.create({
      user: req.user.id,
      caption,
      image,
    });

    const populatedPost = await Post.findById(post._id)
      .populate("user", "username profilePicture");

    res.status(201).json({
      success: true,
      message: "Post created successfully! 💙",
      post: populatedPost,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// GET ALL POSTS
const getAllPosts = async (req, res) => {
  try {
    const posts = await Post.find()
      .populate("user", "username profilePicture")
      .populate("comments.user", "username profilePicture")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: posts.length,
      posts,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// LIKE / UNLIKE POST
const likePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({
        success: false,
        message: "Post not found",
      });
    }

    const alreadyLiked = post.likes.some(
      (id) => id.toString() === req.user.id.toString()
    );

    if (alreadyLiked) {
      post.likes = post.likes.filter(
        (id) => id.toString() !== req.user.id.toString()
      );
    } else {
      post.likes.push(req.user.id);

      // CREATE LIKE NOTIFICATION
      if (post.user.toString() !== req.user.id.toString()) {
        await Notification.create({
          recipient: post.user,
          sender: req.user.id,
          type: "like",
          message: "liked your post ❤️",
          post: post._id,
        });
      }
    }

    await post.save();

    res.status(200).json({
      success: true,
      message: alreadyLiked ? "Post unliked" : "Post liked ❤️",
      likesCount: post.likes.length,
      liked: !alreadyLiked,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ADD COMMENT
const addComment = async (req, res) => {
  try {
    const { text } = req.body;

    if (!text || !text.trim()) {
      return res.status(400).json({
        success: false,
        message: "Comment cannot be empty",
      });
    }

    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({
        success: false,
        message: "Post not found",
      });
    }

    post.comments.push({
      user: req.user.id,
      text: text.trim(),
    });

    await post.save();

    // CREATE COMMENT NOTIFICATION
    if (post.user.toString() !== req.user.id.toString()) {
      await Notification.create({
        recipient: post.user,
        sender: req.user.id,
        type: "comment",
        message: "commented on your post 💬",
        post: post._id,
      });
    }

    const updatedPost = await Post.findById(post._id)
      .populate("user", "username profilePicture")
      .populate("comments.user", "username profilePicture");

    res.status(201).json({
      success: true,
      message: "Comment added successfully! 💬",
      comments: updatedPost.comments,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  createPost,
  getAllPosts,
  likePost,
  addComment,
};
