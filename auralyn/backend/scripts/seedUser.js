//D:\Auralyn-\auralyn\backend\scripts\seedUser.js
require("dotenv").config();
const mongoose = require("mongoose");
const User = require("../models/User");
const bcrypt = require("bcryptjs");

async function run() {
  await mongoose.connect(process.env.MONGO_URI);
  const salt = await bcrypt.genSalt(10);
  const hash = await bcrypt.hash("Password123!", salt);

  const u = new User({
    firstName: "Demo",
    lastName: "User",
    email: "demo@auralyn.test",
    phone: "+919999999999",
    passwordHash: hash,
    isEmailVerified: true
  });
  await User.deleteMany({});
  await u.save();
  console.log("Seeded user demo@auralyn.test / Password123!");
  process.exit(0);
}

run().catch(err => { console.error(err); process.exit(1); });
