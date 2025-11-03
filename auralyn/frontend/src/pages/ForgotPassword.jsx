import React, { useState } from "react";
import { motion } from "framer-motion";
import DarkVeil from "../components/DarkVeil"; // Assuming same path as Home
import Footer from "../components/Footer"; // Assuming same path as Home
import "./ForgotPassword.css";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle forgot password logic here (e.g., API call to send reset email)
    console.log("Sending reset link to:", email);
  };

  return (
    <div className="forgot-password">
      {/* DarkVeil Background */}
      <div className="darkveil-bg">
        <DarkVeil
          hueShift={20}
          noiseIntensity={0.02}
          scanlineIntensity={0.0}
          speed={0.8}
          scanlineFrequency={6.0}
          warpAmount={0.12}
          resolutionScale={1.5}
        />
      </div>

      {/* Main Forgot Password Content */}
      <main className="forgot-password-main">
        <motion.div
          className="forgot-password-container"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8, ease: "easeOut" }}
        >
          <motion.h1
            className="forgot-password-title"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.0, duration: 0.7 }}
          >
            Forgot Your Password?
          </motion.h1>
          <motion.p
            className="forgot-password-subtitle"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.7 }}
          >
            Enter your email to receive a reset link and get back to the rhythm.
          </motion.p>

          <form className="forgot-password-form" onSubmit={handleSubmit}>
            <motion.div
              className="form-group"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.4, duration: 0.6 }}
            >
              <label htmlFor="email" className="form-label">Email Address</label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="form-input"
                placeholder="Enter your email"
                required
              />
            </motion.div>

            <motion.button
              type="submit"
              className="forgot-password-btn"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.6, duration: 0.5 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Send Reset Link
            </motion.button>
          </form>

          <motion.div
            className="forgot-password-links"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.8, duration: 0.7 }}
          >
            <a href="/login" className="link">Back to Login</a>
            <span className="divider">|</span>
            <a href="/signup" className="link">Sign Up</a>
          </motion.div>
        </motion.div>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}