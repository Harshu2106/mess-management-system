const express = require("express")
const router = express.Router()
const authMiddleware = require("../middleware/auth.middleware")
const MealScan = require("../models/MealScan")
const { getCurrentMealType } = require("../utils/mealTime.util")

router.post("/scan", authMiddleware, async (req, res) => {
  try {
    const student = req.user
    const { messId, date, type } = req.body

    // 1️⃣ Role check
    if (student.role !== "STUDENT") {
      return res.status(403).json({ message: "Only students can scan" })
    }

    // 2️⃣ QR validation
    if (!messId || !date || type !== "MEAL_QR") {
      return res.status(400).json({ message: "Invalid QR" })
    }

    // 3️⃣ Mess ownership
    if (!student.messId || student.messId.toString() !== messId) {
      return res.status(403).json({ message: "Wrong mess QR" })
    }

    // 4️⃣ Decide meal by time (KEY PART)
    const mealType = getCurrentMealType()

    if (!mealType) {
      return res.status(403).json({
        message: "QR not valid at this time"
      })
    }

    // 5️⃣ Prevent duplicate scan
    const existing = await MealScan.findOne({
      studentId: student.id,
      date,
      mealType
    })

    if (existing) {
      return res.status(409).json({
        message: `Already scanned for ${mealType}`
      })
    }

    // 6️⃣ Save scan
    const scan = new MealScan({
      studentId: student.id,
      messId,
      date,
      mealType,
      source: "QR"
    })

    await scan.save()

    res.json({
      message: `${mealType} marked successfully`,
      mealType
    })
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: "Server error" })
  }
})

module.exports = router
