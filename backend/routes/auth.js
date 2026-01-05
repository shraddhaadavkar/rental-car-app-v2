const express = require("express");
const router = express.Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

router.post("/register", async (req, res) => {
  try {
    console.log("📥 REGISTER DATA:", req.body);
    
    const { name, email, password, contact } = req.body;
    
    if (!name || !email || !password) {
      return res.status(400).json({ message: "All fields required" });
    }
    
    // Check existing user
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }
    
    // MANUAL HASHING (NO middleware)
    const salt = await bcrypt.genSalt(12);
    const hashedPassword = await bcrypt.hash(password, salt);
    
    // Create user WITHOUT pre-save hook
    const user = new User({
      name,
      email,
      password: hashedPassword,  // Already hashed
      contact: contact || "",
      role: "user"
    });
    
    await user.save();
    console.log("✅ User saved:", user.email);
    
    // JWT token
    const token = jwt.sign(
      { id: user._id }, 
      process.env.JWT_SECRET || "rentalcar-secret-123",
      { expiresIn: "7d" }
    );
    
    res.status(201).json({
      message: "User registered successfully",
      token,
      user: { id: user._id, name, email, role: "user" }
    });
    
  } catch (error) {
    console.error("🚨 REGISTER ERROR:", error.message);
    res.status(500).json({ message: "Registration failed", error: error.message });
  }
});

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    
    const user = await User.findOne({ email });
    if (!user || !await bcrypt.compare(password, user.password)) {
      return res.status(400).json({ message: "Invalid credentials" });
    }
    
    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET || "rentalcar-secret-123",
      { expiresIn: "7d" }
    );
    
    res.json({
      message: "Login successful",
      token,
      user: { id: user._id, name: user.name, email, role: user.role }
    });
    
  } catch (error) {
    console.error("🚨 LOGIN ERROR:", error);
    res.status(500).json({ message: "Login failed" });
  }
});

module.exports = router;
