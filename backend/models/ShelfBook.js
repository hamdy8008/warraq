const mongoose = require("mongoose");

// one book in the user's personal shelf
const shelfBookSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    title: { type: String, required: true },
    author: { type: String, default: "" },
    status: { type: String, enum: ["want", "reading", "finished"], default: "want" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("ShelfBook", shelfBookSchema);
