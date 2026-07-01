import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ref, onValue } from "firebase/database";
import { db } from "../firebase/firebase"; // Import your Firebase database
import "./Marketplace.css";

const Marketplace = () => {
  const [jobs, setJobs] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredJobs, setFilteredJobs] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchJobs = async () => {
      const jobsRef = ref(db, "jobs");
      onValue(
        jobsRef,
        (snapshot) => {
          if (snapshot.exists()) {
            const jobsArray = Object.entries(snapshot.val()).map(([key, value]) => ({
              id: key,
              ...value,
            }));
            setJobs(jobsArray);
            setFilteredJobs(jobsArray);
          } else {
            console.error("No jobs found!");
          }
        },
        (error) => {
          console.error("Error fetching jobs:", error);
        }
      );
    };

    fetchJobs();
  }, []);

  // Handle search query
  const handleSearch = (e) => {
    const query = e.target.value.toLowerCase();
    setSearchQuery(query);
    setFilteredJobs(
      jobs.filter(
        (job) =>
          job.title.toLowerCase().includes(query) ||
          job.description.toLowerCase().includes(query) ||
          (job.category && job.category.toLowerCase().includes(query))
      )
    );
  };

  return (
    <div className="marketplace-container">
      {/* Hero Banner Section */}
      <section className="hero-banner">
        <h1>Welcome to the SkillNest Marketplace</h1>
        <p>Find top-notch professionals for any hand trade or service.</p>
        <button className="cta-button" onClick={() => navigate("/post-job")}>
          Post a Job
        </button>
        <button className="cta-button" onClick={() => navigate("/offer-service")}>
          Offer a Service
        </button>
      </section>

      {/* Search and Filter Section */}
      <section className="search-filter">
        <input
          type="text"
          className="search-bar"
          placeholder="Search for services or trades..."
          value={searchQuery}
          onChange={handleSearch}
        />
      </section>

      {/* Job Listings */}
      <section className="job-listing">
        <h2>Available Jobs</h2>
        <div className="job-grid">
          {filteredJobs.length === 0 ? (
            <p>No jobs match your search criteria.</p>
          ) : (
            filteredJobs.map((job) => (
              <div key={job.id} className="job-card">
                <h3>{job.title}</h3>
                <p>{job.description}</p>
                <button
                  className="view-btn"
                  onClick={() => navigate(`/jobs/${job.id}`)}
                >
                  View Details
                </button>
              </div>
            ))
          )}
        </div>
      </section>

      {/* Dynamic Stats Section */}
      <section className="dynamic-stats">
        <div>
          <h3>{jobs.length}+</h3>
          <p>Jobs Posted</p>
        </div>
        <div>
          <h3>300+</h3>
          <p>Users Registered</p>
        </div>
        <div>
          <h3>80+</h3>
          <p>Projects Completed</p>
        </div>
      </section>
    </div>
  );
};

export default Marketplace;
