// this middleware only runs when a controller calls next(err)
// express knows it is for errors because it has 4 parameters
const errorHandler = (err, req, res, next) => {
  // CastError = the id in the url is not a real MongoDB id
  if (err.name === "CastError") {
    return res.status(404).json({ status: "fail", message: "Not found" });
  }

  // ValidationError = the data doesn't match the mongoose schema
  // MulterError = the uploaded file is too big
  if (err.name === "ValidationError" || err.name === "MulterError" || err.message === "Only images are allowed") {
    return res.status(400).json({ status: "fail", message: err.message });
  }

  console.log(err.stack);
  res.status(500).json({ status: "error", message: "Something went wrong" });
};

module.exports = errorHandler;
