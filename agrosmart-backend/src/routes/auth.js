const router = require("express").Router();
const auth = require("../controllers/authController");

router.post("/register", auth.register);
router.post("/resend-otp", auth.resendOtp);
router.post("/verify-otp", auth.verifyOtp);
router.post("/login", auth.login);

module.exports = router;
