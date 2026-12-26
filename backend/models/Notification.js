const mongoose = require("mongoose");

const notificationSchema = new mongoose.Schema(
  {
    to: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    from: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    kind: { type: String, enum: ["like", "comment", "message"], required: true },
    // like and comment have a post, message has a chat
    post: { type: mongoose.Schema.Types.ObjectId, ref: "Post" },
    chat: { type: mongoose.Schema.Types.ObjectId, ref: "Chat" },
    isRead: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Notification", notificationSchema);
