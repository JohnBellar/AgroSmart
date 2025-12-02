const jwt = require("jsonwebtoken");
const User = require("../models/User");

// attach user on req.user if token valid
exports.protect = async (req, res, next) => {
  try {
    const auth = req.headers.authorization;
    if (!auth || !auth.startsWith("Bearer ")) return res.status(401).json({ error: "No token" });

    const token = auth.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id).select("-passwordHash -otp");
    if (!user) return res.status(401).json({ error: "User not found" });

    req.user = user;
    next();
  } catch (err) {
    console.error("protect error", err);
    res.status(401).json({ error: "Token invalid or expired" });
  }
};

// require role(s)
exports.requireRole = (...roles) => (req, res, next) => {
  if (!req.user) return res.status(401).json({ error: "Not authenticated" });
  if (!roles.includes(req.user.role)) return res.status(403).json({ error: "Forbidden: insufficient role" });
  next();
};
