const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    // unique = two users can't have the same value
    username: { type: String, required: true, unique: true, lowercase: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true }, // hashed, never the real password
    bio: { type: String, default: "" },
    favoriteGenre: { type: String, default: "" },
    avatar: { type: String, default: "" }, // file name inside the uploads folder
  },
  { timestamps: true } // adds createdAt and updatedAt
);

module.exports = mongoose.model("User", userSchema);
