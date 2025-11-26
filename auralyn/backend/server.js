require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const passport = require("passport");

require("./utils/passport-google");
const authRoutes = require("./routes/auth");

const app = express();

// Middlewares
app.use(helmet());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// CORS
app.use(cors({
  origin: ["http://localhost:5000", "http://localhost:5173"],
  credentials: true
}));

// Rate limit
app.use("/api/auth", rateLimit({
  windowMs: 60000,
  max: 12
}));

app.use(passport.initialize());

// Routes
app.use("/api/auth", authRoutes);

// Google OAuth
const router = express.Router();

router.get("/google",
  passport.authenticate("google", { scope: ["profile", "email"] })
);

router.get("/google/callback",
  passport.authenticate("google", { session: false, failureRedirect: "http://localhost:5000/login" }),
  (req, res) => {
    const { generateToken } = require("./utils/jwt");
    const token = generateToken({ id: req.user._id });

    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.COOKIE_SECURE === "true",
      sameSite: "lax",
      maxAge: 7 * 24 * 3600 * 1000
    });

    // res.redirect("http://localhost:3000");
    res.redirect(`${process.env.CLIENT_URL || "http://localhost:5173"}/explore`);

  }
);

app.use("/auth", router);

// Health
app.get("/health", (req, res) => res.json({ status: "ok" }));

// Start server
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected");
    app.listen(5000, () => console.log("Server running on port 5000"));
  })
  .catch(err => console.error("DB error:", err.message));
