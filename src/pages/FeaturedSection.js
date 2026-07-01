import React from "react";
import "./FeaturedSection.css";

const FeaturedSection = () => {
  return (
    <div className="featured-container" data-aos="fade-up">
      <h2>Meet Our Featured Professionals</h2>
      <div className="featured-grid">
        <div className="featured-professional" data-aos="flip-left" data-aos-delay="200">
          <img src={`${process.env.PUBLIC_URL}/images/image1.jpg`} alt="Aaron Ibrahim" />
          <h4>Aaron Ibrahim</h4>
          <p className="description">
            Aaron is a seasoned carpenter with over 15 years of experience crafting custom furniture and renovating interiors with precision and creativity.
          </p>
        </div>
        <div className="featured-professional" data-aos="flip-left" data-aos-delay="400">
          <img src={`${process.env.PUBLIC_URL}/images/image2.jpg`} alt="Bobby Benneth" />
          <h4>Bobby Benneth</h4>
          <p className="description">
            Bobby is a licensed electrician specializing in residential and commercial electrical installations, offering safety and reliability.
          </p>
        </div>
        <div className="featured-professional" data-aos="flip-left" data-aos-delay="600">
          <img src={`${process.env.PUBLIC_URL}/images/image3.jpg`} alt="Andrew Tatum" />
          <h4>Andrew Tatum</h4>
          <p className="description">
            Andrew is a professional plumber renowned for his expertise in fixing complex plumbing issues and implementing eco-friendly water systems.
          </p>
        </div>
      </div>
    </div>
  );
};

export default FeaturedSection;
