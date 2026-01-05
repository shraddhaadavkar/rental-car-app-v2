const express = require("express");
const Feedback = require("../models/Feedback");
const Car = require("../models/Car");
const { authMiddleware } = require("../middleware/auth");
const router = express.Router();

// Add feedback (User)
router.post("/", authMiddleware, async (req, res) => {
  try {
    const { car, rating, comment } = req.body;
    
    const feedback = new Feedback({
      user: req.user._id,
      car,
      rating,
      comment
    });

    await feedback.save();
    res.status(201).json({ message: "Feedback added successfully", feedback });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get feedback for a car
router.get("/car/:carId", async (req, res) => {
  try {
    const feedbacks = await Feedback.find({ car: req.params.carId })
      .populate("user", "name")
      .sort({ createdAt: -1 });
    res.json(feedbacks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
