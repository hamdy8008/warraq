const mongoose = require("mongoose");
const multer = require("multer");
const Image = mongoose.model("Image", new mongoose.Schema({ bytes: Buffer, mime: String }));
const parser = multer({storage: multer.memoryStorage(), limits: {fileSize: 2097152}});
function imageType(b) {
  if (b.subarray(0, 8).toString("hex") === "89504e470d0a1a0a") return "image/png";
  if (b.subarray(0, 3).toString("hex") === "ffd8ff") return "image/jpeg";
  if (b.toString("ascii",0,4) === "RIFF" && b.toString("ascii",8,12) === "WEBP") return "image/webp";
}
exports.single = field => [parser.single(field), async (req, res, next) => {
  if (!req.file) return next();
  try {
    const mime = imageType(req.file.buffer);
    if (!mime) return next(new Error("Only images are allowed"));
    const image = await Image.create({ bytes: req.file.buffer, mime });
    req.file.filename = image.id;
    next();
  } catch (error) { next(error); }
}];
exports.readImage = async (req, res, next) => {
  if (!/^[a-f0-9]{24}$/i.test(req.params.id)) return next();
  try {
    const image = await Image.findById(req.params.id);
    if (!image) return res.sendStatus(404);
    res.set("X-Content-Type-Options", "nosniff").type(image.mime).send(image.bytes);
  } catch (error) { next(error); }
};
