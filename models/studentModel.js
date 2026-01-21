const { time } = require("console");
const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const studentSchema = new Schema(
  {
    name: {
      type: String,
      required: false,
    },
    age: {
      type: Number,
      required: false,
    },
    email: {
      type: String,
      required: false,
      unique: true,
    },
    phone: {
      type: String,
      required: false,
    },
    address: {
      type: String,
      required: false,
    },
    photo: {
      type: String, //store base64 data
    },
  },
  { timestamps: true },
);
const Student = mongoose.model("Student", studentSchema);
module.exports = Student;
