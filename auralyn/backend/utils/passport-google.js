const passport = require("passport");
const GoogleStrategy = require("passport-google-oauth20").Strategy;
const User = require("../models/User");

passport.use(new GoogleStrategy({
  clientID: process.env.GOOGLE_CLIENT_ID,
  clientSecret: process.env.GOOGLE_CLIENT_SECRET,
  callbackURL: process.env.GOOGLE_CALLBACK_URL
}, async (accessToken, refreshToken, profile, done) => {
  try {
    const email = profile.emails && profile.emails[0] && profile.emails[0].value;
    let user = await User.findOne({ $or: [{ googleId: profile.id }, { email }] });
    if (!user) {
      user = new User({
        googleId: profile.id,
        email,
        firstName: profile.name?.givenName || "",
        lastName: profile.name?.familyName || "",
        isEmailVerified: true
      });
      await user.save();
    } else if (!user.googleId) {
      user.googleId = profile.id;
      user.isEmailVerified = true;
      await user.save();
    }
    return done(null, user);
  } catch (err) {
    return done(err, null);
  }
}));
