const crypto = require("crypto");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const { sendEmail } = require("../utils/email");

const OTP_EXPIRES_MIN = Number(process.env.OTP_EXPIRES_MIN || 15);

function genOtpCode() {
  // 6-digit numeric OTP
  return Math.floor(100000 + Math.random() * 900000).toString();
}

function signToken(user) {
  return jwt.sign(
    { id: user._id, email: user.email, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || "7d" }
  );
}

// POST /api/auth/register
exports.register = async (req, res) => {
  try {
    const { name, email, password, mobile, role } = req.body;
    if (!name || !email || !password) return res.status(400).json({ error: "name, email and password required" });

    const existing = await User.findOne({ email: email.toLowerCase() });
    if (existing) return res.status(400).json({ error: "Email already registered" });

    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(password, salt);

    const otpCode = genOtpCode();
    const expiresAt = new Date(Date.now() + OTP_EXPIRES_MIN * 60 * 1000);

    const user = await User.create({
      name,
      email: email.toLowerCase(),
      mobile,
      role: role || "farmer",
      passwordHash,
      isVerified: false,
      otp: { code: otpCode, expiresAt }
    });

    // send otp email
    await sendEmail({
      to: user.email,
      subject: "AgroSmart — Verify your email (OTP)",
      text: `Your OTP is ${otpCode}. It expires in ${OTP_EXPIRES_MIN} minutes.`,
      html: `<p>Your AgroSmart OTP is <b>${otpCode}</b>. It expires in ${OTP_EXPIRES_MIN} minutes.</p>`
    });

    res.json({ success: true, message: "Registered. OTP sent to email. Verify to activate account." });
  } catch (err) {
    console.error("register error", err);
    res.status(500).json({ error: err.message });
  }
};

// POST /api/auth/resend-otp
exports.resendOtp = async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) return res.status(400).json({ error: "email required" });
    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) return res.status(404).json({ error: "User not found" });

    const otpCode = genOtpCode();
    user.otp = { code: otpCode, expiresAt: new Date(Date.now() + OTP_EXPIRES_MIN * 60 * 1000) };
    await user.save();

    await sendEmail({
      to: user.email,
      subject: "AgroSmart — Your new OTP",
      text: `Your new OTP is ${otpCode}.`,
      html: `<p>Your new AgroSmart OTP is <b>${otpCode}</b>.</p>`
    });

    res.json({ success: true, message: "OTP resent" });
  } catch (err) {
    console.error("resendOtp", err);
    res.status(500).json({ error: err.message });
  }
};

// POST /api/auth/verify-otp
exports.verifyOtp = async (req, res) => {
  try {
    const { email, otp } = req.body;
    if (!email || !otp) return res.status(400).json({ error: "email and otp required" });

    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) return res.status(404).json({ error: "User not found" });

    if (!user.otp || user.otp.code !== otp) return res.status(400).json({ error: "Invalid OTP" });

    if (new Date() > new Date(user.otp.expiresAt)) return res.status(400).json({ error: "OTP expired" });

    user.isVerified = true;
    user.otp = { code: null, expiresAt: null };
    await user.save();

    // optional: auto-issue token on verify
    const token = signToken(user);
    res.json({ success: true, message: "Verified", token });
  } catch (err) {
    console.error("verifyOtp", err);
    res.status(500).json({ error: err.message });
  }
};

// POST /api/auth/login
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ error: "email and password required" });

    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) return res.status(400).json({ error: "Invalid credentials" });

    const ok = await bcrypt.compare(password, user.passwordHash || "");
    if (!ok) return res.status(400).json({ error: "Invalid credentials" });

    if (!user.isVerified) return res.status(403).json({ error: "Email not verified. Check your OTP." });

    const token = signToken(user);
    res.json({ success: true, token, user: { id: user._id, name: user.name, email: user.email, role: user.role } });
  } catch (err) {
    console.error("login error", err);
    res.status(500).json({ error: err.message });
  }
};
