const express = require("express");
const { getChats, openChat, getMessages, sendMessage } = require("../controllers/chatController");
const { textValidation, checkValidation } = require("../middlewares/validations");

const router = express.Router();

router.get("/", getChats);
router.post("/", openChat);
router.get("/:id/messages", getMessages);
router.post("/:id/messages", textValidation(), checkValidation, sendMessage);

module.exports = router;
