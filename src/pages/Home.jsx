import React from "react";
import { Link } from "react-router-dom";

const Home = () => (
  <div className="page home-page">
    <div className="container">
      <section className="hero-section">
        <h1>Welcome to MobileWorld</h1>
        <p>Discover the latest mobile devices and accessories</p>
        <Link to="/shop" className="cta-button">Shop Now</Link>
      </section>
    </div>
  </div>
);

export default Home;
