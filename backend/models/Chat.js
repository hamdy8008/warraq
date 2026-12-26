const mongoose = require("mongoose");

// a conversation between two users
const chatSchema = new mongoose.Schema(
  {
    members: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
    // saved here to show it in the conversations list
    lastMessage: { type: String, default: "" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Chat", chatSchema);
