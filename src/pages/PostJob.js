import React, { useState } from "react";
import { ref, push, runTransaction } from "firebase/database"; // Use runTransaction for stats update
import { db, auth } from "../firebase/firebase";
import { useNavigate } from "react-router-dom";
import "./PostJob.css";

const PostJob = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  const handlePostJob = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    try {
      const currentUser = auth.currentUser;
      if (!currentUser) {
        throw new Error("You must be logged in to post a job.");
      }

      // Push the job to the database
      const jobsRef = ref(db, "jobs");
      await push(jobsRef, {
        title,
        description,
        postedBy: currentUser.uid,
        createdAt: new Date().toISOString(),
        status: "Open",
        applications: {},
      });

      setSuccess("Job posted successfully!");
      setTitle("");
      setDescription("");

      // Increment the totalJobs in the stats node
      const statsRef = ref(db, "stats/totalJobs");
      await runTransaction(statsRef, (currentValue) => {
        return (currentValue || 0) + 1; // Increment total jobs or set to 1 if null
      });
    } catch (err) {
      console.error("Error posting job or updating stats:", err);
      setError("Failed to post job. Please try again.");
    }
  };

  return (
    <div className="post-job-container">
      <button onClick={() => navigate("/")} className="back-button">
        Back to Home
      </button>
      <div className="post-job-content">
        <h2>Post a Job</h2>
        <form onSubmit={handlePostJob} className="post-job-form">
          <div className="form-group">
            <label htmlFor="job-title">Job Title:</label>
            <input
              type="text"
              id="job-title"
              placeholder="Enter the job title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="job-description">Job Description:</label>
            <textarea
              id="job-description"
              placeholder="Describe the job details"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            ></textarea>
          </div>
          <button type="submit" className="submit-button">
            Post Job
          </button>
        </form>
        {error && <div className="notification error">{error}</div>}
        {success && <div className="notification success">{success}</div>}
      </div>
    </div>
  );
};

export default PostJob;
