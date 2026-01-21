# File uploads using multer In cloudinary

A simple Node.js project to learn **file uploads** using **Multer** and **Cloudinary**, with **MongoDB** as the database.

---

## Features

- Upload student images using Cloudinary
- Save student details in MongoDB
- Retrieve student info along with Cloudinary image URL
- Practice using Multer for file uploads

---

## Technologies Used

- Node.js
- Express
- MongoDB / Mongoose
- Multer
- Cloudinary
- dotenv

---

## Project Structure

```plaintext
project-folder/
│
├─ config/
│   └─ db.js
├─ controllers/
│   └─ studentController.js
├─ middlewares/
│   └─ multer.js
├─ models/
│   └─ studentModel.js
├─ routes/
│   └─ studentRoutes.js
├─ uploads/         # optional, local uploads (for testing)
├─ server.js
├─ package.json
└─ .envSample

