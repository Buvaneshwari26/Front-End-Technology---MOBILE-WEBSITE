
import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  const featuredProducts = [
    {
      id: 1,
      name: "iPhone 15 Pro",
      price: 999,
      image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400",
      description: "Latest Apple flagship with advanced camera system"
    },
    {
      id: 2,
      name: "Samsung Galaxy S24",
      price: 849,
      image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400",
      description: "AI-powered smartphone with stunning display"
    },
    {
      id: 3,
      name: "Google Pixel 8",
      price: 699,
      image: "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=400",
      description: "Pure Android experience with exceptional photography"
    }
  ];

  return (
    <div className="home">
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h1>Discover the Future of Mobile Technology</h1>
            <p>Explore our premium collection of smartphones, accessories, and expert services. Get the latest devices with exclusive deals and professional support.</p>
            <div className="hero-buttons">
              <Link to="/shop" className="btn btn-primary">
                <i className="fas fa-shopping-bag"></i>
                Shop Now
              </Link>
              <Link to="/services" className="btn btn-outline">
                <i className="fas fa-tools"></i>
                Our Services
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
