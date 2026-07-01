import React from "react";
import Header from "./Header";
import Footer from "./Footer";

const ClientHome = () => {
  return (
    <>
      <Header />
      <main>
        <h1>Welcome to SkillNest, Client!</h1>
        <p>Browse jobs and find skilled workers easily.</p>
        <button>Post a Job</button>
      </main>
      <Footer />
    </>
  );
};

export default ClientHome;
