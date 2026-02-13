const express = require("express")
const router = express.Router()

const authMiddleware = require("../middleware/auth.middleware")
const roleMiddleware = require("../middleware/role.middleware")

const Mess = require("../models/Mess")
const User = require("../models/User")
const Meal = require("../models/Meal")
const Payment = require("../models/Payment")

const bcrypt = require("bcryptjs")

const MealScan = require("../models/MealScan");

router.post(
  "/create-mess",
  authMiddleware,
  roleMiddleware(["OWNER"]),
  async (req, res) => {
    try {
      const { name, address, contact, pricePerMeal } = req.body

      if (!name || !address || !contact || !pricePerMeal) {
        return res.status(400).json({ message: "All fields required" })
      }

      const existingMess = await Mess.findOne({ ownerId: req.user.id })
      if (existingMess) {
        return res.status(400).json({ message: "Mess already exists" })
      }

      const mess = await Mess.create({
        name,
        address,
        contact,
        pricePerMeal,
        ownerId: req.user.id
      })

      await User.findByIdAndUpdate(req.user.id, {
        messId: mess._id
      })

      res.status(201).json({
        message: "Mess created successfully",
        mess
      })
    } catch (err) {
      res.status(500).json({ message: err.message })
    }
  }
)

/**
 * ADD STUDENT (OWNER ONLY)
 */
router.post(
  "/add-student",
  authMiddleware,
  roleMiddleware(["OWNER"]),
  async (req, res) => {
    try {
      const { name, email, password } = req.body

      if (!name || !email || !password) {
        return res.status(400).json({ message: "All fields required" })
      }

      const owner = await User.findById(req.user.id)
      if (!owner.messId) {
        return res.status(400).json({ message: "Create mess first" })
      }

      const existingStudent = await User.findOne({ email })
      if (existingStudent) {
        return res.status(400).json({ message: "Student already exists" })
      }

      const hashedPassword = await bcrypt.hash(password, 10)

      const student = await User.create({
        name,
        email,
        password: hashedPassword,
        role: "STUDENT",
        messId: owner.messId
      })

      res.status(201).json({
        message: "Student added successfully",
        student: {
          id: student._id,
          name: student.name,
          email: student.email
        }
      })
    } catch (err) {
      res.status(500).json({ message: err.message })
    }
  }
)

/**
 * GET ALL STUDENTS (OWNER ONLY)
 */
router.get(
  "/students",
  authMiddleware,
  roleMiddleware(["OWNER"]),
  async (req, res) => {
    const students = await User.find({
      role: "STUDENT",
      messId: req.user.messId
    }).select("-password")

    res.json(students)
  }
)

/**
 * RECORD DAILY MEAL (OWNER ONLY)
 */
router.post(
  "/record-meal",
  authMiddleware,
  roleMiddleware(["OWNER"]),
  async (req, res) => {
    try {
      const { studentId, date, breakfast, lunch, dinner } = req.body

      if (!studentId || !date) {
        return res.status(400).json({ message: "Student and date required" })
      }

      const meal = await Meal.findOneAndUpdate(
        { studentId, date },
        {
          studentId,
          messId: req.user.messId,
          date,
          breakfast: !!breakfast,
          lunch: !!lunch,
          dinner: !!dinner
        },
        { upsert: true, new: true }
      )

      res.json({
        message: "Meal recorded successfully",
        meal
      })
    } catch (err) {
      res.status(500).json({ message: err.message })
    }
  }
)

/**
 * OWNER STATS (DASHBOARD)
 */
router.get(
  "/stats",
  authMiddleware,
  roleMiddleware(["OWNER"]),
  async (req, res) => {
    try {
      const messId = req.user.messId
      if (!messId) {
        return res.status(400).json({ message: "Mess not found" })
      }

      const totalStudents = await User.countDocuments({
        role: "STUDENT",
        messId
      })

      const today = new Date().toISOString().split("T")[0]

      const mealsToday = await Meal.countDocuments({
        messId,
        date: today
      })

      const totalMeals = await Meal.countDocuments({ messId })

      res.json({
        totalStudents,
        mealsToday,
        totalMeals
      })
    } catch (err) {
      res.status(500).json({ message: "Server error" })
    }
  }
)

