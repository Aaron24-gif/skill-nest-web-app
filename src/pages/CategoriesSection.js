import React from "react";
import "./CategoriesSection.css";
import { FaCode, FaPaintBrush, FaHammer, FaPencilAlt, FaWrench } from "react-icons/fa";

const CategoriesSection = () => {
  return (
    <div className="categories-section">
      <h2>Explore Our Categories</h2>
      <p>Find skilled professionals for any task you're looking to get done.</p>
      <div className="categories-grid">
        <div className="category-card">
          <FaCode size={40} />
          <h3>Web Development</h3>
          <p>Hire experts to build websites, apps, or software tailored to your needs.</p>
        </div>
        <div className="category-card">
          <FaPaintBrush size={40} />
          <h3>Graphic Design</h3>
          <p>Get creative designs for logos, banners, and marketing materials.</p>
        </div>
        <div className="category-card">
          <FaHammer size={40} />
          <h3>Repairs</h3>
          <p>Fix and maintain your home, gadgets, or appliances.</p>
        </div>
        <div className="category-card">
          <FaPencilAlt size={40} />
          <h3>Writing & Editing</h3>
          <p>Hire writers for content creation, editing, and proofreading.</p>
        </div>
        <div className="category-card">
          <FaWrench size={40} />
          <h3>Technical Services</h3>
          <p>Skilled technicians for electrical, mechanical, and plumbing tasks.</p>
        </div>
      </div>
    </div>
  );
};

export default CategoriesSection;
