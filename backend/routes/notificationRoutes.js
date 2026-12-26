const express = require("express");
const {
  getNotifications,
  readOne,
  readAll,
} = require("../controllers/notificationController");

const router = express.Router();

router.get("/", getNotifications);
router.patch("/read-all", readAll);
router.patch("/:id/read", readOne);

module.exports = router;