/**
 * TODAY MEAL BREAKDOWN
 */
router.get(
  "/meals/today-breakdown",
  authMiddleware,
  roleMiddleware(["OWNER"]),
  async (req, res) => {
    try {
      const messId = req.user.messId
      const today = new Date().toISOString().split("T")[0]

      const meals = await Meal.find({ messId, date: today })

      let breakfast = 0
      let lunch = 0
      let dinner = 0

      meals.forEach(m => {
        if (m.breakfast) breakfast++
        if (m.lunch) lunch++
        if (m.dinner) dinner++
      })

      res.json({ breakfast, lunch, dinner })
    } catch (err) {
      res.status(500).json({ message: "Server error" })
    }
  }
)

/**
 * MEAL / SCAN HISTORY
 */
router.get(
  "/meals/history",
  authMiddleware,
  roleMiddleware(["OWNER"]),
  async (req, res) => {
    try {
      const meals = await Meal.find({ messId: req.user.messId })
        .populate("studentId", "name email")
        .sort({ date: -1 })

      res.json(meals)
    } catch (err) {
      res.status(500).json({ message: "Server error" })
    }
  }
)

/**
 * PAYMENTS (OWNER ONLY)
 */
router.get(
  "/payments",
  authMiddleware,
  roleMiddleware(["OWNER"]),
  async (req, res) => {
    const payments = await Payment.find({ messId: req.user.messId })
      .populate("studentId", "name email")
      .sort({ createdAt: -1 })

    res.json(payments)
  }
)

/**
 * QR GENERATION (OWNER ONLY)
 */
router.get(
  "/qr",
  authMiddleware,
  roleMiddleware(["OWNER"]),
  async (req, res) => {
    try {
      const messId = req.user.messId
      if (!messId) {
        return res.status(400).json({ message: "Mess not found" })
      }

      const today = new Date().toISOString().split("T")[0]

      res.json({
        messId,
        date: today,
        type: "MEAL_QR"
      })
    } catch (err) {
      res.status(500).json({ message: "Server error" })
    }
  }
)
/**
 * OWNER ANALYTICS
 * GET /api/owner/analytics
 */
router.get(
  "/analytics",
  authMiddleware,
  roleMiddleware(["OWNER"]),
  async (req, res) => {
    try {
      const messId = req.user.messId

      // Revenue by month
      const revenue = await Payment.aggregate([
        { $match: { messId } },
        {
          $group: {
            _id: "$month",
            totalAmount: { $sum: "$amount" },
            paidAmount: {
              $sum: {
                $cond: [{ $eq: ["$status", "PAID"] }, "$amount", 0]
              }
            }
          }
        },
        { $sort: { _id: 1 } }
      ])

      // Meal distribution
      const meals = await MealScan.aggregate([
        { $match: { messId } },
        {
          $group: {
            _id: "$mealType",
            count: { $sum: 1 }
          }
        }
      ])

      // Payment status
      const paymentStatus = await Payment.aggregate([
        { $match: { messId } },
        {
          $group: {
            _id: "$status",
            count: { $sum: 1 }
          }
        }
      ])

      res.json({
        revenue,
        meals,
        paymentStatus
      })
    } catch (err) {
      console.error(err)
      res.status(500).json({ message: "Analytics error" })
    }
  }
)
/**
 * DELETE STUDENT (OWNER)
 * DELETE /api/owner/student/:id
 */
router.delete(
  "/student/:id",
  authMiddleware,
  roleMiddleware(["OWNER"]),
  async (req, res) => {
    try {
      const student = await User.findOne({
        _id: req.params.id,
        role: "STUDENT",
        messId: req.user.messId
      })

      if (!student) {
        return res.status(404).json({ message: "Student not found" })
      }

      await student.deleteOne()

      res.json({ message: "Student removed successfully" })
    } catch (err) {
      res.status(500).json({ message: "Failed to remove student" })
    }
  }
)

module.exports = router
