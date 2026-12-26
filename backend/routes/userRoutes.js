const express = require("express");
const { getMe, getUser, updateMe } = require("../controllers/userController");
const upload = require("../middlewares/upload");

const router = express.Router();

// "/me" must be before "/:id", or express will think that "me" is an id
router.get("/me", getMe);
router.put("/me", upload.single("avatar"), updateMe);
router.get("/:id", getUser);

module.exports = router;
