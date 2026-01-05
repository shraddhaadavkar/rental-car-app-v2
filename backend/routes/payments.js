const express = require("express");
const router = express.Router();
const Razorpay = require("razorpay");
const Booking = require("../models/Booking");

const razorpay = new Razorpay({
  key_id: "rzp_test_YOUR_KEY_ID",      // Replace with real key
  key_secret: "YOUR_KEY_SECRET"        // Replace with real secret
});

router.post("/create-order", async (req, res) => {
  try {
    const { amount, bookingId } = req.body; // Amount in PAISE (₹100 = 10000)
    
    const order = await razorpay.orders.create({
      amount: amount * 100,  // Razorpay expects paise
      currency: "INR",
      receipt: `booking_${bookingId}`,
      notes: {
        bookingId: bookingId
      }
    });

    res.json({ orderId: order.id, amount: order.amount });
  } catch (error) {
    res.status(500).json({ message: "Payment order failed" });
  }
});

router.post("/verify-payment", async (req, res) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, bookingId } = req.body;
    
    // Verify payment signature (security)
    const crypto = require("crypto");
    const generated_signature = crypto
      .createHmac("sha256", "YOUR_WEBHOOK_SECRET")  // Replace
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest("hex");

    if (generated_signature === razorpay_signature) {
      // Payment verified - update booking status
      await Booking.findByIdAndUpdate(bookingId, { 
        status: "confirmed", 
        paymentId: razorpay_payment_id 
      });
      
      res.json({ message: "Payment successful! Booking confirmed" });
    } else {
      res.status(400).json({ message: "Payment verification failed" });
    }
  } catch (error) {
    res.status(500).json({ message: "Payment verification failed" });
  }
});

module.exports = router;
