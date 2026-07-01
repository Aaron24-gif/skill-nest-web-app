import React from "react";
import Header from "./Header";
import Footer from "./Footer";

const WorkerHome = () => {
  return (
    <>
      <Header />
      <main>
        <h1>Welcome to SkillNest, Worker!</h1>
        <p>Explore job opportunities and grow your career.</p>
        <button>Find Jobs</button>
      </main>
      <Footer />
    </>
  );
};

export default WorkerHome;
