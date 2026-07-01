import React from "react";
import HeroSection from "./HeroSection";
import ServicesSection from "./ServicesSection";
import CategoriesSection from "./CategoriesSection";
import FeaturedSection from "./FeaturedSection";
import TestimonialsSection from "./TestimonialsSection";
import ContactSection from "./ContactSection";
import StatsSection from "./StatsSection";
import HowItWorksSection from "./HowItWorksSection";
import Footer from "./Footer";

const Home = () => {
  return (
    <>
      <HeroSection />
      <div className="content-container">
        <StatsSection />
        <HowItWorksSection />
        <ServicesSection />
        <CategoriesSection />
        <FeaturedSection />
        <TestimonialsSection />
        <ContactSection />
      </div>
      <Footer />
    </>
  );
};

export default Home;
