const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const bcrypt = require("bcrypt");

// User schema for storing user details
const userSchema = new Schema(
  {
    fullName: {
      type: String,
      required: true, // Full name is required
    },
    email: {
      type: String,
      required: true,
      unique: true, // Email must be unique
    },
    password: {
      type: String,
      required: true, // Password is required
    },
    address: {
      type: String,
      default: null, // Optional address field
    },
    phone: {
      type: Number,
      required: true, // Phone number is required
    },
    avatar: {
      type: String,
      default: "", // Default avatar
    },
    role: {
      type: String,
      default: "user",
      enum: ["user", "admin", "stuff"], // User roles
    },
    otp: {
      type: String, // OTP for email verification
    },
    otpExpiredAt: {
      type: Date, // OTP expiration time
    },
    isVarified: {
      type: Boolean,
      default: false, // Whether the email is verified or not
    },
    resetPassId: {
      type: String, // Password reset ID
    },
    resetPassExpiredAt: {
      type: Date, // Password reset expiration time
    },
  },
  {
    timestamps: true, // Automatically add createdAt and updatedAt fields
  }
);

// Encrypt password before saving the user document
userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  this.password = await bcrypt.hash(this.password, 10); // Hash password with bcrypt
  next();
});

// Compare provided password with stored password
userSchema.methods.isPasswordValid = async function (password) {
  return await bcrypt.compare(password, this.password); // Return true if passwords match
};

module.exports = mongoose.model("User", userSchema);
