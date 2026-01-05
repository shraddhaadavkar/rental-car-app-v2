import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

const Cars = () => {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCars = async () => {
      try {
        setLoading(true);
        setError("");
        
        console.log("Fetching cars from backend...");
        const res = await api.get("/cars");
        console.log("✅ SUCCESS - Cars data:", res.data);
        console.log("Cars count:", res.data.length);
        
        setCars(res.data);
      } catch (err) {
        console.error("❌ API ERROR:", err.response?.status, err.response?.data);
        setError(`API Error: ${err.response?.status || err.message}`);
      } finally {
        setLoading(false);
      }
    };
    fetchCars();
  }, []);

  const handleBook = (id) => {
    navigate(`/booking/${id}`);
  };

  if (loading) {
    return <div style={{ textAlign: "center", padding: "60px" }}>Loading cars...</div>;
  }

  return (
    <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "20px" }}>
      <h2>Available Cars ({cars.length})</h2>
      
      {error && (
        <div style={{
          background: "#fef2f2",
          border: "1px solid #fecaca",
          borderRadius: "8px",
          padding: "16px",
          margin: "20px 0",
          color: "#dc2626"
        }}>
          ❌ {error}
          <br/>
          <small>Check browser console for details</small>
        </div>
      )}

      {cars.length === 0 && !error && (
        <p style={{ textAlign: "center", color: "#6b7280" }}>No cars found</p>
      )}

      <div style={{ 
        display: "grid", 
        gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
        gap: "24px" 
      }}>
        {cars.map((car) => (
          <div key={car._id} style={{
            border: "1px solid #e5e7eb",
            borderRadius: "16px",
            background: "white",
            padding: "20px",
            boxShadow: "0 4px 20px rgba(0,0,0,0.08)"
          }}>
            <img
              src={car.image || "https://via.placeholder.com/300x200?text=No+Image"}
              alt={car.model}
              style={{ width: "100%", height: "200px", objectFit: "cover", borderRadius: "12px" }}
              onError={(e) => {
                console.log("Image failed:", car.image);
                e.target.src = "https://via.placeholder.com/300x200?text=No+Image";
              }}
            />
            <h3>{car.model}</h3>
            <p><strong>₹{car.pricePerDay}/day</strong></p>
            <p>{car.description}</p>
            {car.availability && (
              <button onClick={() => handleBook(car._id)} 
                      style={{ width: "100%", padding: "12px", background: "#2563eb", color: "white", border: "none", borderRadius: "8px" }}>
                Book Now
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Cars;
