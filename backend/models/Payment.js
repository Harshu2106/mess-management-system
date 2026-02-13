const mongoose = require("mongoose");

const paymentSchema = new mongoose.Schema(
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
    month: {
      type: String, // YYYY-MM
      required: true
    },
    totalMeals: {
      type: Number,
      required: true
    },
    amount: {
      type: Number,
      required: true
    },
    status: {
  type: String,
  enum: ["PENDING", "PAID", "FAILED"],
  default: "PENDING"
}
, 
    paidOn: Date
  },
  { timestamps: true }
);

paymentSchema.index({ studentId: 1, month: 1 }, { unique: true });

module.exports = mongoose.model("Payment", paymentSchema);
