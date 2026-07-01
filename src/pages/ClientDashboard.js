import React, { useState, useEffect } from "react";
import { ref, onValue, update, push } from "firebase/database"; // Added push
import { auth, db } from "../firebase/firebase";
import { useNavigate } from "react-router-dom";
import "./ClientDashboard.css";

const ClientDashboard = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [rating, setRating] = useState(""); // For storing ratings
  const [selectedJob, setSelectedJob] = useState(null); // To track the job being rated
  const navigate = useNavigate();

  useEffect(() => {
    const fetchJobs = async () => {
      const jobsRef = ref(db, "jobs");
      onValue(jobsRef, (snapshot) => {
        if (snapshot.exists()) {
          const jobsArray = Object.entries(snapshot.val()).map(([key, value]) => ({
            id: key,
            ...value,
          }));
          setJobs(jobsArray);
        }
        setLoading(false);
      });
    };

    fetchJobs();
  }, []);

  // Mark a job as done
  const handleMarkAsDone = async (jobID) => {
    try {
      const jobRef = ref(db, `jobs/${jobID}`);
      await update(jobRef, { status: "Completed" });
      alert("Job marked as completed!");
    } catch (error) {
      console.error("Error marking job as done:", error);
      alert("Failed to mark job as completed. Please try again.");
    }
  };

  // Submit a rating
  const handleSubmitRating = async () => {
    if (!rating || !selectedJob) {
      alert("Please select a rating.");
      return;
    }

    try {
      const currentJob = jobs.find((job) => job.id === selectedJob);
      if (!currentJob) {
        alert("Job not found.");
        return;
      }

      const ratingsRef = ref(db, `ratings/${currentJob.assignedTo}`);
      await push(ratingsRef, {
        jobID: selectedJob,
        rating,
        givenBy: auth.currentUser.uid,
        timestamp: new Date().toISOString(),
      });

      alert("Rating submitted successfully!");
      setRating("");
      setSelectedJob(null);
    } catch (error) {
      console.error("Error submitting rating:", error);
      alert("Failed to submit rating. Please try again.");
    }
  };

  if (loading) {
    return <p>Loading jobs...</p>;
  }

  return (
    <div className="client-dashboard">
      <h2>Your Jobs</h2>
      <div className="jobs-list">
        {jobs.length === 0 ? (
          <p>No jobs available.</p>
        ) : (
          jobs.map((job) => (
            <div key={job.id} className="job-card">
              <h3>{job.title}</h3>
              <p>{job.description}</p>
              <p>
                <strong>Status:</strong> {job.status}
              </p>
              {job.assignedTo && (
                <button
                  className="chat-button"
                  onClick={() => navigate(`/messages/${job.id}`)}
                >
                  Chat with Worker
                </button>
              )}
              {job.status !== "Completed" && job.assignedTo && (
                <button
                  className="done-button"
                  onClick={() => handleMarkAsDone(job.id)}
                >
                  Mark as Done
                </button>
              )}
              {job.status === "Completed" && (
                <div className="rating-container">
                  <label htmlFor="rating">Rate the Worker:</label>
                  <select
                    id="rating"
                    value={rating}
                    onChange={(e) => {
                      setSelectedJob(job.id);
                      setRating(e.target.value);
                    }}
                  >
                    <option value="">Select Rating</option>
                    <option value="1">1 - Poor</option>
                    <option value="2">2 - Fair</option>
                    <option value="3">3 - Good</option>
                    <option value="4">4 - Very Good</option>
                    <option value="5">5 - Excellent</option>
                  </select>
                  <button
                    onClick={handleSubmitRating}
                    className="submit-rating-button"
                  >
                    Submit Rating
                  </button>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ClientDashboard;
