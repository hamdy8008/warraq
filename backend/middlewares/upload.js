const multer = require("multer");
const path = require("path");

const storage = multer.diskStorage({
  // where to save the file
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, "..", "uploads"));
  },
  // the name of the file: time + random number, so names are never repeated
  filename: (req, file, cb) => {
    const number = Math.round(Math.random() * 100000);
    const ext = path.extname(file.originalname).toLowerCase();
    cb(null, Date.now() + "-" + number + ext);
  },
});

// accept images only
const fileFilter = (req, file, cb) => {
  const allowed = [".jpg", ".jpeg", ".png", ".webp"];
  const ext = path.extname(file.originalname).toLowerCase();
  if (allowed.includes(ext)) {
    cb(null, true);
  } else {
    cb(new Error("Only images are allowed"));
  }
};

const upload = multer({
  storage: storage,
  fileFilter: fileFilter,
  limits: { fileSize: 2 * 1024 * 1024 }, // 2 MB
});

module.exports = upload;
