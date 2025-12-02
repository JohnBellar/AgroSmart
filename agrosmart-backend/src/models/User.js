const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  mobile: { type: String },
  role: { type: String, enum: ["farmer","admin","officer"], default: "farmer" },
  passwordHash: { type: String }, // hashed password
  isVerified: { type: Boolean, default: false }, // verified via OTP
  otp: {
    code: String,
    expiresAt: Date
  },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("User", userSchema);
