import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";

const Booking = () => {
  const { carId } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    startDate: "",
    endDate: ""
  });
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [car, setCar] = useState(null);

  // Fetch car details
  useEffect(() => {
    const fetchCar = async () => {
      try {
        const res = await api.get(`/cars/${carId}`);
        setCar(res.data);
      } catch (err) {
        console.error("Car fetch error:", err);
      }
    };
    fetchCar();
  }, [carId]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const body = {
        car: carId,
        startDate: form.startDate,
        endDate: form.endDate
      };
      
      const res = await api.post("/bookings", body);
      const bookingId = res.data.bookingId; // Backend se bookingId milega
      
      setMessage("✅ Booking created successfully! Redirecting to payment...");
      
      // Booking success ke baad → PAYMENT PAGE
      setTimeout(() => {
        navigate(`/payment/${bookingId}`);
      }, 2000);
      
    } catch (err) {
      setMessage(err.response?.data?.message || "❌ Error while booking");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ 
      maxWidth: "600px", 
      margin: "40px auto", 
      padding: "40px", 
      background: "white",
      borderRadius: "20px",
      boxShadow: "0 20px 40px rgba(0,0,0,0.1)"
    }}>
      <div style={{ textAlign: "center", marginBottom: "32px" }}>
        <h2 style={{ color: "#1f2937", fontSize: "28px", marginBottom: "8px" }}>
          Book Car
        </h2>
        {car && (
          <div style={{ 
            background: "#f8fafc", 
            padding: "20px", 
            borderRadius: "12px",
            marginBottom: "24px"
          }}>
            <h3 style={{ color: "#1e293b", margin: "0 0 8px 0" }}>
              {car.model}
            </h3>
            <p style={{ color: "#64748b", margin: 0 }}>
              ₹{car.pricePerDay}/day
            </p>
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: "24px" }}>
          <label style={{ 
            display: "block", 
            marginBottom: "8px", 
            fontWeight: "600", 
            color: "#374151" 
          }}>
            Start Date *
          </label>
          <input
            type="date"
            name="startDate"
            value={form.startDate}
            onChange={handleChange}
            required
            min={new Date().toISOString().split('T')[0]}
            style={{
              width: "100%",
              padding: "16px 20px",
              border: "2px solid #e5e7eb",
              borderRadius: "12px",
              fontSize: "16px"
            }}
          />
        </div>

        <div style={{ marginBottom: "32px" }}>
          <label style={{ 
            display: "block", 
            marginBottom: "8px", 
            fontWeight: "600", 
            color: "#374151" 
          }}>
            End Date *
          </label>
          <input
            type="date"
            name="endDate"
            value={form.endDate}
            onChange={handleChange}
            required
            min={form.startDate || new Date().toISOString().split('T')[0]}
            style={{
              width: "100%",
              padding: "16px 20px",
              border: "2px solid #e5e7eb",
              borderRadius: "12px",
              fontSize: "16px"
            }}
          />
        </div>

        <button
          type="submit"
          disabled={loading || !form.startDate || !form.endDate}
          style={{
            width: "100%",
            padding: "20px",
            background: loading ? "#9ca3af" : "#10b981",
            color: "white",
            border: "none",
            borderRadius: "12px",
            fontSize: "18px",
            fontWeight: "700",
            cursor: loading ? "not-allowed" : "pointer"
          }}
        >
          {loading ? "Creating Booking..." : "Confirm Booking"}
        </button>
      </form>

      {message && (
        <div style={{ 
          marginTop: "24px", 
          padding: "20px",
          borderRadius: "12px",
          textAlign: "center",
          fontWeight: "600",
          fontSize: "16px"
        }}>
          <span style={{
            color: message.includes("✅") ? "#059669" : "#dc2626",
            background: message.includes("✅") ? "#d1fae5" : "#fecaca",
            padding: "16px 24px",
            borderRadius: "12px",
            display: "block"
          }}>
            {message}
          </span>
        </div>
      )}
    </div>
  );
};

export default Booking;
