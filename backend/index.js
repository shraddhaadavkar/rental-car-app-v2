const express = require("express");
const cors = require("cors");
const path = require("path");
const morgan = require("morgan");
require("dotenv").config();
const connectDB = require("./config/db");


const app = express();

// Connect Database
connectDB();

// Middleware
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

// Static images
app.use("/images", express.static(path.join(__dirname, "public/images")));

// Routes ke baad
app.use("/api/payments", require("./routes/payments"));


// Routes
app.use("/api/auth", require("./routes/auth"));
app.use("/api/cars", require("./routes/cars"));
app.use("/api/bookings", require("./routes/bookings"));
app.use("/api/feedback", require("./routes/feedback"));

// Test route
app.get("/api/test", (req, res) => {
  res.json({ message: "Rental Car Backend Working ✅" });
});

// FIXED 404 HANDLER (NO * WILDCARD) ✅
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// GLOBAL ERROR HANDLER
app.use((err, req, res, next) => {
  console.error("🚨 ERROR:", err.stack);
  res.status(500).json({ message: "Server Error" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚗 Server running on http://localhost:${PORT}`);
});
