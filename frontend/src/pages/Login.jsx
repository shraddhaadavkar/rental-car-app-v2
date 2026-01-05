import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../services/api";

const Login = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    
    try {
      const res = await api.post("/auth/login", form);
      
      // Token save karo
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      
      setMessage("✅ Login successful! Redirecting...");
      
      setTimeout(() => {
        navigate("/cars");
      }, 1000);
      
    } catch (err) {
      setMessage(err.response?.data?.message || "❌ Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ 
      maxWidth: "450px", 
      margin: "40px auto", 
      padding: "40px", 
      background: "white",
      borderRadius: "16px",
      boxShadow: "0 10px 30px rgba(0,0,0,0.1)"
    }}>
      <h2 style={{ 
        textAlign: "center", 
        marginBottom: "32px", 
        color: "#111827",
        fontSize: "28px"
      }}>
        Welcome Back
      </h2>
      
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: "20px" }}>
          <input
            name="email"
            type="email"
            placeholder="Email *"
            value={form.email}
            onChange={handleChange}
            required
            style={{
              width: "100%",
              padding: "14px 16px",
              border: "2px solid #e5e7eb",
              borderRadius: "12px",
              fontSize: "16px"
            }}
          />
        </div>
        
        <div style={{ marginBottom: "28px" }}>
          <input
            name="password"
            type="password"
            placeholder="Password *"
            value={form.password}
            onChange={handleChange}
            required
            style={{
              width: "100%",
              padding: "14px 16px",
              border: "2px solid #e5e7eb",
              borderRadius: "12px",
              fontSize: "16px"
            }}
          />
        </div>
        
        <button
          type="submit"
          disabled={loading}
          style={{
            width: "100%",
            padding: "16px",
            background: loading ? "#9ca3af" : "#2563eb",
            color: "white",
            border: "none",
            borderRadius: "12px",
            fontSize: "18px",
            fontWeight: "600",
            cursor: loading ? "not-allowed" : "pointer"
          }}
        >
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>
      
      {message && (
        <div style={{ 
          marginTop: "24px", 
          padding: "16px",
          borderRadius: "12px",
          textAlign: "center",
          fontWeight: "500",
          background: message.includes("✅") ? "#dbeafe" : "#fee2e2",
          color: message.includes("✅") ? "#1e40af" : "#991b1b",
          border: `2px solid ${message.includes("✅") ? "#2563eb" : "#ef4444"}`
        }}>
          {message}
        </div>
      )}
      
      <p style={{ 
        textAlign: "center", 
        marginTop: "28px", 
        color: "#6b7280",
        fontSize: "15px"
      }}>
        Don't have an account? 
        <Link to="/signup" style={{ 
          color: "#10b981", 
          textDecoration: "none",
          fontWeight: "600",
          marginLeft: "4px"
        }}>
          Sign up
        </Link>
      </p>
    </div>
  );
};

export default Login;
