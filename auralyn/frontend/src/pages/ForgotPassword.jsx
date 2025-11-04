import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import DarkVeil from "../components/DarkVeil";
import Footer from "../components/Footer";
import "./ForgotPassword.css";

export default function ForgotPassword() {
  const [identifier, setIdentifier] = useState("");
  const [identifierFocused, setIdentifierFocused] = useState(false);
  const [inputType, setInputType] = useState("default"); // 'default', 'email', 'phone'

  // Email regex pattern
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  
  // Phone regex pattern (supports various formats)
  const phoneRegex = /^[\d\s\-\+\(\)]{10,}$/;

  // Detect input type
  useEffect(() => {
    if (identifier.trim() === "") {
      setInputType("default");
    } else if (emailRegex.test(identifier)) {
      setInputType("email");
    } else if (phoneRegex.test(identifier.replace(/\s/g, ""))) {
      setInputType("phone");
    } else {
      setInputType("default");
    }
  }, [identifier]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputType === "email") {
      console.log("Sending reset link to email:", identifier);
    } else if (inputType === "phone") {
      console.log("Sending OTP to phone:", identifier);
    }
  };

  // Get button text based on input type
  const getButtonText = () => {
    switch (inputType) {
      case "email":
        return "Send Reset Link";
      case "phone":
        return "Send OTP";
      default:
        return "Forgot Password?";
    }
  };

  return (
    <div className="forgot-password">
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

      <main className="forgot-password-main">
        <motion.div
          className="forgot-password-container"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Gradient border animation */}
          <div className="gradient-border"></div>

          {/* Subtle particles */}
          <div className="particles">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="particle" style={{ "--i": i }}></div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <h1 className="forgot-password-title">Reset Password</h1>
            <p className="forgot-password-subtitle">
              Enter your email or phone number and we'll help you get back in
            </p>
          </motion.div>

          <form className="forgot-password-form" onSubmit={handleSubmit}>
            <motion.div
              className="form-group"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.4 }}
            >
              <label htmlFor="identifier" className="form-label">
                Email / Phone Number
              </label>
              <div className="input-wrapper">
                <input
                  type="text"
                  id="identifier"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  onFocus={() => setIdentifierFocused(true)}
                  onBlur={() => setIdentifierFocused(false)}
                  className="form-input"
                  placeholder="you@example.com or +91 1234567890"
                  required
                />
                <motion.div
                  className="input-border"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: identifierFocused ? 1 : 0 }}
                  transition={{ duration: 0.3 }}
                />
                {/* Input type indicator */}
                {identifier && (
                  <motion.div
                    className="input-type-badge"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.2 }}
                  >
                    {inputType === "email" && (
                      <span className="badge-email">📧 Email</span>
                    )}
                    {inputType === "phone" && (
                      <span className="badge-phone">📱 Phone</span>
                    )}
                  </motion.div>
                )}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.4 }}
            >
              <button
                type="submit"
                className="forgot-password-btn"
                disabled={!identifier.trim() || inputType === "default"}
              >
                <span className="btn-content">
                  <span className="equalizer-icon">
                    <span className="bar"></span>
                    <span className="bar"></span>
                    <span className="bar"></span>
                    <span className="bar"></span>
                    <span className="bar"></span>
                  </span>
                  <motion.span
                    key={getButtonText()}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                  >
                    {getButtonText()}
                  </motion.span>
                </span>
                <span className="btn-shimmer"></span>
              </button>
            </motion.div>
          </form>

          <motion.div
            className="help-section"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.4 }}
          >
            <div className="help-text">
              <span className="icon">💡</span>
              <div>
                <p className="help-title">How it works</p>
                <p className="help-description">
                  {inputType === "email" && "We'll send a secure reset link to your email"}
                  {inputType === "phone" && "You'll receive a verification code via SMS"}
                  {inputType === "default" && "Enter your email or phone to continue"}
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="back-to-login"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.4 }}
          >
            <a href="/login" className="back-link">
              ← Back to Login
            </a>
          </motion.div>
        </motion.div>
      </main>

      <Footer />
    </div>
  );
}
