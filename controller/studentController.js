const student = require("../models/studentModel");

exports.createStudent = async (req, res) => {
  try {
    console.log(req.file); // req.file.path contains Cloudinary URL
    const { name, age, email, phone, address } = req.body;
    // const photoPath = req.file.path ? req.file.path : null;
    const newStudent = new student({
      name,
      age,
      email,
      phone,
      address,
      //   photo:photoPath,
      photo: req.file.path, // Cloudinary URL
    });

    const savedStudent = await newStudent.save();
    res.status(201).json(savedStudent);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error creating student", error: error.message });
  }
};

exports.getStudent = async (req, res) => {
  try {
    const studentData = await student.findById(req.params.id);
    if (!studentData)
      return res.status(404).json({ message: "Student not found" });

    const students = await student.find();
    res.status(200).json(studentData);
    // res.json({
    //   name: studentData.name,
    //   email: studentData.email,

    //   photo: studentData.photo, // <-- this is the Cloudinary URL
    // });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error fetching student", error: error.message });
  }
};
