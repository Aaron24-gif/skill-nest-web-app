import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { ref, push } from "firebase/database";
import { db, auth } from "../firebase/firebase";
import "./Rate.css";

const Rate = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const type = queryParams.get("type"); // 'worker' or 'client'
  const jobID = location.pathname.split("/")[2]; // Extract job ID
  const [rating, setRating] = useState(0);
  const [review, setReview] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmitRating = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (rating === 0) {
      setError("Please select a rating.");
      return;
    }

    try {
      const currentUser = auth.currentUser;
      if (!currentUser) {
        setError("You must be logged in to submit a rating.");
        return;
      }

      const ratingRef = ref(db, `ratings/${jobID}`);
      await push(ratingRef, {
        type, // 'worker' or 'client'
        userID: currentUser.uid,
        rating,
        review,
        timestamp: new Date().toISOString(),
      });

      setSuccess("Rating submitted successfully!");
      setTimeout(() => navigate("/"), 2000); // Redirect after success
    } catch (err) {
      console.error("Error submitting rating:", err);
      setError("Failed to submit rating. Please try again.");
    }
  };

  return (
    <div className="rate-container">
      <h2>Rate {type === "worker" ? "Worker" : "Client"}</h2>
      {error && <p className="error">{error}</p>}
      {success && <p className="success">{success}</p>}
      <form onSubmit={handleSubmitRating}>
        <div className="rating-stars">
          {[1, 2, 3, 4, 5].map((star) => (
            <span
              key={star}
              className={`star ${star <= rating ? "selected" : ""}`}
              onClick={() => setRating(star)}
            >
              ★
            </span>
          ))}
        </div>
        <textarea
          placeholder="Leave a review (optional)"
          value={review}
          onChange={(e) => setReview(e.target.value)}
        ></textarea>
        <button type="submit" className="submit-rating">
          Submit Rating
        </button>
      </form>
    </div>
  );
};

export default Rate;
