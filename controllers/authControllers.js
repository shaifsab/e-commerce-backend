const cloudinary = require("../helpers/cloudinary");
const generateRandomString = require("../helpers/generateRandomString");
const { sendMail } = require("../helpers/mail");
const { verifyEmailTemplate, resetPassTemplate } = require("../helpers/templates");
const { emailValidator } = require("../helpers/validators");
const userSchema = require("../models/userSchema");
const jwt = require("jsonwebtoken");
const fs = require("fs");

// Registration Controller
const registerUser = async (req, res) => {
  const { fullName, email, password, avatar, address, phone, role } = req.body;

  try {
    // Input validation
    if (!fullName) return res.status(400).send({ error: "FullName is required!" });
    if (!email) return res.status(400).send({ error: "Email is required!" });
    if (!phone) return res.status(400).send({ error: "Phone is required!" });
    if (!password) return res.status(400).send({ error: "Password is required!" });
    if (emailValidator(email)) return res.status(400).send({ error: "Email is not valid" });

    // Check if email already exists
    const existingUser = await userSchema.findOne({ email });
    if (existingUser) return res.status(400).send({ error: "Email already exists!" });

    // Generate a 4-digit OTP
    const randomOtp = Math.floor(Math.random() * 9000);

    // Create new user
    const user = new userSchema({
      fullName,
      email,
      password,
      avatar,
      address,
      phone,
      role,
      otp: randomOtp,
      otpExpiredAt: new Date(Date.now() + 5 * 60 * 1000), // OTP expires in 5 minutes
    });
    await user.save();

    // Send OTP verification email
    sendMail(email, "Verify your email.", verifyEmailTemplate, randomOtp);

    res.status(201).send({ success: "Registration successful! Please verify your email." });
  } catch (error) {
    res.status(500).send({ error: "Server error!" });
  }
};

// Email Verification Controller
const verifyEmailAddress = async (req, res) => {
  const { email, otp } = req.body;

  try {
    if (!email || !otp) return res.status(400).send({ error: "Invalid request!" });

    // Find user with matching email and OTP, and ensure OTP has not expired
    const verifiedUser = await userSchema.findOne({
      email,
      otp,
      otpExpiredAt: { $gt: Date.now() }, // OTP not expired
    });
    if (!verifiedUser) return res.status(400).send({ error: "Invalid OTP!" });

    // Clear OTP and mark email as verified
    verifiedUser.otp = null;
    verifiedUser.otpExpiredAt = null;
    verifiedUser.isVarified = true;
    await verifiedUser.save();

    res.status(200).send({ success: "Email verified successfully!" });
  } catch (error) {
    res.status(500).send({ error: "Server error!" });
  }
};

// Login Controller
const loginUser = async (req, res) => {
  const { email, password } = req.body;

  try {
    // Input validation
    if (!email) return res.status(400).send({ error: "Email is required!" });
    if (emailValidator(email)) return res.status(400).send({ error: "Email is not valid" });
    if (!password) return res.status(400).send({ error: "Password is required!" });

    // Find user by email
    const existingUser = await userSchema.findOne({ email });
    if (!existingUser) return res.status(400).send({ error: "User not found!" });

    // Check if password is valid
    const isPasswordValid = await existingUser.isPasswordValid(password);
    if (!isPasswordValid) return res.status(400).send({ error: "Wrong password" });

    // Check if the email is verified
    if (!existingUser.isVarified) return res.status(400).send({ error: "Email is not verified!" });

    // Generate JWT token for authentication
    const accessToken = jwt.sign(
      {
        data: {
          email: existingUser.email,
          id: existingUser._id,
          role: existingUser.role,
        },
      },
      process.env.JWT_SEC,
      { expiresIn: "24h" }
    );

    // User data for response
    const loggedUser = {
      email: existingUser.email,
      _id: existingUser._id,
      fullName: existingUser.fullName,
      avatar: existingUser.avatar,
      isVarified: existingUser.isVarified,
      phone: existingUser.phone,
      address: existingUser.address,
      role: existingUser.role,
      createdAt: existingUser.createdAt,
      updatedAt: existingUser.updatedAt,
    };

    res.status(200).send({ success: "Login successful", user: loggedUser, accessToken });
  } catch (error) {
    res.status(500).send({ error: "Server error!" });
  }
};

// User Profile Controller
const getUserProfile = async (req, res) => {
  try {
    const user = await userSchema.findById(req.user.id);
    if (!user) return res.status(400).send({ error: "User not found!" });

    const userProfile = {
      email: user.email,
      _id: user._id,
      fullName: user.fullName,
      avatar: user.avatar,
      isVarified: user.isVarified,
      phone: user.phone,
      address: user.address,
      role: user.role,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };

    res.status(200).send({ profile: userProfile });
  } catch (error) {
    res.status(500).send({ error: "Server error!" });
  }
};

// Forgot Password Controller
const forgotPassword = async (req, res) => {
  const { email } = req.body;

  try {
    if (!email) return res.status(400).send("Email is required!");

    // Check if user exists
    const existingUser = await userSchema.findOne({ email });
    if (!existingUser) return res.status(400).send("User not found!");

    // Generate a random string for password reset
    const resetString = generateRandomString(28);
    existingUser.resetPassId = resetString;
    existingUser.resetPassExpiredAt = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes expiry
    await existingUser.save();

    // Send password reset email
    sendMail(email, "Reset Password.", resetPassTemplate, resetString);
    res.status(201).send("Check your email for password reset instructions");
  } catch (error) {
    res.status(500).send("Server error!");
  }
};

// Reset Password Controller
const resetPassword = async (req, res) => {
  try {
    const { newPass } = req.body;
    const resetString = req.params.randomstring;
    const email = req.query.email;

    // Find user with matching reset ID and ensure it hasn't expired
    const existingUser = await userSchema.findOne({
      email,
      resetPassId: resetString,
      resetPassExpiredAt: { $gt: Date.now() },
    });
    if (!existingUser) return res.status(400).send("Invalid request!");
    if (!newPass) return res.status(400).send("Please input your new password");

    // Update password and reset password fields
    existingUser.password = newPass;
    existingUser.resetPassId = null;
    existingUser.resetPassExpiredAt = null;
    await existingUser.save();

    res.status(200).send("Password reset successfully!");
  } catch (error) {
    res.status(500).send("Server error!");
  }
};

// Update User Profile Controller
const updateUserProfile = async (req, res) => {
  const { fullName, password } = req.body;

  try {
    const existingUser = await userSchema.findById(req.user.id);

    // Update full name and password if provided
    if (fullName) existingUser.fullName = fullName.trim().split(/\s+/).join(" ");
    if (password) existingUser.password = password;

    // Handle avatar upload
    if (req?.file?.path) {
      // Delete existing avatar if any
      if (existingUser.avatar)
        await cloudinary.uploader.destroy(
          existingUser.avatar.split("/").pop().split(".")[0]
        );

      // Upload new avatar
      const result = await cloudinary.uploader.upload(req.file.path, { folder: "Avatar" });
      existingUser.avatar = result.url;
      fs.unlinkSync(req.file.path); // Delete temp file after upload
    }

    await existingUser.save();
    res.status(200).send(existingUser);
  } catch (error) {
    res.status(500).send("Server error!");
  }
};

// Export all controllers
module.exports = {
  registerUser,
  verifyEmailAddress,
  loginUser,
  forgotPassword,
  resetPassword,
  updateUserProfile,
  getUserProfile,
};
