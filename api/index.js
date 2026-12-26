const app = require("../backend/index");
const connect = require("../backend/config/db");

module.exports = async (req, res) => {
  try {
    if (!process.env.SECRET_KEY) throw new Error("Missing signing key");
    await connect();
  } catch {
    return res.status(503).json({message: "Database or server configuration unavailable"});
  }
  req.url = req.url.replace(/^\/api(?=\/)/, "");
  return app(req, res);
};
