const mongoose = require("mongoose");

const postSchema = new mongoose.Schema(
  {
    // reference to the user who wrote the post
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    // every post must be one of these 3 kinds
    kind: { type: String, enum: ["review", "quote", "question"], required: true },
    bookTitle: { type: String, required: true },
    text: { type: String, required: true },
    // from 1 to 5 for reviews. 0 means there is no rating
    rating: { type: Number, min: 0, max: 5, default: 0 },
    tags: [String],
    image: { type: String, default: "" },
    // ids of the users who liked the post
    likes: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
    // the number is saved here so the feed doesn't have to load all comments
    commentsCount: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Post", postSchema);
