import React from "react";
import "./CTASection.css";

const CTASection = () => {
  return (
    <section className="cta-section">
      <div className="cta-container">
        <h2>Join Skill Nest Today!</h2>
        <p>Find skilled professionals or showcase your talents. Start your journey with Skill Nest now!</p>
        <div className="cta-buttons">
          <button className="cta-button post-job">Post a Job</button>
          <button className="cta-button sign-up">Sign Up to Work</button>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
