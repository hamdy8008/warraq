const Chat = require("../models/Chat");
const Message = require("../models/Message");
const User = require("../models/User");
const Notification = require("../models/Notification");

// all the conversations of the logged in user
const getChats = async (req, res, next) => {
  try {
    // members is an array, MongoDB checks if my id is inside it
    const chats = await Chat.find({ members: req.user.id })
      .sort({ updatedAt: -1 })
      .populate("members", "name username avatar");
    res.json({ status: "success", data: { chats } });
  } catch (err) {
    next(err);
  }
};

// open the chat with a user, or create it if this is the first time
const openChat = async (req, res, next) => {
  try {
    const { userId } = req.body;
    if (userId === req.user.id) {
      return res.status(400).json({ status: "fail", message: "You can't message yourself" });
    }

    const otherUser = await User.findById(userId);
    if (!otherUser) {
      return res.status(404).json({ status: "fail", message: "User not found" });
    }

    // find a chat that has both of us
    let chat = await Chat.findOne({
      $and: [{ members: req.user.id }, { members: otherUser._id }],
    });
    if (!chat) {
      chat = await Chat.create({ members: [req.user.id, otherUser._id] });
    }
    res.json({ status: "success", data: { chat } });
  } catch (err) {
    next(err);
  }
};

const getMessages = async (req, res, next) => {
  try {
    // the user must be a member, or he can read other people's messages
    const chat = await Chat.findOne({ _id: req.params.id, members: req.user.id });
    if (!chat) {
      return res.status(404).json({ status: "fail", message: "Chat not found" });
    }
    const messages = await Message.find({ chat: chat._id }).sort({ createdAt: 1 });

    // he opened the chat, so its notifications are read now
    await Notification.updateMany(
      { to: req.user.id, chat: chat._id },
      { $set: { isRead: true } }
    );

    res.json({ status: "success", data: { messages } });
  } catch (err) {
    next(err);
  }
};

const sendMessage = async (req, res, next) => {
  try {
    const chat = await Chat.findOne({ _id: req.params.id, members: req.user.id });
    if (!chat) {
      return res.status(404).json({ status: "fail", message: "Chat not found" });
    }

    const message = await Message.create({
      chat: chat._id,
      sender: req.user.id,
      text: req.body.text,
    });

    chat.lastMessage = message.text;
    await chat.save(); // this also changes updatedAt, so the chat goes to the top

    // the receiver is the member that is not me
    const receiver = chat.members.find((id) => id.toString() !== req.user.id);
    await Notification.create({
      to: receiver,
      from: req.user.id,
      kind: "message",
      chat: chat._id,
    });

    res.status(201).json({ status: "success", data: { message } });
  } catch (err) {
    next(err);
  }
};

module.exports = { getChats, openChat, getMessages, sendMessage };
