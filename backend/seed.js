// run "npm run seed" to add test data
// WARNING: it deletes the old data in the database first
const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const dotenv = require("dotenv");
dotenv.config();

const connectDB = require("./config/db");
const User = require("./models/User");
const Post = require("./models/Post");
const Comment = require("./models/Comment");
const ShelfBook = require("./models/ShelfBook");
const Notification = require("./models/Notification");
const Chat = require("./models/Chat");
const Message = require("./models/Message");

const seed = async () => {
  if (process.env.MONGODB_URI || !/^mongodb:\/\/(localhost|127\.0\.0\.1)(:\d+)?\/warraq[\w-]*$/.test(process.env.localdb)) throw new Error("Use a local warraq demo database only");
  await connectDB();

  // empty all the collections
  await User.deleteMany({});
  await Post.deleteMany({});
  await Comment.deleteMany({});
  await ShelfBook.deleteMany({});
  await Notification.deleteMany({});
  await Chat.deleteMany({});
  await Message.deleteMany({});

  // all the test users have the same password
  const password = await bcrypt.hash("123456", 10);

  const nour = await User.create({
    name: "Nour Samir",
    username: "nour",
    email: "nour@test.com",
    password,
    bio: "I read on the metro.",
    favoriteGenre: "Novels",
  });
  const karim = await User.create({
    name: "Karim Adel",
    username: "karim",
    email: "karim@test.com",
    password,
    bio: "History books and coffee.",
    favoriteGenre: "History",
  });
  const salma = await User.create({
    name: "Salma Hany",
    username: "salma",
    email: "salma@test.com",
    password,
    favoriteGenre: "Mystery",
  });

  const posts = [
    { user: karim._id, kind: "question", bookTitle: "The Days", text: "Should I read the three parts together or take a break between them?", tags: ["classic"] },
    { user: salma._id, kind: "review", bookTitle: "And Then There Were None", text: "I suspected everyone and I was still wrong. Finished it in two nights.", rating: 5, tags: ["mystery"] },
    { user: nour._id, kind: "review", bookTitle: "Utopia", text: "Short and dark. The idea is strong but I wanted more about the characters.", rating: 3, tags: ["novel", "egypt"] },
    { user: karim._id, kind: "review", bookTitle: "Sapiens", text: "Easy to read for a history book. Some chapters repeat the same idea.", rating: 4, tags: ["history"] },
    { user: salma._id, kind: "question", bookTitle: "Sherlock Holmes", text: "Which story is the best one to start with?", tags: ["mystery"] },
    { user: nour._id, kind: "review", bookTitle: "Palace Walk", text: "The house feels like a real place. The first 50 pages are slow, then you can't stop.", rating: 5, tags: ["novel", "egypt"], likes: [karim._id, salma._id], commentsCount: 1 },
  ];
  // create them one by one so every post has a different time
  let lastPost;
  for (const post of posts) {
    lastPost = await Post.create(post);
  }

  await Comment.create({ post: lastPost._id, user: karim._id, text: "Read the rest of the trilogy, it gets better." });
  await Notification.create({ to: nour._id, from: karim._id, kind: "comment", post: lastPost._id });
  await Notification.create({ to: nour._id, from: salma._id, kind: "like", post: lastPost._id });

  await ShelfBook.create({ user: nour._id, title: "Palace of Desire", author: "Naguib Mahfouz", status: "reading" });
  await ShelfBook.create({ user: nour._id, title: "Palace Walk", author: "Naguib Mahfouz", status: "finished" });
  await ShelfBook.create({ user: nour._id, title: "Sapiens", author: "Yuval Noah Harari", status: "want" });

  const chat = await Chat.create({ members: [nour._id, karim._id], lastMessage: "Sure, I will bring it on Sunday" });
  await Message.create({ chat: chat._id, sender: nour._id, text: "Can I borrow Sapiens from you?" });
  await Message.create({ chat: chat._id, sender: karim._id, text: "Sure, I will bring it on Sunday" });

  console.log("Test data added. Login with nour@test.com and password 123456");
  await mongoose.disconnect();
};

seed();

