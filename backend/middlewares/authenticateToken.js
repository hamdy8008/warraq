const jwt = require("jsonwebtoken");

// this middleware runs before every protected route
const authenticateToken = (req, res, next) => {
  // the header looks like: "Bearer eyJhbGci..."
  const authHeader = req.headers.authorization;
  const token = authHeader && authHeader.split(" ")[1];

  if (!token) {
    return res.status(401).json({ status: "fail", message: "Please login first" });
  }

  try {
    // verify checks the signature and the expire date
    const data = jwt.verify(token, process.env.SECRET_KEY);
    req.user = data; // now every controller can use req.user.id
    next();
  } catch (err) {
    res.status(401).json({ status: "fail", message: "Invalid or expired token" });
  }
};

module.exports = authenticateToken;
