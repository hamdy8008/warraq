const mongoose = require("mongoose");

// connect to MongoDB using the link that is saved in the .env file
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.localdb);
    console.log("Database connected");
  } catch (err) {
    // without a database the app is useless, so stop the server
    console.log("Database error:", err.message);
    process.exit(1);
  }
};

module.exports = connectDB;
