const Notification = require("../models/Notification");

const getNotifications = async (req, res, next) => {
  try {
    const notifications = await Notification.find({ to: req.user.id })
      .sort({ createdAt: -1 })
      .limit(20)
      .populate("from", "name username avatar")
      .populate("post", "bookTitle");
    // count all the unread ones, not only the 20 above
    const unread = await Notification.countDocuments({ to: req.user.id, isRead: false });
    res.json({ status: "success", data: { notifications, unread } });
  } catch (err) {
    next(err);
  }
};

const readOne = async (req, res, next) => {
  try {
    await Notification.updateOne(
      { _id: req.params.id, to: req.user.id },
      { $set: { isRead: true } }
    );
    res.json({ status: "success", data: null });
  } catch (err) {
    next(err);
  }
};

const readAll = async (req, res, next) => {
  try {
    await Notification.updateMany({ to: req.user.id }, { $set: { isRead: true } });
    res.json({ status: "success", data: null });
  } catch (err) {
    next(err);
  }
};

module.exports = { getNotifications, readOne, readAll };
