import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="hero">
      <h1 className="hero-title">Welcome to Rental Car Web Application</h1>
      <p className="hero-subtitle">
        Book cars online with real-time availability, secure authentication, and a
        user-friendly experience.
      </p>
      <ul>
        <li>Instant car search and booking</li>
        <li>Secure login and profile management</li>
        <li>Transparent pricing with car details</li>
      </ul>
      <div className="hero-actions">
        <Link to="/cars">
          <button className="btn-primary">Browse Cars</button>
        </Link>
        <Link to="/signup">
          <button className="btn-outline">Create Account</button>
        </Link>
      </div>
    </div>
  );
};

export default Home;
