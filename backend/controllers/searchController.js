const User = require("../models/User");
const Post = require("../models/Post");

// GET /search?q=word
const search = async (req, res, next) => {
  try {
    const word = String(req.query.q || "").trim().toLowerCase();
    if (!word) {
      return res.json({ status: "success", data: { users: [], posts: [] } });
    }

    // get the data then use filter() to keep only what has the word
    const allUsers = await User.find({}, { name: 1, username: 1, avatar: 1, favoriteGenre: 1 });
    const users = allUsers.filter(
      (user) => user.name.toLowerCase().includes(word) || user.username.includes(word)
    );

    const allPosts = await Post.find({})
      .sort({ createdAt: -1 })
      .populate("user", "name username avatar");
    const posts = allPosts.filter(
      (post) =>
        post.text.toLowerCase().includes(word) ||
        post.bookTitle.toLowerCase().includes(word) ||
        post.tags.includes(word)
    );

    res.json({ status: "success", data: { users, posts } });
  } catch (err) {
    next(err);
  }
};

module.exports = { search };
