const express = require("express");
const { register, login } = require("../controllers/authController");
const {
  registerValidation,
  loginValidation,
  checkValidation,
} = require("../middlewares/validations");

const router = express.Router();

// these two routes are public, no token needed
router.post("/register", registerValidation(), checkValidation, register);
router.post("/login", loginValidation(), checkValidation, login);

module.exports = router;
