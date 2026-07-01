import React from "react";
import "./Services.css";

const Services = () => {
  const services = [
    {
      id: 1,
      title: "Plumbing Services",
      description: "Expert plumbers for your needs.",
      image: "/assets/plumbing.jpg",
    },
    {
      id: 2,
      title: "Electrical Repairs",
      description: "Certified electricians for all repairs.",
      image: "/assets/electrical.jpg",
    },
    {
      id: 3,
      title: "Home Cleaning",
      description: "Professional home cleaning services.",
      image: "/assets/cleaning.jpg",
    },
  ];

  return (
    <div className="services-container">
      {/* Large Fading "S" */}
      <div className="fading-s">S</div>

      {/* Header */}
      <div className="services-header">
        <h1>Our Services</h1>
        <p>Explore hand trades and connect with skilled professionals.</p>
      </div>

      {/* Search Bar */}
      <div className="services-search">
        <input type="text" placeholder="Search for a service..." />
      </div>

      {/* Services Grid */}
      <div className="services-grid">
        {services.map((service) => (
          <div key={service.id} className="service-card">
            <img src={service.image} alt={service.title} />
            <h3>{service.title}</h3>
            <p>{service.description}</p>
            <button className="details-btn">View Details</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;
