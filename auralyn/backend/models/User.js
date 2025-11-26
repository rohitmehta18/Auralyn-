const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
  firstName: String,
  lastName: String,
  dob: Date,
  gender: String,
  languages: [String],
  favoriteSingers: [Number],

  email: { type: String, unique: true, sparse: true },
  phone: { type: String, unique: true, sparse: true },

  passwordHash: String,
  isPhoneVerified: { type: Boolean, default: false },
  isEmailVerified: { type: Boolean, default: false },
  googleId: String,

  createdAt: { type: Date, default: Date.now },
  resetPasswordToken: String,
  resetPasswordExpires: Date
});

module.exports = mongoose.model("User", UserSchema);
