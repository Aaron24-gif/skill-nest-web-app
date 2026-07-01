import React, { useState, useEffect } from "react";
import { ref, onValue, update } from "firebase/database";
import { auth, db } from "../firebase/firebase";
import "./Ratings.css";

const Ratings = ({ jobID }) => {
  const [rating, setRating] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Fetch existing rating (if any) for the job
  useEffect(() => {
    const ratingsRef = ref(db, `jobs/${jobID}/rating`);
    onValue(
      ratingsRef,
      (snapshot) => {
        if (snapshot.exists()) {
          setRating(snapshot.val());
        }
        setLoading(false);
      },
      (error) => {
        console.error("Error fetching rating:", error);
        setError("Failed to load rating. Please try again.");
        setLoading(false);
      }
    );
  }, [jobID]);

  // Handle rating submission
  const handleRating = async (newRating) => {
    setError("");
    setSuccess("");
    try {
      const currentUser = auth.currentUser;
      if (!currentUser) {
        throw new Error("You must be logged in to rate.");
      }

      const jobRef = ref(db, `jobs/${jobID}`);
      await update(jobRef, { rating: newRating });
      setRating(newRating);
      setSuccess("Rating submitted successfully!");
    } catch (err) {
      console.error("Error submitting rating:", err);
      setError("Failed to submit rating. Please try again.");
    }
  };

  if (loading) {
    return <p>Loading rating...</p>;
  }

  return (
    <div className="rating-container">
      <h3>Rate this Job</h3>
      {error && <p className="error-message">{error}</p>}
      {success && <p className="success-message">{success}</p>}
      <div className="rating-buttons">
        {[1, 2, 3, 4, 5].map((value) => (
          <button
            key={value}
            className={`rating-button ${rating === value ? "selected" : ""}`}
            onClick={() => handleRating(value)}
          >
            {value} ⭐
          </button>
        ))}
      </div>
    </div>
  );
};

export default Ratings;
