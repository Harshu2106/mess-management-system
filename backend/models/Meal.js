const mongoose = require("mongoose");

const mealSchema = new mongoose.Schema(
  {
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
    date: {
      type: Date,
      required: true
    },
    breakfast: {
      type: Boolean,
      default: false
    },
    lunch: {
      type: Boolean,
      default: false
    },
    dinner: {
      type: Boolean,
      default: false
    }
  },
  { timestamps: true }
);

mealSchema.index({ studentId: 1, date: 1 }, { unique: true });

module.exports = mongoose.model("Meal", mealSchema);
