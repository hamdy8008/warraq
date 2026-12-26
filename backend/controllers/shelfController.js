const ShelfBook = require("../models/ShelfBook");

// anyone can see the shelf of any user
const getShelf = async (req, res, next) => {
  try {
    const books = await ShelfBook.find({ user: req.params.userId }).sort({ createdAt: -1 });
    res.json({ status: "success", data: { books } });
  } catch (err) {
    next(err);
  }
};

const addBook = async (req, res, next) => {
  try {
    const { title, author, status } = req.body;
    const book = await ShelfBook.create({ user: req.user.id, title, author, status });
    res.status(201).json({ status: "success", data: { book } });
  } catch (err) {
    next(err);
  }
};

const updateBook = async (req, res, next) => {
  try {
    // searching with the user id too, so nobody can change another user's book
    const book = await ShelfBook.findOne({ _id: req.params.id, user: req.user.id });
    if (!book) {
      return res.status(404).json({ status: "fail", message: "Book not found" });
    }
    book.status = req.body.status;
    await book.save();
    res.json({ status: "success", data: { book } });
  } catch (err) {
    next(err);
  }
};

const deleteBook = async (req, res, next) => {
  try {
    await ShelfBook.deleteOne({ _id: req.params.id, user: req.user.id });
    res.json({ status: "success", data: null });
  } catch (err) {
    next(err);
  }
};

module.exports = { getShelf, addBook, updateBook, deleteBook };
