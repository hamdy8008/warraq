const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const path = require("path");

// read the .env file before anything that needs it
dotenv.config();

const connectDB = require("./config/db");
const logger = require("./middlewares/logger");
const authenticateToken = require("./middlewares/authenticateToken");
const errorHandler = require("./middlewares/errorHandler");

const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const postRoutes = require("./routes/postRoutes");
const shelfRoutes = require("./routes/shelfRoutes");
const searchRoutes = require("./routes/searchRoutes");
const notificationRoutes = require("./routes/notificationRoutes");
const chatRoutes = require("./routes/chatRoutes");

const app = express();

// global middlewares
app.use(cors()); // allow the React app (port 3000) to call this server
app.use(express.json()); // read JSON from the request body
app.use(logger);
// make the uploaded images available, like: http://localhost:4000/uploads/x.png
app.get("/uploads/:id", require("./middlewares/upload").readImage);
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// public routes
app.use("/auth", authRoutes);

// protected routes: authenticateToken runs first
app.use("/users", authenticateToken, userRoutes);
app.use("/posts", authenticateToken, postRoutes);
app.use("/shelf", authenticateToken, shelfRoutes);
app.use("/search", authenticateToken, searchRoutes);
app.use("/notifications", authenticateToken, notificationRoutes);
app.use("/chats", authenticateToken, chatRoutes);

// if no route matched the url
app.use((req, res) => {
  res.status(404).json({ status: "fail", message: "Route not found" });
});

// the error handler must be the last one
app.use(errorHandler);

module.exports = app;
if (require.main === module) {
  const port = process.env.PORT || 4000;
  connectDB().then(() => app.listen(port, () => console.log("Listening on", port)))
    .catch(() => { console.error("Database connection failed"); process.exitCode = 1; });
}

