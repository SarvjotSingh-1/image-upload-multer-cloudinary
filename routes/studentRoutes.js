const express = require("express");
const router = express.Router();
const studentController = require("../controller/studentController");
const upload = require("../middlewares/multer");

router.post("/create", upload.single("photo"), studentController.createStudent);
router.get("/:id", studentController.getStudent);
module.exports = router;
