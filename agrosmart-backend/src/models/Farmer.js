const mongoose = require("mongoose");

const farmerSchema = new mongoose.Schema({
  name: String,
  mobile: String,
  village: String,
  crops: [String],
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Farmer", farmerSchema);
