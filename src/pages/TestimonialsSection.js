import React from "react";
import "./TestimonialsSection.css";

const TestimonialsSection = () => {
  return (
    <section className="testimonials-section">
      <h2 className="testimonials-title">What Our Users Say</h2>
      <div className="testimonials-container">
        <div className="testimonial">
          <p>"Skill Nest helped me find the perfect carpenter for my project."</p>
          <span>- John wickson</span>
        </div>
        <div className="testimonial">
          <p>"I love how easy it is to connect with skilled professionals."</p>
          <span>- Jacob Jonah</span>
        </div>
        <div className="testimonial">
          <p>"Highly recommend this platform for any trade services."</p>
          <span>- Saek Hwong</span>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
