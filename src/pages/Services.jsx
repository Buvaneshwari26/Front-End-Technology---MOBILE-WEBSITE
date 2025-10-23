import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";

const Services = () => {
  const [activeService, setActiveService] = useState(0);
  const location = useLocation();

  const services = [
    {
      id: "mobilerepair",
      title: "Mobile Repair",
      description:
        "Professional repair services for all major mobile brands. We ensure fast and reliable service using genuine spare parts.",
      features: [
        "Screen & Battery Replacement",
        "Water Damage Repair",
        "Software Troubleshooting",
        "Free Diagnostics",
      ],
      icon: "🔧",
    },
    {
      id: "accessories",
      title: "Accessories",
      description:
        "Shop original mobile accessories including cases, chargers, and headphones. Stylish, durable, and compatible with all models.",
      features: [
        "Premium Quality",
        "Fast Charging Cables",
        "Protective Cases",
        "Wireless Headphones",
      ],
      icon: "🎧",
    },
    {
      id: "insurance",
      title: "Insurance",
      description:
        "Protect your mobile with our comprehensive insurance plans. Covers damage, theft, and accidental loss.",
      features: [
        "Theft Protection",
        "Accidental Damage Cover",
        "Easy Claim Process",
        "Affordable Premiums",
      ],
      icon: "🛡️",
    },
  ];

  useEffect(() => {
    if (location.hash) {
      const serviceId = location.hash.replace('#', '');
      const serviceIndex = services.findIndex(service => service.id === serviceId);
      if (serviceIndex !== -1) {
        setActiveService(serviceIndex);
        setTimeout(() => {
          const servicesSection = document.querySelector('.services-page');
          if (servicesSection) {
            servicesSection.scrollIntoView({ behavior: 'smooth' });
          }
        }, 100);
      }
    }
  }, [location.hash, services]);

  return (
    <div className="services-page">
      <div className="container">
        <div className="page-header">
          <h1>Our Services</h1>
          <p>Everything your mobile needs - under one roof</p>
        </div>

        <div className="services-container">
          <div className="services-sidebar">
            {services.map((service, index) => (
              <button
                key={index}
                className={`service-tab ${
                  activeService === index ? "active" : ""
                }`}
                onClick={() => setActiveService(index)}
              >
                <span className="tab-icon">{service.icon}</span>
                {service.title}
              </button>
            ))}
          </div>

          <div className="service-content">
            <div className="service-header">
              <h2>{services[activeService].title}</h2>
              <div className="service-icon">{services[activeService].icon}</div>
            </div>

            <p className="service-description">
              {services[activeService].description}
            </p>

            <div className="features-list">
              <h4>Key Features:</h4>
              <ul>
                {services[activeService].features.map((feature, index) => (
                  <li key={index}>{feature}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;