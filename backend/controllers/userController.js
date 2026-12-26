const User = require("../models/User");

// data of the logged in user
const getMe = async (req, res, next) => {
  try {
    // { password: 0 } is a projection, it means don't return the password
    const user = await User.findById(req.user.id, { password: 0 });
    if (!user) {
      return res.status(401).json({ status: "fail", message: "Please login first" });
    }
    res.json({ status: "success", data: { user } });
  } catch (err) {
    next(err);
  }
};

// data of any user, for the profile page (without the email)
const getUser = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id, { password: 0, email: 0 });
    if (!user) {
      return res.status(404).json({ status: "fail", message: "User not found" });
    }
    res.json({ status: "success", data: { user } });
  } catch (err) {
    next(err);
  }
};

const updateMe = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id, { password: 0 });
    if (!user) {
      return res.status(404).json({ status: "fail", message: "User not found" });
    }

    const { name, bio, favoriteGenre } = req.body;
    if (name) user.name = name;
    // bio and genre can be empty, so check undefined only
    if (bio !== undefined) user.bio = bio;
    if (favoriteGenre !== undefined) user.favoriteGenre = favoriteGenre;
    // req.file exists only if the user uploaded a new photo
    if (req.file) user.avatar = req.file.filename;

    await user.save();
    res.json({ status: "success", data: { user } });
  } catch (err) {
    next(err);
  }
};

module.exports = { getMe, getUser, updateMe };
