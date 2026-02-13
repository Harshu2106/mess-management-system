const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/auth.middleware");
const MealScan = require("../models/MealScan");
const Payment = require("../models/Payment");

// GET /api/student/meals
router.get("/meals", authMiddleware, async (req, res) => {
  try {
    const user = req.user;

    // Only students allowed
    if (user.role !== "STUDENT") {
      return res.status(403).json({ message: "Access denied" });
    }

    const meals = await MealScan.find({ studentId: user.id })
      .sort({ scannedAt: -1 })
      .select("mealType date scannedAt source");

    res.json(meals);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// GET /api/student/meal-summary?year=YYYY&month=MM
router.get("/meal-summary", authMiddleware, async (req, res) => {
  try {
    const user = req.user;

    if (user.role !== "STUDENT") {
      return res.status(403).json({ message: "Access denied" });
    }

    const { year, month } = req.query;

    if (!year || !month) {
      return res.status(400).json({ message: "Year and month required" });
    }

    const monthPrefix = `${year}-${month.padStart(2, "0")}`;

    const meals = await MealScan.find({
      studentId: user.id,
      date: { $regex: `^${monthPrefix}` }
    });

    const summary = {
      BREAKFAST: 0,
      LUNCH: 0,
      DINNER: 0,
      totalMeals: meals.length
    };

    meals.forEach(m => {
      summary[m.mealType]++;
    });

    res.json(summary);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});
const Mess = require("../models/Mess");

// GET /api/student/monthly-bill?year=YYYY&month=MM
router.get("/monthly-bill", authMiddleware, async (req, res) => {
  try {
    const user = req.user;

    if (user.role !== "STUDENT") {
      return res.status(403).json({ message: "Access denied" });
    }

    const { year, month } = req.query;
    if (!year || !month) {
      return res.status(400).json({ message: "Year and month required" });
    }

    const mess = await Mess.findById(user.messId);
    if (!mess) {
      return res.status(404).json({ message: "Mess not found" });
    }

    const monthPrefix = `${year}-${month.padStart(2, "0")}`;

    const meals = await MealScan.find({
      studentId: user.id,
      date: { $regex: `^${monthPrefix}` }
    });

    const totalMeals = meals.length;
    const amount = totalMeals * mess.pricePerMeal;

    res.json({
      month: monthPrefix,
      pricePerMeal: mess.pricePerMeal,
      totalMeals,
      amount
    });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});
// POST /api/student/create-payment
router.post("/create-payment", authMiddleware, async (req, res) => {
  try {
    const user = req.user;

    if (user.role !== "STUDENT") {
      return res.status(403).json({ message: "Access denied" });
    }

    const { year, month } = req.body;
    if (!year || !month) {
      return res.status(400).json({ message: "Year and month required" });
    }

    const monthKey = `${year}-${month.padStart(2, "0")}`;

    // Prevent duplicate payment record
    const existing = await Payment.findOne({
      studentId: user.id,
      month: monthKey
    });

    if (existing) {
      return res.status(409).json({
        message: "Payment record already exists for this month"
      });
    }

    const mess = await Mess.findById(user.messId);
    const meals = await MealScan.find({
      studentId: user.id,
      date: { $regex: `^${monthKey}` }
    });

    const totalMeals = meals.length;
    const amount = totalMeals * mess.pricePerMeal;

    const payment = new Payment({
      studentId: user.id,
      messId: user.messId,
      month: monthKey,
      totalMeals,
      amount,
      status: "PENDING"
    });

    await payment.save();

    res.json({
      message: "Payment record created",
      payment
    });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// GET /api/student/payments
router.get("/payments", authMiddleware, async (req, res) => {
  try {
    const user = req.user;

    if (user.role !== "STUDENT") {
      return res.status(403).json({ message: "Access denied" });
    }

    const payments = await Payment.find({ studentId: user.id })
      .sort({ createdAt: -1 })
      .select("month totalMeals amount status createdAt paidAt");

    res.json(payments);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});


module.exports = router;
