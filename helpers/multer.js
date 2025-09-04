const multer = require("multer");

// Multer storage configuration for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/"); // File destination folder
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + "profile"; // Create unique file name
    cb(null, file.fieldname + "-" + uniqueSuffix); // Define the filename
  },
});

// Initialize multer with the storage configuration
const upload = multer({ storage: storage });

module.exports = upload;
