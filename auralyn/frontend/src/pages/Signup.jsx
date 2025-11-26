import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import DarkVeil from "../components/DarkVeil";
import Footer from "../components/Footer";
import "./Signup.css";

export default function Signup() {
  const [currentStep, setCurrentStep] = useState(1);
  const [direction, setDirection] = useState(1);

  // Step 1: Personal Info
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [dob, setDob] = useState(null);
  const [gender, setGender] = useState("");

  // Step 2: Languages (max 3)
  const [selectedLanguages, setSelectedLanguages] = useState([]);

  // Step 3: Favorite Singers (max 3)
  const [selectedSingers, setSelectedSingers] = useState([]);

  // Step 4: Account
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const languages = [
    "English", "Hindi", "Punjabi", "Tamil", "Telugu", "Bengali",
    "Marathi", "Gujarati", "Kannada", "Malayalam", "Odia", "Assamese"
  ];

  const singers = [
    { id: 1, name: "Arijit Singh", image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=300&h=300&fit=crop" },
    { id: 2, name: "Shreya Ghoshal", image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop" },
    { id: 3, name: "A.R. Rahman", image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=300&h=300&fit=crop" },
    { id: 4, name: "Neha Kakkar", image: "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=300&h=300&fit=crop" },
    { id: 5, name: "Sonu Nigam", image: "https://images.unsplash.com/photo-1506157786151-b8491531f063?w=300&h=300&fit=crop" },
    { id: 6, name: "Lata Mangeshkar", image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop" },
    { id: 7, name: "Badshah", image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=300&h=300&fit=crop" },
    { id: 8, name: "Sunidhi Chauhan", image: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=300&h=300&fit=crop" },
    { id: 9, name: "Vishal-Shekhar", image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop" },
    { id: 10, name: "Pritam", image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=300&h=300&fit=crop" }
  ];

  const handleLanguageToggle = (lang) => {
    if (selectedLanguages.includes(lang)) {
      setSelectedLanguages(selectedLanguages.filter(l => l !== lang));
    } else if (selectedLanguages.length < 3) {
      setSelectedLanguages([...selectedLanguages, lang]);
    }
  };

  const handleSingerToggle = (singerId) => {
    if (selectedSingers.includes(singerId)) {
      setSelectedSingers(selectedSingers.filter(id => id !== singerId));
    } else if (selectedSingers.length < 3) {
      setSelectedSingers([...selectedSingers, singerId]);
    }
  };

  const nextStep = () => {
    if (currentStep < 4) {
      setDirection(1);
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setDirection(-1);
      setCurrentStep(currentStep - 1);
    }
  };

  // const handleSubmit = (e) => {
  //   e.preventDefault();
  //   console.log("Signup data:", {
  //     firstName, lastName, dob, gender,
  //     selectedLanguages, selectedSingers,
  //     email, phone, password
  //   });
  // };
const handleSubmit = async (e) => {
  e.preventDefault();

  const payload = {
    firstName,
    lastName,
    dob,
    gender,
    email,
    phone,
    password,
    languages: selectedLanguages,
    favoriteSingers: selectedSingers
  };

  const res = await fetch("http://localhost:5000/api/auth/signup", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify(payload)
  });

  // const data = await res.json();
  // console.log("Signup response:", data);
  const data = await res.json();

if (data.success) {
  window.location.href = "/explore";
} else {
  alert(data.error || "Signup failed");
}

};
  // const handleGoogleSignup = () => {
  //   console.log("Google signup clicked");
  // };
const handleGoogleSignup = () => {
  window.location.href = "http://localhost:5000/auth/google";
};

  const canProceedStep1 = firstName && lastName && dob && gender;
  const canProceedStep2 = selectedLanguages.length === 3;
  const canProceedStep3 = selectedSingers.length === 3;

  const slideVariants = {
    enter: (direction) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0
    }),
    center: {
      x: 0,
      opacity: 1
    },
    exit: (direction) => ({
      x: direction > 0 ? -300 : 300,
      opacity: 0
    })
  };

  return (
    <div className="signup">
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

      <main className="signup-main">
        <motion.div
          className="signup-container"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="gradient-border"></div>
          <div className="particles">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="particle" style={{ "--i": i }}></div>
            ))}
          </div>

          {/* Progress Indicator */}
          <div className="progress-bar">
            {[1, 2, 3, 4].map((step) => (
              <div
                key={step}
                className={`progress-step ${currentStep >= step ? "active" : ""}`}
              >
                <div className="step-circle">{step}</div>
                {step < 4 && <div className="step-line"></div>}
              </div>
            ))}
          </div>

          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={currentStep}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="step-content"
            >
              {/* STEP 1: Personal Info */}
              {currentStep === 1 && (
                <div className="step-wrapper">
                  <h1 className="step-title">Create Your Profile</h1>
                  <p className="step-subtitle">Let's start with the basics</p>

                  <div className="form-grid">
                    <div className="form-group">
                      <label className="form-label">First Name</label>
                      <input
                        type="text"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        className="form-input"
                        placeholder="John"
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label className="form-label">Last Name</label>
                      <input
                        type="text"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        className="form-input"
                        placeholder="Doe"
                        required
                      />
                    </div>
                  </div>

<div className="form-group">
  <label className="form-label">Date of Birth</label>
  <DatePicker
    selected={dob}
    onChange={(date) => setDob(date)}
    dateFormat="dd/MM/yyyy"
    placeholderText="Select your date of birth"
    className="form-input date-input"
    showYearDropdown
    showMonthDropdown
    dropdownMode="select"
    maxDate={new Date()}
    popperPlacement="bottom-start"
    popperModifiers={[
      {
        name: "offset",
        options: {
          offset: [0, 8],
        },
      },
      {
        name: "preventOverflow",
        options: {
          boundary: "viewport",
          altAxis: true,
          padding: 8,
        },
      },
    ]}
    portalId="root-portal"
    required
  />
</div>

                  <div className="form-group">
                    <label className="form-label">Gender</label>
                    <div className="gender-options">
                      {["Male", "Female", "Other"].map((g) => (
                        <button
                          key={g}
                          type="button"
                          className={`gender-btn ${gender === g ? "active" : ""}`}
                          onClick={() => setGender(g)}
                        >
                          {g}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    className="next-btn"
                    onClick={nextStep}
                    disabled={!canProceedStep1}
                  >
                    <span className="btn-content">
                      <span className="equalizer-icon">
                        <span className="bar"></span>
                        <span className="bar"></span>
                        <span className="bar"></span>
                      </span>
                      Next
                    </span>
                  </button>
                </div>
              )}

              {/* STEP 2: Language Selection */}
              {currentStep === 2 && (
                <div className="step-wrapper">
                  <h1 className="step-title">Choose Your Languages</h1>
                  <p className="step-subtitle">
                    Select 3 languages you'd like to listen to ({selectedLanguages.length}/3)
                  </p>

                  <div className="language-grid">
                    {languages.map((lang) => (
                      <button
                        key={lang}
                        type="button"
                        className={`language-card ${
                          selectedLanguages.includes(lang) ? "selected" : ""
                        } ${
                          !selectedLanguages.includes(lang) &&
                          selectedLanguages.length >= 3
                            ? "disabled"
                            : ""
                        }`}
                        onClick={() => handleLanguageToggle(lang)}
                      >
                        <span className="language-name">{lang}</span>
                        {selectedLanguages.includes(lang) && (
                          <span className="check-icon">✓</span>
                        )}
                      </button>
                    ))}
                  </div>

                  <div className="button-group">
                    <button className="back-btn" onClick={prevStep}>
                      ← Back
                    </button>
                    <button
                      className="next-btn"
                      onClick={nextStep}
                      disabled={!canProceedStep2}
                    >
                      <span className="btn-content">
                        <span className="equalizer-icon">
                          <span className="bar"></span>
                          <span className="bar"></span>
                          <span className="bar"></span>
                        </span>
                        Next
                      </span>
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 3: Favorite Singers */}
              {currentStep === 3 && (
                <div className="step-wrapper">
                  <h1 className="step-title">Pick Your Favorites</h1>
                  <p className="step-subtitle">
                    Select 3 artists you love ({selectedSingers.length}/3)
                  </p>

                  <div className="singer-grid">
                    {singers.map((singer) => (
                      <motion.button
                        key={singer.id}
                        type="button"
                        className={`singer-card ${
                          selectedSingers.includes(singer.id) ? "selected" : ""
                        } ${
                          !selectedSingers.includes(singer.id) &&
                          selectedSingers.length >= 3
                            ? "disabled"
                            : ""
                        }`}
                        onClick={() => handleSingerToggle(singer.id)}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <div className="singer-image">
                          <img src={singer.image} alt={singer.name} />
                          {selectedSingers.includes(singer.id) && (
                            <div className="selected-overlay">
                              <span className="check-icon-large">✓</span>
                            </div>
                          )}
                        </div>
                        <span className="singer-name">{singer.name}</span>
                      </motion.button>
                    ))}
                  </div>

                  <div className="button-group">
                    <button className="back-btn" onClick={prevStep}>
                      ← Back
                    </button>
                    <button
                      className="next-btn"
                      onClick={nextStep}
                      disabled={!canProceedStep3}
                    >
                      <span className="btn-content">
                        <span className="equalizer-icon">
                          <span className="bar"></span>
                          <span className="bar"></span>
                          <span className="bar"></span>
                        </span>
                        Next
                      </span>
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 4: Account Creation */}
              {currentStep === 4 && (
                <div className="step-wrapper">
                  <h1 className="step-title">Almost There!</h1>
                  <p className="step-subtitle">Create your Auralyn account</p>

                  <form onSubmit={handleSubmit}>
                    <div className="form-group">
                      <label className="form-label">Email Address</label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="form-input"
                        placeholder="you@example.com"
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label className="form-label">Phone Number (Optional)</label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="form-input"
                        placeholder="+91 1234567890"
                      />
                    </div>

                    <div className="form-group">
                      <label className="form-label">Password</label>
                      <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="form-input"
                        placeholder="••••••••"
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label className="form-label">Confirm Password</label>
                      <input
                        type="password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        className="form-input"
                        placeholder="••••••••"
                        required
                      />
                    </div>

                    <div className="button-group-vertical">
                      <button
                        type="submit"
                        className="signup-btn"
                        disabled={!email || !password || password !== confirmPassword}
                      >
                        <span className="btn-content">
                          <span className="equalizer-icon">
                            <span className="bar"></span>
                            <span className="bar"></span>
                            <span className="bar"></span>
                            <span className="bar"></span>
                            <span className="bar"></span>
                          </span>
                          Create Account
                        </span>
                        <span className="btn-shimmer"></span>
                      </button>

                      <div className="divider-section">
                        <span className="divider-line"></span>
                        <span className="divider-text">or</span>
                        <span className="divider-line"></span>
                      </div>

                      <motion.button
                        type="button"
                        className="google-btn"
                        onClick={handleGoogleSignup}
                        whileHover={{ scale: 1.02 }}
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

                      <button type="button" className="back-btn-full" onClick={prevStep}>
                        ← Back
                      </button>
                    </div>
                  </form>

                  <div className="login-link-section">
                    Already have an account?{" "}
                    <a href="/login" className="login-link">
                      Log In
                    </a>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </main>

      <Footer />
    </div>
  );
}
