const router = require("express").Router();
const { addFarmer, getFarmers } = require("../controllers/farmerController");

router.post("/add", addFarmer);
router.get("/", getFarmers);

module.exports = router;
