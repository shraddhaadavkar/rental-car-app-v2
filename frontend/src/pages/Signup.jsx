import React, { useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

const Signup = () => {
  const [form, setForm] = useState({ 
    name: "", 
    email: "", 
    password: "", 
    contact: "" 
  });
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    
    console.log("📤 Signup data:", form);
    
    try {
      const response = await api.post("/auth/register", form);
      console.log("✅ Backend response:", response.data);
      
      // Token and user save
      localStorage.setItem("token", response.data.token);
      localStorage.setItem("user", JSON.stringify(response.data.user));
      
      setMessage("✅ Account created successfully! Redirecting...");
      
      // NO navigate - direct redirect
      setTimeout(() => {
        window.location.href = "/cars";
      }, 1500);
      
    } catch (error) {
      console.error("❌ Signup error:", error.response?.data);
      setMessage(error.response?.data?.message || "Failed to create account");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ 
      maxWidth: "450px", 
      margin: "60px auto", 
      padding: "40px", 
      background: "white",
      borderRadius: "20px",
      boxShadow: "0 20px 40px rgba(0,0,0,0.1)"
    }}>
      <h2 style={{ 
        textAlign: "center", 
        marginBottom: "32px", 
        color: "#1f2937",
        fontSize: "32px",
        fontWeight: "800"
      }}>
        Create Account
      </h2>
      
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: "20px" }}>
          <input
            name="name"
            placeholder="Full Name"
            value={form.name}
            onChange={handleChange}
            required
            style={{
              width: "100%",
              padding: "16px 20px",
              border: "2px solid #e5e7eb",
              borderRadius: "12px",
              fontSize: "16px",
              fontFamily: "inherit"
            }}
          />
        </div>
        
        <div style={{ marginBottom: "20px" }}>
          <input
            name="email"
            type="email"
            placeholder="Email Address"
            value={form.email}
            onChange={handleChange}
            required
            style={{
              width: "100%",
              padding: "16px 20px",
              border: "2px solid #e5e7eb",
              borderRadius: "12px",
              fontSize: "16px",
              fontFamily: "inherit"
            }}
          />
        </div>
        
        <div style={{ marginBottom: "20px" }}>
          <input
            name="password"
            type="password"
            placeholder="Password (6+ characters)"
            value={form.password}
            onChange={handleChange}
            required
            minLength="6"
            style={{
              width: "100%",
              padding: "16px 20px",
              border: "2px solid #e5e7eb",
              borderRadius: "12px",
              fontSize: "16px",
              fontFamily: "inherit"
            }}
          />
        </div>
        
        <div style={{ marginBottom: "28px" }}>
          <input
            name="contact"
            placeholder="Contact Number (optional)"
            value={form.contact}
            onChange={handleChange}
            style={{
              width: "100%",
              padding: "16px 20px",
              border: "2px solid #e5e7eb",
              borderRadius: "12px",
              fontSize: "16px",
              fontFamily: "inherit"
            }}
          />
        </div>
        
        <button
          type="submit"
          disabled={loading}
          style={{
            width: "100%",
            padding: "18px",
            background: loading ? "#9ca3af" : "#10b981",
            color: "white",
            border: "none",
            borderRadius: "12px",
            fontSize: "18px",
            fontWeight: "700",
            cursor: loading ? "not-allowed" : "pointer"
          }}
        >
          {loading ? "Creating Account..." : "Sign Up"}
        </button>
      </form>
      
      {message && (
        <div style={{ 
          marginTop: "24px", 
          padding: "20px",
          borderRadius: "12px",
          textAlign: "center",
          fontSize: "16px",
          fontWeight: "600"
        }}>
          <span style={{
            color: message.includes("✅") ? "#059669" : "#dc2626",
            background: message.includes("✅") ? "#d1fae5" : "#fecaca",
            padding: "12px 20px",
            borderRadius: "10px",
            display: "block"
          }}>
            {message}
          </span>
        </div>
      )}
      
      <div style={{ 
        textAlign: "center", 
        marginTop: "32px", 
        paddingTop: "24px",
        borderTop: "1px solid #e5e7eb",
        color: "#6b7280"
      }}>
        Already have an account? 
        <Link to="/login" style={{ 
          color: "#3b82f6", 
          fontWeight: "700",
          textDecoration: "none",
          marginLeft: "8px"
        }}>
          Login
        </Link>
      </div>
    </div>
  );
};

export default Signup;
