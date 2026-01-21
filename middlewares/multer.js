// this will upload files to local server storage (uploads folder)


// const multer = require("multer");
// const path = require("path");

// // Set up storage engine
// const storage = multer.diskStorage({
//   destination: function (req, file, cb) {
//     cb(null, "uploads/"); // specify the destination directory
//   },
//   filename: function (req, file, cb) {
//     cb(null, Date.now() + "-" + file.originalname); // specify the file name

//     // const now = new Date();
//     // const time =
//     //   now.getHours() + "-" + now.getMinutes() + "-" + now.getSeconds();

//     // const ext = path.extname(file.originalname);
//     // cb(null, time + ext);
//   },
// });
// const upload = multer({ storage: storage });
// module.exports = upload;



// this will upload files to cloudinary and store the cloudinary url in mongodb 

const cloudinary = require("cloudinary").v2;
const { CloudinaryStorage } = require("multer-storage-cloudinary");
const multer = require("multer");

// 1️ Configure cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// 2️ Configure multer storage
const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: "students_photos", // optional: folder in Cloudinary
    allowed_formats: ["jpg", "png", "jpeg"],
  },
});

const upload = multer({ storage });

module.exports = upload;
