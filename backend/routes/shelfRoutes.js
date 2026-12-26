const express = require("express");
const { getShelf, addBook, updateBook, deleteBook } = require("../controllers/shelfController");

const router = express.Router();

router.get("/:userId", getShelf);
router.post("/", addBook);
router.patch("/:id", updateBook);
router.delete("/:id", deleteBook);

module.exports = router;
