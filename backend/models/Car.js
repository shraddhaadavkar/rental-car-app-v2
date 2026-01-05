const mongoose = require("mongoose");

const carSchema = new mongoose.Schema({
  model: { type: String, required: true },
  pricePerDay: { type: Number, required: true },
  availability: { type: Boolean, default: true },
  image: { type: String, default: "https://via.placeholder.com/300x200?text=Car" },
  description: String,
  category: { type: String, enum: ["Sedan", "SUV", "Luxury", "Economy"] }
}, { timestamps: true });

module.exports = mongoose.model("Car", carSchema);
