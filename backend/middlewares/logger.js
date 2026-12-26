// print every request, it helps in debugging
const logger = (req, res, next) => {
  console.log(req.method, req.url);
  next(); // without next() the request will stop here
};

module.exports = logger;
