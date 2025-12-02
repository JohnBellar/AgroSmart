const router = require("express").Router();
const User = require("../models/User");
const { protect, requireRole } = require("../middleware/auth");

// list users (admin/officer)
router.get("/", protect, requireRole("admin","officer"), async (req,res)=>{
  const users = await User.find().select("-passwordHash -otp");
  res.json(users);
});

// change role (admin only)
router.patch("/:id/role", protect, requireRole("admin"), async (req,res)=>{
  const { role } = req.body;
  const allowed = ["farmer","admin","officer"];
  if (!allowed.includes(role)) return res.status(400).json({error:"invalid role"});
  const u = await User.findByIdAndUpdate(req.params.id, { role }, { new:true }).select("-passwordHash -otp");
  res.json(u);
});

module.exports = router;
