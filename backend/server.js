const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");

dotenv.config();

const app = express();

// =======================
// MIDDLEWARE
// =======================
app.use(express.json());
app.use(cors());

// Disable mongoose buffering (important)
mongoose.set("bufferCommands", false);

// =======================
// ROUTE IMPORTS
// =======================
const authRoutes = require("./routes/auth.routes");
const ownerRoutes = require("./routes/owner.routes");
const billingRoutes = require("./routes/billing.routes");
const studentRoutes = require("./routes/student.routes");
const mealRoutes = require("./routes/meal.routes");

const authMiddleware = require("./middleware/auth.middleware");


// =======================
// ROUTE REGISTRATION
// =======================
app.use("/api/auth", authRoutes);
app.use("/api/owner", ownerRoutes);
app.use("/api/billing", billingRoutes);
app.use("/api/student", studentRoutes);
app.use("/api/meal", mealRoutes);
// =======================
// TEST ROUTES
// =======================
app.get("/", (req, res) => {
  res.send("Mess Management API running");
});

app.get("/api/protected", authMiddleware, (req, res) => {
  res.json({
    message: "Protected route accessed",
    user: req.user
  });
});

// =======================
// START SERVER
// =======================
const startServer = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ MongoDB connected");

    app.listen(5000, () => {
      console.log("🚀 Server running on port 5000");
    });

  } catch (err) {
    console.error("❌ MongoDB connection failed:", err.message);
    process.exit(1);
  }
};

startServer();
    