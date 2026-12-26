const express = require("express");
const {
  getPosts,
  getPost,
  createPost,
  updatePost,
  deletePost,
  toggleLike,
  getComments,
  addComment,
} = require("../controllers/postController");
const upload = require("../middlewares/upload");
const { postValidation, textValidation, checkValidation } = require("../middlewares/validations");

const router = express.Router();

router.get("/", getPosts);
// multer must run before the validation because it fills req.body
router.post("/", upload.single("image"), postValidation(), checkValidation, createPost);

router.get("/:id", getPost);
router.put("/:id", postValidation(), checkValidation, updatePost);
router.delete("/:id", deletePost);

router.patch("/:id/like", toggleLike);

router.get("/:id/comments", getComments);
router.post("/:id/comments", textValidation(), checkValidation, addComment);

module.exports = router;
