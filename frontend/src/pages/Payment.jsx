import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";

const Payment = () => {
  const { bookingId } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handlePayment = async () => {
    setLoading(true);
    
    try {
      // Create Razorpay order
      const orderResponse = await api.post("/payments/create-order", {
        amount: 2500,  // Car price per day * days
        bookingId: bookingId
      });

      const options = {
        key: "rzp_test_YOUR_KEY_ID",  // Replace
        amount: orderResponse.data.amount,
        currency: "INR",
        order_id: orderResponse.data.orderId,
        name: "Rental Cars",
        description: "Car Rental Booking",
        handler: async function (response) {
          // Payment success - verify
          const verifyResponse = await api.post("/payments/verify-payment", {
            razorpay_order_id: response.razorpay_order_id,
            razorpay_payment_id: response.razorpay_payment_id,
            razorpay_signature: response.razorpay_signature,
            bookingId: bookingId
          });
          
          alert("✅ " + verifyResponse.data.message);
          navigate("/cars");
        },
        prefill: {
          name: localStorage.getItem("user") ? JSON.parse(localStorage.getItem("user")).name : "",
          email: "user@example.com"
        },
        theme: {
          color: "#10b981"
        }
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
      
    } catch (error) {
      alert("❌ Payment failed: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: "500px", margin: "40px auto", padding: "40px" }}>
      <h2 style={{ textAlign: "center", marginBottom: "32px" }}>Complete Payment</h2>
      
      <div style={{
        background: "#f8fafc",
        padding: "24px",
        borderRadius: "16px",
        marginBottom: "24px",
        textAlign: "center"
      }}>
        <h3 style={{ color: "#1e293b", marginBottom: "8px" }}>₹2,500</h3>
        <p style={{ color: "#64748b", margin: 0 }}>Car Rental Booking #{bookingId}</p>
      </div>
      
      <button
        onClick={handlePayment}
        disabled={loading}
        style={{
          width: "100%",
          padding: "20px",
          background: "#f97316",  // Razorpay orange
          color: "white",
          border: "none",
          borderRadius: "12px",
          fontSize: "20px",
          fontWeight: "700",
          cursor: "pointer"
        }}
      >
        {loading ? "Processing..." : "Pay Now with Razorpay 💳"}
      </button>
      
      <p style={{ textAlign: "center", marginTop: "20px", color: "#64748b" }}>
        Supports UPI, Cards, Wallets, Netbanking
      </p>
    </div>
  );
};

export default Payment;
