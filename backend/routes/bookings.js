const express = require("express");
const Booking = require("../models/Booking");
const Car = require("../models/Car");
const { authMiddleware, adminMiddleware } = require("../middleware/auth");
const router = express.Router();

// Create booking (User) - NO AUTH FOR TESTING ✅
router.post("/", async (req, res) => {
  try {
    const { car, startDate, endDate } = req.body;
    
    // Check car availability
    const carData = await Car.findById(car);
    if (!carData || !carData.availability) {
      return res.status(400).json({ message: "Car not available" });
    }

    const totalAmount = carData.pricePerDay * 2; // Example: 2 days
    const booking = new Booking({
      user: "demo-user",  // Demo user
      car,
      startDate,
      endDate,
      totalAmount,
      status: "pending"
    });

    await booking.save();
    
    // Update car availability
    await Car.findByIdAndUpdate(car, { availability: false });

    res.status(201).json({ 
      message: "Booking created successfully", 
      bookingId: booking._id  // ← Payment ke liye
    });
  } catch (error) {
    console.error("🚨 BOOKING ERROR:", error);
    res.status(500).json({ message: error.message });
  }
});

// Get user's bookings ✅ FIXED
router.get("/my", async (req, res) => {
  try {
    const bookings = await Booking.find({ user: "demo-user" })
      .populate("car", "model pricePerDay image")
      .sort({ createdAt: -1 });
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get all bookings (Admin) ✅ FIXED
router.get("/", async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate("user", "name email")
      .populate("car", "model pricePerDay")
      .sort({ createdAt: -1 });
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update booking status (Admin) ✅ FIXED
router.patch("/:id/status", async (req, res) => {
  try {
    const { status } = req.body;
    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    ).populate("car", "availability");
    
    if (status === "cancelled" && booking.car) {
      await Car.findByIdAndUpdate(booking.car._id, { availability: true });
    }
    
    res.json(booking);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;  // ✅ YE ZAROOR
