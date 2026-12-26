const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const sendWelcomeMail = require("../config/mailer");

// create a token that has the user id inside it
const createToken = (user) => {
  return jwt.sign({ id: user._id }, process.env.SECRET_KEY, { expiresIn: "1d" });
};

// choose what to send to the frontend (the password must not be sent)
const userData = (user) => {
  return {
    _id: user._id,
    name: user.name,
    username: user.username,
    email: user.email,
    bio: user.bio,
    favoriteGenre: user.favoriteGenre,
    avatar: user.avatar,
  };
};

const register = async (req, res, next) => {
  try {
    const { name, username, email, password } = req.body;

    // 10 is the number of hashing rounds (salt)
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({ name, username, email, password: hashedPassword });

    sendWelcomeMail(user.email, user.name);

    res.status(201).json({
      status: "success",
      data: { token: createToken(user), user: userData(user) },
    });
  } catch (err) {
    next(err);
  }
};

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email: email.toLowerCase() });

    // compare the written password with the hashed one
    const isMatch = user && (await bcrypt.compare(password, user.password));

    // the same message for both cases, so nobody can guess registered emails
    if (!isMatch) {
      return res.status(401).json({ status: "fail", message: "Wrong email or password" });
    }

    res.json({
      status: "success",
      data: { token: createToken(user), user: userData(user) },
    });
  } catch (err) {
    next(err);
  }
};

module.exports = { register, login };
