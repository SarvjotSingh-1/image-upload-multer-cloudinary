const mongoose = require("mongoose");
const dbURI = process.env.DB_URI;

mongoose
  .connect(dbURI,)
  .then(() => console.log("Database connected successfully"))
  .catch((err) => console.error("Database connection error:", err));

const connet_DB = mongoose.connection;

module.exports = connet_DB;
