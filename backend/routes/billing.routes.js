const express = require("express");
const Meal = require("../models/Meal");
const Payment = require("../models/Payment");
const User = require("../models/User");
const Mess = require("../models/Mess");
const authMiddleware = require("../middleware/auth.middleware");
const roleMiddleware = require("../middleware/role.middleware");

const router = express.Router();

/**
 * GENERATE MONTHLY BILL (OWNER ONLY)
 */
router.post(
  "/generate",
  authMiddleware,
  roleMiddleware(["OWNER"]),
  async (req, res) => {
    try {
      const { studentId, month } = req.body; // month: YYYY-MM

      if (!studentId || !month) {
        return res.status(400).json({ message: "Student and month required" });
      }

      const owner = await User.findById(req.user.id);
      const mess = await Mess.findById(owner.messId);

      const start = new Date(`${month}-01`);
      const end = new Date(start);
      end.setMonth(end.getMonth() + 1);

      const meals = await Meal.find({
        studentId,
        date: { $gte: start, $lt: end }
      });

      let totalMeals = 0;
      meals.forEach(m => {
        totalMeals += (m.breakfast ? 1 : 0);
        totalMeals += (m.lunch ? 1 : 0);
        totalMeals += (m.dinner ? 1 : 0);
      });

      const amount = totalMeals * mess.pricePerMeal;

      const payment = await Payment.findOneAndUpdate(
        { studentId, month },
        {
          studentId,
          messId: owner.messId,
          month,
          totalMeals,
          amount
        },
        { upsert: true, new: true }
      );

      res.json({
        message: "Bill generated",
        payment
      });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
);

// STUDENT PAYMENT (SIMULATED ONLINE PAYMENT)
router.post(
  "/pay",
  authMiddleware,
  roleMiddleware(["STUDENT"]),
  async (req, res) => {
    try {
      const { paymentId } = req.body;

      const payment = await Payment.findById(paymentId);

      if (!payment) {
        return res.status(404).json({ message: "Payment not found" });
      }

      // Ensure payment belongs to logged-in student
      if (payment.studentId.toString() !== req.user.id) {
        return res.status(403).json({ message: "Unauthorized access" });
      }

      if (payment.status === "PAID") {
        return res.status(400).json({ message: "Already paid" });
      }

      // Simulate success
      payment.status = "PAID";
      payment.method = "ONLINE";
      payment.paidAt = new Date();

      await payment.save();

      res.json({
        message: "Payment successful",
        payment
      });

    } catch (err) {
      res.status(500).json({
        message: "Payment failed",
        error: err.message
      });
    }
  }
);

// PAYMENT HISTORY TIMELINE (STUDENT)
router.get(
  "/payment-history",
  authMiddleware,
  roleMiddleware(["STUDENT"]),
  async (req, res) => {
    try {
      const payments = await Payment.find({
        studentId: req.user.id
      })
        .sort({ createdAt: -1 });

      res.json(payments);
    } catch (err) {
      res.status(500).json({ message: "Failed to load payment history" });
    }
  }
);


module.exports = router;
