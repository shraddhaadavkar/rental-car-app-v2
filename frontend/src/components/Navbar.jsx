import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const token = localStorage.getItem("token");
  const user = localStorage.getItem("user");
  const parsedUser = user ? JSON.parse(user) : null;

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/login";
  };

  return (
    <nav style={{
      display: "flex",
      justifyContent: "space-between",
      padding: "16px 32px",
      background: "#111827",
      color: "white",
      boxShadow: "0 2px 10px rgba(0,0,0,0.1)"
    }}>
      <Link to="/" style={{ 
        color: "white", 
        textDecoration: "none", 
        fontSize: "24px", 
        fontWeight: "bold" 
      }}>
        🚗 Rental Cars
      </Link>
      
      <div style={{ display: "flex", gap: "24px", alignItems: "center" }}>
        <Link to="/cars" style={{ 
          color: "#d1d5db", 
          textDecoration: "none", 
          fontSize: "16px",
          padding: "8px 16px",
          borderRadius: "6px",
          transition: "all 0.2s"
        }}>
          Cars
        </Link>
        
        {!token ? (
          <>
            <Link to="/login" style={{ 
              color: "#3b82f6", 
              textDecoration: "none", 
              fontWeight: "600",
              padding: "10px 20px",
              border: "2px solid #3b82f6",
              borderRadius: "8px",
              transition: "all 0.2s"
            }}>
              Login
            </Link>
            <Link to="/signup" style={{ 
              color: "white", 
              textDecoration: "none", 
              fontWeight: "600",
              background: "#10b981",
              padding: "10px 20px",
              borderRadius: "8px",
              transition: "all 0.2s"
            }}>
              Sign Up
            </Link>
          </>
        ) : (
          <>
            <span style={{ 
              color: "#d1d5db", 
              fontWeight: "500"
            }}>
              Hi, {parsedUser?.name || "User"}
            </span>
            <button 
              onClick={handleLogout}
              style={{
                background: "#ef4444",
                color: "white",
                border: "none",
                padding: "10px 20px",
                borderRadius: "8px",
                fontWeight: "600",
                cursor: "pointer",
                transition: "all 0.2s"
              }}
            >
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
