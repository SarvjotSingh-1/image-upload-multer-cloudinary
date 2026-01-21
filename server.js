require("dotenv").config();
const express = require("express");
const app = express();
const port = process.env.PORT || 3000;
const bodyParser = require("body-parser");
const studentsRoute = require("./routes/studentRoutes");
const connectDB = require("./config/db");

connectDB;

app.use(bodyParser.json());
app.use(express.json());

app.use("/students", studentsRoute);

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
