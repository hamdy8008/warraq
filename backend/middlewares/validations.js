const { body, validationResult } = require("express-validator");
const User = require("../models/User");

const registerValidation = () => {
  return [
    body("name").trim().notEmpty().withMessage("Please write your name"),
    body("username")
      .trim()
      .notEmpty()
      .withMessage("Please choose a username")
      // custom validation: the username must not be used before
      .custom(async (value) => {
        const found = await User.findOne({ username: String(value).toLowerCase() });
        if (found) {
          throw new Error("This username is already taken");
        }
      }),
    body("email")
      .trim()
      .isEmail()
      .withMessage("Please write a valid email")
      .custom(async (value) => {
        const found = await User.findOne({ email: String(value).toLowerCase() });
        if (found) {
          throw new Error("This email is already registered");
        }
      }),
    body("password").isLength({ min: 6 }).withMessage("Password must be at least 6 characters"),
  ];
};

const loginValidation = () => {
  return [
    body("email").trim().isEmail().withMessage("Please write a valid email"),
    body("password").notEmpty().withMessage("Please write your password"),
  ];
};

const postValidation = () => {
  return [
    body("bookTitle").trim().notEmpty().withMessage("Please write the book title"),
    body("text").trim().notEmpty().withMessage("Please write something"),
  ];
};

// used for comments and messages, both have only text
const textValidation = () => {
  return [body("text").trim().notEmpty().withMessage("Please write something")];
};

// runs after the validations. if there is an error, send the first one
const checkValidation = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ status: "fail", message: errors.array()[0].msg });
  }
  next();
};

module.exports = {
  registerValidation,
  loginValidation,
  postValidation,
  textValidation,
  checkValidation,
};
