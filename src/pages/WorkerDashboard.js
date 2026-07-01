import React, { useState, useEffect } from "react";
import { ref, onValue, update } from "firebase/database";
import { auth, db } from "../firebase/firebase";
import { useNavigate } from "react-router-dom";
import "./WorkerDashboard.css";

const WorkerDashboard = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedJob, setSelectedJob] = useState(null); // For rating modal
  const [rating, setRating] = useState(0); // Rating value
  const [success, setSuccess] = useState("");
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

  const handleRateClient = async (jobID, clientID) => {
    try {
      const jobRef = ref(db, `jobs/${jobID}/ratings`);
      const clientRef = ref(db, `users/${clientID}/rating`);
      
      // Save rating to the job
      await update(jobRef, { workerRating: rating });

      // Update the client's average rating
      onValue(clientRef, (snapshot) => {
        const currentRating = snapshot.val() || { total: 0, count: 0 };
        const newTotal = currentRating.total + rating;
        const newCount = currentRating.count + 1;
        update(clientRef, { total: newTotal, count: newCount });
      });

      setSuccess("Rating submitted successfully!");
      setRating(0);
      setSelectedJob(null);
    } catch (error) {
      console.error("Error rating client:", error);
      alert("Failed to submit rating. Please try again.");
    }
  };

  if (loading) {
    return <p>Loading jobs...</p>;
  }

  return (
    <div className="worker-dashboard">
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
              <button
                className="chat-button"
                onClick={() => navigate(`/messages/${job.id}`)}
              >
                Chat with Client
              </button>
              {job.status === "Completed" && (
                <button
                  className="rate-button"
                  onClick={() => setSelectedJob(job)}
                >
                  Rate Client
                </button>
              )}
              {selectedJob === job.id && (
                <div className="rating-modal">
                  <div className="modal-content">
                    <h3>Rate the Client</h3>
                    <p>How would you rate your experience with this client?</p>
                    <div className="rating-input">
                      {[1, 2, 3, 4, 5].map((value) => (
                        <span
                          key={value}
                          className={`star ${value <= rating ? "selected" : ""}`}
                          onClick={() => setRating(value)}
                        >
                          ★
                        </span>
                      ))}
                    </div>
                    <button
                      onClick={() => handleRateClient(selectedJob.id, selectedJob.postedBy)}
                    >
                      Submit Rating
                    </button>
                    <button onClick={() => setSelectedJob(null)}>Cancel</button>
                  </div>
                </div>
              )}
            </div>
          ))
        )}
      </div>
      {success && <p className="success-message">{success}</p>}
    </div>
  );
};

export default WorkerDashboard;
