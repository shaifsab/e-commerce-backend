const express = require("express");
const {
  registration,
  loginController,
  verifyEmailAddress,
  forgatPass,
  resetPass,
  update,
  profile,
} = require("../../controllers/authControllers");
const upload = require("../../helpers/multer");
const authMiddleware = require("../../middleware/authMiddleware");
const RoleCheck = require("../../middleware/roleMiddleware");
const router = express.Router();

// User registration route
router.post("/registration", registration);

// Email verification route
router.post("/verifyemail", verifyEmailAddress);

// User login route
router.post("/login", loginController);

// Get user profile (access restricted to 'user', 'admin', or 'staff' roles)
router.get("/profile", authMiddleware, RoleCheck(["user", "admin", "stuff"]), profile);

// Forgot password route
router.post("/forgatpass", forgatPass);

// Password reset route (using random string and email as parameters)
router.post("/resetpassword/:randomstring", resetPass);

// Update user profile route (with avatar upload)
router.post("/update", authMiddleware, RoleCheck(["user", "admin", "stuff"]), upload.single('avatar'), update);

module.exports = router;
