const fs = require("fs");
const path = require("path");
const Post = require("../models/Post");
const Comment = require("../models/Comment");
const Notification = require("../models/Notification");

// the user fields that we need to show beside every post or comment
const userFields = "name username avatar";

// "novel, Egypt" => ["novel", "egypt"]
const makeTags = (text) => {
  if (!text) return [];
  return String(text)
    .split(",")
    .map((tag) => tag.trim().toLowerCase())
    .filter((tag) => tag !== "");
};

// GET /posts?page=1&kind=review&tag=novel&user=ID
const getPosts = async (req, res, next) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = 5;

    // add only the filters that came in the url
    const filter = {};
    if (req.query.kind) filter.kind = req.query.kind;
    if (req.query.tag) filter.tags = req.query.tag;
    if (req.query.user) filter.user = req.query.user;

    const posts = await Post.find(filter)
      .sort({ createdAt: -1 }) // newest first
      .skip((page - 1) * limit) // page 2 skips the first 5 posts
      .limit(limit)
      .populate("user", userFields); // replace the user id with the user data

    const total = await Post.countDocuments(filter);

    res.json({
      status: "success",
      data: { posts, hasMore: page * limit < total },
    });
  } catch (err) {
    next(err);
  }
};

const getPost = async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id).populate("user", userFields);
    if (!post) {
      return res.status(404).json({ status: "fail", message: "Post not found" });
    }
    res.json({ status: "success", data: { post } });
  } catch (err) {
    next(err);
  }
};

const createPost = async (req, res, next) => {
  try {
    const { kind, bookTitle, text, rating, tags } = req.body;

    const post = await Post.create({
      user: req.user.id, // from the token, not from the body
      kind,
      bookTitle,
      text,
      rating: kind === "review" ? rating : 0, // only reviews have stars
      tags: makeTags(tags),
      image: req.file ? req.file.filename : "",
    });

    await post.populate("user", userFields);
    res.status(201).json({ status: "success", data: { post } });
  } catch (err) {
    next(err);
  }
};

const updatePost = async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) {
      return res.status(404).json({ status: "fail", message: "Post not found" });
    }
    // authorization: only the owner can edit
    if (post.user.toString() !== req.user.id) {
      return res.status(403).json({ status: "fail", message: "This is not your post" });
    }

    post.bookTitle = req.body.bookTitle;
    post.text = req.body.text;
    await post.save();

    await post.populate("user", userFields);
    res.json({ status: "success", data: { post } });
  } catch (err) {
    next(err);
  }
};

const deletePost = async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) {
      return res.status(404).json({ status: "fail", message: "Post not found" });
    }
    if (post.user.toString() !== req.user.id) {
      return res.status(403).json({ status: "fail", message: "This is not your post" });
    }

    await Post.deleteOne({ _id: post._id });
    // delete everything related to this post too
    await Comment.deleteMany({ post: post._id });
    await Notification.deleteMany({ post: post._id });

    // delete the image from the uploads folder
    if (post.image) {
      const imagePath = path.join(__dirname, "..", "uploads", post.image);
      if (fs.existsSync(imagePath)) fs.unlinkSync(imagePath);
    }

    res.json({ status: "success", data: null });
  } catch (err) {
    next(err);
  }
};

// the same route is used for like and unlike
const toggleLike = async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) {
      return res.status(404).json({ status: "fail", message: "Post not found" });
    }

    const liked = post.likes.find((id) => id.toString() === req.user.id);
    const isOwner = post.user.toString() === req.user.id;

    if (liked) {
      // unlike: $pull removes the id from the array
      await Post.updateOne({ _id: post._id }, { $pull: { likes: req.user.id } });
      await Notification.deleteMany({ post: post._id, from: req.user.id, kind: "like" });
    } else {
      // like: $addToSet adds the id only if it is not there
      await Post.updateOne({ _id: post._id }, { $addToSet: { likes: req.user.id } });
      // don't send a notification if I liked my own post
      if (!isOwner) {
        await Notification.create({
          to: post.user,
          from: req.user.id,
          kind: "like",
          post: post._id,
        });
      }
    }

    res.json({ status: "success", data: { liked: !liked } });
  } catch (err) {
    next(err);
  }
};

const getComments = async (req, res, next) => {
  try {
    const comments = await Comment.find({ post: req.params.id })
      .sort({ createdAt: 1 }) // oldest first
      .populate("user", userFields);
    res.json({ status: "success", data: { comments } });
  } catch (err) {
    next(err);
  }
};

const addComment = async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) {
      return res.status(404).json({ status: "fail", message: "Post not found" });
    }

    const comment = await Comment.create({
      post: post._id,
      user: req.user.id,
      text: req.body.text,
    });
    // $inc increases the number by 1
    await Post.updateOne({ _id: post._id }, { $inc: { commentsCount: 1 } });

    if (post.user.toString() !== req.user.id) {
      await Notification.create({
        to: post.user,
        from: req.user.id,
        kind: "comment",
        post: post._id,
      });
    }

    await comment.populate("user", userFields);
    res.status(201).json({ status: "success", data: { comment } });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getPosts,
  getPost,
  createPost,
  updatePost,
  deletePost,
  toggleLike,
  getComments,
  addComment,
};
