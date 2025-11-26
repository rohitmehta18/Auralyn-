//D:\Auralyn-\auralyn\backend\middleware\auth.js
const { verifyToken } = require("../utils/jwt");

function requireAuth(req, res, next) {
  try {
    const token = req.cookies?.token || req.headers?.authorization?.split(" ")[1];
    if (!token) return res.status(401).json({ error: "Unauthorized" });
    const payload = verifyToken(token);
    req.userId = payload.id;
    next();
  } catch (err) {
    return res.status(401).json({ error: "Invalid token" });
  }
}

module.exports = { requireAuth };
