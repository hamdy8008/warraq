const mongoose = require("mongoose");
let pending;
module.exports = async function connectDB() {
  if (mongoose.connection.readyState === 1) return;
  if (!pending) {
    pending = mongoose.connect(process.env.MONGODB_URI || process.env.localdb, {
      serverSelectionTimeoutMS: 8000, maxPoolSize: 5
    }).finally(() => { pending = undefined; });
  }
  await pending;
};
