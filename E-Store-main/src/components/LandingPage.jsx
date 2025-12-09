import React from 'react';
import { FaShippingFast, FaShieldAlt, FaStar } from "react-icons/fa";
import { useNavigate } from 'react-router-dom';
import '../App.css';

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="landing-container">
      <header className="hero-section">
        <div className="hero-content">
          <h1>Welcome to E-Store</h1>
          <p>Your one-stop shop for the best products at unbeatable prices.</p>
          <button className="shop-btn" onClick={() => navigate('/products')}>
            Shop Now
          </button>
        </div>
      </header>

      <section className="features-section">
        <div className="feature">
            <FaShippingFast className="feature-icon" size={50} color="#ffde59"/>
          <h2>Fast Delivery</h2>
          <p>Get your products delivered in record time, anywhere in the country.</p>
        </div>
        <div className="feature">
            <FaStar className="feature-icon" size={50} color="#59ff8a"/>
          <h2>Best Quality</h2>
          <p>We offer only high-quality products from trusted brands.</p>
        </div>
        <div className="feature">
             <FaShieldAlt className="feature-icon" size={50} color="#ff5959" />
          <h2>Secure Payments</h2>
          <p>Safe and convenient payment options for all your purchases.</p>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
