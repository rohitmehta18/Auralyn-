require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const passport = require("passport");
require("./utils/passport-google"); // passport strategy (file below)

const authRoutes = require("./routes/auth");

const app = express();

// Middlewares
app.use(helmet());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// CORS - allow your frontend origin
const CLIENT_URL = process.env.CLIENT_URL || "http://localhost:3000";
app.use(cors({
  origin: CLIENT_URL,
  credentials: true
}));

// rate limiter for auth endpoints
const authLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 12,
  message: { error: "Too many requests, please slow down." }
});
app.use("/api/auth", authLimiter);

app.use(passport.initialize());

// Routes
app.use("/api/auth", authRoutes);

// Google oauth routes (mount also on /auth)
const router = express.Router();
router.get("/google", passport.authenticate("google", { scope: ["profile","email"] }));
router.get("/google/callback",
  passport.authenticate("google", { session: false, failureRedirect: `${CLIENT_URL}/login` }),
  (req, res) => {
    // On success, issue JWT and redirect back to front-end with cookie set
    const { generateToken } = require("./utils/jwt");
    const token = generateToken({ id: req.user._id });
    // cookie options
    const cookieOptions = {
      httpOnly: true,
      secure: process.env.COOKIE_SECURE === "true",
      maxAge: 1000 * 60 * 60 * 24 * 7 // 7 days
    };
    res.cookie("token", token, cookieOptions);
    // redirect to client (you can include token via query if you want)
    res.redirect(process.env.CLIENT_URL || "http://localhost:3000");
  }
);
app.use("/auth", router);

// Simple healthcheck
app.get("/health", (req, res) => res.json({ status: "ok" }));

// DB + start
const PORT = process.env.PORT || 5000;
mongoose.connect(process.env.MONGO_URI, { })
  .then(() => {
    console.log("MongoDB connected");
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch(err => {
    console.error("DB connection error", err);
  });
