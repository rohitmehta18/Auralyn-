//auralyn\backend\routes\auth.js
const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");

// Public routes
router.post("/signup", authController.signup); // create account with profile
router.post("/login", authController.login);   // login with email/phone + password
router.post("/logout", authController.logout);

// Forgot password (email) - generate token + send link
router.post("/forgot-password", authController.forgotPassword);
router.post("/reset-password", authController.resetPassword);

// Phone OTP endpoints (Twilio Verify)
// router.post("/send-otp", authController.sendOtp);
router.post("/verify-otp", authController.verifyOtp);

// Protected test route
const { requireAuth } = require("../middleware/auth");
router.get("/me", requireAuth, authController.me);

module.exports = router;
