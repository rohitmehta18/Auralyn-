const User = require("../models/User");
const bcrypt = require("bcryptjs");
const { generateToken } = require("../utils/jwt");
const crypto = require("crypto");
const { sendResetEmail } = require("../utils/email");
const { sendVerificationCode, checkVerificationCode } = require("../utils/sms");

const CLIENT_URL = process.env.CLIENT_URL || "http://localhost:5000";

module.exports = {

  // ===================== SIGNUP =====================
  signup: async (req, res) => {
    try {
      const {
        firstName,
        lastName,
        dob,
        gender,
        languages,
        favoriteSingers,
        email,
        phone,
        password
      } = req.body;

      if (!email && !phone)
        return res.status(400).json({ error: "Email or phone required" });

      if (!password || password.length < 8)
        return res.status(400).json({ error: "Password must be at least 8 characters" });

      const existing = await User.findOne({ $or: [{ email }, { phone }] });
      if (existing)
        return res.status(409).json({ error: "User already exists" });

      const hash = await bcrypt.hash(password, 10);

      const user = await User.create({
        firstName,
        lastName,
        dob,
        gender,
        languages,
        favoriteSingers,
        email,
        phone,
        passwordHash: hash,
        isEmailVerified: false,
        isPhoneVerified: false
      });

      if (phone && process.env.TWILIO_VERIFY_SERVICE_SID) {
        try { await sendVerificationCode(phone); } catch {}
      }

      const token = generateToken({ id: user._id });

      res.cookie("token", token, {
        httpOnly: true,
        secure: process.env.COOKIE_SECURE === "true",
        sameSite: "lax",
        maxAge: 7 * 24 * 3600 * 1000
      });

      res.json({
        success: true,
        user: { id: user._id, email: user.email, phone: user.phone }
      });

    } catch (err) {
      console.error("SIGNUP ERROR:", err);
      res.status(500).json({ error: "Signup failed" });
    }
  },

  // ===================== LOGIN =====================
  login: async (req, res) => {
    try {
      const identifier = req.body.identifier || req.body.email || req.body.phone;
      const password = req.body.password;

      if (!identifier || !password)
        return res.status(400).json({ error: "Missing credentials" });

      const user = await User.findOne({
        $or: [{ email: identifier }, { phone: identifier }]
      });

      if (!user) return res.status(404).json({ error: "User not found" });

      if (!user.passwordHash)
        return res.status(400).json({ error: "Use Google login" });

      const match = await bcrypt.compare(password, user.passwordHash);
      if (!match)
        return res.status(401).json({ error: "Invalid password" });

      const token = generateToken({ id: user._id });

      res.cookie("token", token, {
        httpOnly: true,
        secure: process.env.COOKIE_SECURE === "true",
        sameSite: "lax",
        maxAge: 7 * 24 * 3600 * 1000
      });

      res.json({
        success: true,
        user: { id: user._id, email: user.email, phone: user.phone }
      });

    } catch (err) {
      console.error("LOGIN ERROR:", err);
      res.status(500).json({ error: "Login failed" });
    }
  },

  // ===================== LOGOUT =====================
  logout: (req, res) => {
    res.clearCookie("token");
    res.json({ success: true });
  },

  // ===================== FORGOT PASSWORD =====================
  forgotPassword: async (req, res) => {
    try {
      const { identifier } = req.body;

      const user = await User.findOne({
        $or: [{ email: identifier }, { phone: identifier }]
      });

      if (!user) return res.json({ success: true });

      if (user.email === identifier) {
        const token = crypto.randomBytes(32).toString("hex");
        user.resetPasswordToken = token;
        user.resetPasswordExpires = Date.now() + 3600000;
        await user.save();

        await sendResetEmail(user.email, `${CLIENT_URL}/reset-password?token=${token}&id=${user._id}`);
      } else if (user.phone) {
        await sendVerificationCode(user.phone);
      }

      res.json({ success: true });

    } catch (err) {
      console.error(err);
      res.status(500).json({ error: "Reset failed" });
    }
  },

  resetPassword: async (req, res) => {
    try {
      const { userId, token, newPassword } = req.body;

      const user = await User.findById(userId);
      if (!user || user.resetPasswordToken !== token || Date.now() > user.resetPasswordExpires) {
        return res.status(400).json({ error: "Invalid or expired" });
      }

      user.passwordHash = await bcrypt.hash(newPassword, 10);
      user.resetPasswordToken = null;
      user.resetPasswordExpires = null;
      await user.save();

      res.json({ success: true });

    } catch (err) {
      res.status(500).json({ error: "Reset failed" });
    }
  },

  // ===================== OTP =====================
  verifyOtp: async (req, res) => {
    try {
      const { phone, code } = req.body;
      const resp = await checkVerificationCode(phone, code);

      if (resp.status !== "approved")
        return res.status(400).json({ error: "Invalid OTP" });

      const user = await User.findOne({ phone });
      if (!user)
        return res.status(404).json({ error: "No user for this number" });

      user.isPhoneVerified = true;
      await user.save();

      const token = generateToken({ id: user._id });

      res.cookie("token", token, {
        httpOnly: true,
        secure: process.env.COOKIE_SECURE === "true",
        sameSite: "lax"
      });

      res.json({ success: true });

    } catch (err) {
      res.status(500).json({ error: "OTP failed" });
    }
  },

  // ===================== ME =====================
  me: async (req, res) => {
    const user = await User.findById(req.userId).select("-passwordHash");
    res.json({ user });
  }
};
