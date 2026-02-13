const mongoose = require("mongoose");

const mealScanSchema = new mongoose.Schema({
  studentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  messId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Mess",
    required: true
  },
  mealType: {
    type: String,
    enum: ["BREAKFAST", "LUNCH", "DINNER"],
    required: true
  },
  date: {
    type: String, // YYYY-MM-DD
    required: true
  },
  scannedAt: {
    type: Date,
    default: Date.now
  },
  source: {
    type: String,
    enum: ["QR", "MANUAL"],
    default: "QR"
  }
});

module.exports = mongoose.model("MealScan", mealScanSchema);
