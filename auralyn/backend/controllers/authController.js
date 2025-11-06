const User = require("../models/User");
const bcrypt = require("bcryptjs");
const { generateToken } = require("../utils/jwt");
const crypto = require("crypto");
const { sendResetEmail } = require("../utils/email");
const { sendVerificationCode, checkVerificationCode } = require("../utils/sms");

const CLIENT_URL = process.env.CLIENT_URL || "http://localhost:3000";

module.exports = {
  signup: async (req, res) => {
    try {
      const {
        firstName, lastName, dob, gender,
        languages, favoriteSingers, email, phone, password
      } = req.body;

      // Basic validation (expand as needed)
      if (!email && !phone) return res.status(400).json({ error: "Provide email or phone" });
      if (!password) return res.status(400).json({ error: "Password required" });

      const existing = await User.findOne({ $or: [{ email }, { phone }] });
      if (existing) return res.status(409).json({ error: "User already exists" });

      const salt = await bcrypt.genSalt(10);
      const hash = await bcrypt.hash(password, salt);

      const user = new User({
        firstName, lastName, dob, gender,
        languages, favoriteSingers,
        email, phone,
        passwordHash: hash,
        isEmailVerified: false,
        isPhoneVerified: false
      });

      await user.save();

      // Optionally: if phone provided, send verification SMS
      if (phone && process.env.TWILIO_VERIFY_SERVICE_SID) {
        try { await sendVerificationCode(phone); } catch (err) { console.warn("Twilio send fail:", err.message); }
      }

      const token = generateToken({ id: user._id });
      res.cookie("token", token, { httpOnly: true, secure: process.env.COOKIE_SECURE === "true", maxAge: 7*24*3600*1000 });
      res.json({ user: { id: user._id, email: user.email, phone: user.phone } });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: "Server error" });
    }
  },

  login: async (req, res) => {
    try {
      const { identifier, password } = req.body; // identifier is email or phone
      if (!identifier || !password) return res.status(400).json({ error: "Missing credentials" });

      const user = await User.findOne({ $or: [{ email: identifier }, { phone: identifier }] });
      if (!user) return res.status(404).json({ error: "User not found" });

      if (!user.passwordHash) return res.status(400).json({ error: "Account has no password (social login?)" });

      const match = await bcrypt.compare(password, user.passwordHash);
      if (!match) return res.status(401).json({ error: "Invalid credentials" });

      const token = generateToken({ id: user._id });
      res.cookie("token", token, { httpOnly: true, secure: process.env.COOKIE_SECURE === "true", maxAge: 7*24*3600*1000 });
      res.json({ user: { id: user._id, email: user.email, phone: user.phone } });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: "Server error" });
    }
  },

  logout: async (req, res) => {
    res.clearCookie("token");
    res.json({ ok: true });
  },

  forgotPassword: async (req, res) => {
    try {
      const { identifier } = req.body; // email or phone
      if (!identifier) return res.status(400).json({ error: "Provide email or phone" });

      const user = await User.findOne({ $or: [{ email: identifier }, { phone: identifier }] });
      if (!user) return res.status(404).json({ error: "User not found" });

      // If it's email -> generate token, save, send email
      if (user.email && user.email === identifier) {
        const token = crypto.randomBytes(32).toString("hex");
        user.resetPasswordToken = token;
        user.resetPasswordExpires = Date.now() + 60 * 60 * 1000; // 1 hour
        await user.save();

        const link = `${CLIENT_URL}/reset-password?token=${token}&id=${user._id}`;
        await sendResetEmail(user.email, link);
        return res.json({ ok: true, message: "Reset link sent to email (if exists)." });
      }

      // If it's phone -> send OTP
      if (user.phone && user.phone === identifier) {
        if (!process.env.TWILIO_VERIFY_SERVICE_SID) return res.status(500).json({ error: "SMS not configured" });
        await sendVerificationCode(user.phone);
        return res.json({ ok: true, message: "OTP sent to phone" });
      }

      res.status(400).json({ error: "No method to reset for this identifier" });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: "Server error" });
    }
  },

  resetPassword: async (req, res) => {
    try {
      const { userId, token, newPassword } = req.body;
      if (!userId || !token || !newPassword) return res.status(400).json({ error: "Missing params" });

      const user = await User.findById(userId);
      if (!user || user.resetPasswordToken !== token || Date.now() > user.resetPasswordExpires) {
        return res.status(400).json({ error: "Invalid or expired token" });
      }

      const salt = await bcrypt.genSalt(10);
      user.passwordHash = await bcrypt.hash(newPassword, salt);
      user.resetPasswordToken = undefined;
      user.resetPasswordExpires = undefined;
      await user.save();

      res.json({ ok: true, message: "Password reset successful" });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: "Server error" });
    }
  },

  sendOtp: async (req, res) => {
    try {
      const { phone } = req.body;
      if (!phone) return res.status(400).json({ error: "Phone required" });
      if (!process.env.TWILIO_VERIFY_SERVICE_SID) return res.status(500).json({ error: "SMS not configured" });
      await sendVerificationCode(phone);
      res.json({ ok: true });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: "Server error" });
    }
  },

  verifyOtp: async (req, res) => {
    try {
      const { phone, code } = req.body;
      if (!phone || !code) return res.status(400).json({ error: "Missing params" });
      const resp = await checkVerificationCode(phone, code);
      if (resp.status === "approved") {
        // mark user phone verified
        const user = await User.findOne({ phone });
        if (user) {
          user.isPhoneVerified = true;
          await user.save();
        }
        const token = generateToken({ id: user ? user._id : null });
        res.cookie("token", token, { httpOnly: true, secure: process.env.COOKIE_SECURE === "true" });
        return res.json({ ok: true, message: "Phone verified" });
      }
      res.status(400).json({ error: "Invalid code" });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: "Server error" });
    }
  },

  me: async (req, res) => {
    try {
      const user = await User.findById(req.userId).select("-passwordHash -resetPasswordToken -resetPasswordExpires");
      res.json({ user });
    } catch (err) {
      res.status(500).json({ error: "Server error" });
    }
  }
};
