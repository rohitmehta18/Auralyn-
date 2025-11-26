import React, { useState } from "react";
import { motion, useMotionValue, useTransform } from "framer-motion";
import DarkVeil from "../components/DarkVeil";
import Footer from "../components/Footer";
import "./Login.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailFocused, setEmailFocused] = useState(false);
  const [passwordFocused, setPasswordFocused] = useState(false);

  // Mouse position tracking for magnetic effect
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // const handleSubmit = (e) => {
  //   e.preventDefault();
  //   console.log("Logging in with:", { email, password });
  // };
const handleSubmit = async (e) => {
  e.preventDefault();

  const res = await fetch("http://localhost:5000/api/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify({ identifier: email, password })
  });

  // const data = await res.json();
  // console.log("Login:", data);
  const data = await res.json();

if (data.success) {
  window.location.href = "/explore";
} else {
  alert(data.error || "Login failed");
}

};

  // const handleGoogleLogin = () => {
  //   console.log("Google login clicked");
  // };
  const handleGoogleLogin = () => {
  window.location.href = "http://localhost:5000/auth/google";
};

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left - rect.width / 2);
    mouseY.set(e.clientY - rect.top - rect.height / 2);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div className="login">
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

      <main className="login-main">
        <motion.div
          className="login-container"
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
            <h1 className="login-title">Welcome Back</h1>
            <p className="login-subtitle">Sign in to continue to Auralyn</p>
          </motion.div>

          <form className="login-form" onSubmit={handleSubmit}>
            <motion.div
              className="form-group"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.4 }}
            >
              <label htmlFor="email" className="form-label">
                Email / Phone Number
              </label>
              <div className="input-wrapper">
                <input
                  type="text"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onFocus={() => setEmailFocused(true)}
                  onBlur={() => setEmailFocused(false)}
                  className="form-input"
                  placeholder="you@example.com or +91 1234567890"
                  required
                />
                <motion.div
                  className="input-border"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: emailFocused ? 1 : 0 }}
                  transition={{ duration: 0.3 }}
                />
              </div>
            </motion.div>

            <motion.div
              className="form-group"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.4 }}
            >
              <div className="password-header">
                <label htmlFor="password" className="form-label">
                  Password
                </label>
                <a href="/forgot-password" className="forgot-link">
                  Forgot?
                </a>
              </div>
              <div className="input-wrapper">
                <input
                  type="password"
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onFocus={() => setPasswordFocused(true)}
                  onBlur={() => setPasswordFocused(false)}
                  className="form-input"
                  placeholder="••••••••"
                  required
                />
                <motion.div
                  className="input-border"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: passwordFocused ? 1 : 0 }}
                  transition={{ duration: 0.3 }}
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.4 }}
            >
              <button type="submit" className="login-btn">
                <span className="btn-content">
                  <span className="equalizer-icon">
                    <span className="bar"></span>
                    <span className="bar"></span>
                    <span className="bar"></span>
                    <span className="bar"></span>
                    <span className="bar"></span>
                  </span>
                  Sign In
                </span>
                <span className="btn-shimmer"></span>
              </button>
            </motion.div>
          </form>

          <motion.div
            className="divider-section"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.4 }}
          >
            <span className="divider-line"></span>
            <span className="divider-text">or</span>
            <span className="divider-line"></span>
          </motion.div>

          <motion.button
            className="google-btn"
            onClick={handleGoogleLogin}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.4 }}
            whileHover={{ scale: 1.02, borderColor: "rgba(39, 208, 255, 0.4)" }}
            whileTap={{ scale: 0.98 }}
          >
            <img
              src="https://www.svgrepo.com/show/475656/google-color.svg"
              alt="Google"
              className="google-icon"
            />
            <span>Continue with Google</span>
            <div className="google-btn-glow"></div>
          </motion.button>

          <motion.div
            className="signup-section"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.4 }}
          >
            Don't have an account?{" "}
            <a href="/signup" className="signup-link">
              Sign Up
            </a>
          </motion.div>
        </motion.div>
      </main>

      <Footer />
    </div>
  );
}
