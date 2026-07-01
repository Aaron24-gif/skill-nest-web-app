import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ref, onValue, push, update } from "firebase/database";
import { db, auth } from "../firebase/firebase";
import "./Messages.css";

const Messages = () => {
  const { jobID } = useParams();
  const navigate = useNavigate();
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [showRatingModal, setShowRatingModal] = useState(false); // Modal state
  const [rating, setRating] = useState(0); // Rating value
  const [feedback, setFeedback] = useState(""); // Feedback comment
  const [jobStatus, setJobStatus] = useState(""); // Track job status

  useEffect(() => {
    if (!jobID) {
      setError("Invalid job ID.");
      setLoading(false);
      return;
    }

    const messagesRef = ref(db, `messages/${jobID}`);
    const jobRef = ref(db, `jobs/${jobID}`);

    // Fetch messages
    onValue(
      messagesRef,
      (snapshot) => {
        setLoading(false);
        if (snapshot.exists()) {
          const messagesData = Object.entries(snapshot.val()).map(([key, value]) => ({
            id: key,
            ...value,
          }));
          setMessages(messagesData);
        } else {
          setMessages([]);
        }
      },
      (error) => {
        console.error("Error loading messages:", error);
        setError("Failed to load messages. Please try again.");
        setLoading(false);
      }
    );

    // Fetch job status
    onValue(
      jobRef,
      (snapshot) => {
        if (snapshot.exists()) {
          setJobStatus(snapshot.val().status);
        }
      },
      (error) => {
        console.error("Error fetching job status:", error);
      }
    );
  }, [jobID]);

  const handleSendMessage = () => {
    if (!newMessage.trim()) {
      setError("Message cannot be empty.");
      return;
    }

    const currentUser = auth.currentUser;
    if (!currentUser) {
      setError("You must be logged in to send a message.");
      return;
    }

    const messagesRef = ref(db, `messages/${jobID}`);
    push(messagesRef, {
      senderID: currentUser.uid,
      senderName: currentUser.displayName || "Anonymous",
      content: newMessage.trim(),
      timestamp: new Date().toISOString(),
    })
      .then(() => {
        setNewMessage("");
        setError("");
      })
      .catch((err) => {
        console.error("Error sending message:", err);
        setError("Failed to send message. Please try again.");
      });
  };

  const handleSubmitRating = async () => {
    if (rating < 1 || rating > 5) {
      alert("Please select a valid rating between 1 and 5.");
      return;
    }

    try {
      const currentUser = auth.currentUser;
      if (!currentUser) {
        throw new Error("You must be logged in to rate.");
      }

      const jobRef = ref(db, `jobs/${jobID}`);
      const ratingKey = currentUser.uid === jobStatus.assignedTo ? "workerRating" : "clientRating";
      const feedbackKey = currentUser.uid === jobStatus.assignedTo ? "workerFeedback" : "clientFeedback";

      await update(jobRef, {
        [ratingKey]: rating,
        [feedbackKey]: feedback,
      });

      alert("Rating submitted successfully!");
      setShowRatingModal(false);
    } catch (error) {
      console.error("Error submitting rating:", error);
      alert("Failed to submit rating. Please try again.");
    }
  };

  if (loading) {
    return <p>Loading messages...</p>;
  }

  return (
    <div className="messages-container">
      <button className="back-button" onClick={() => navigate(-1)}>
        Back
      </button>
      <h2>Messages</h2>
      {error && <p className="error">{error}</p>}
      <div className="messages-list">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`message ${message.senderID === auth.currentUser?.uid ? "sent" : "received"}`}
          >
            <p>
              <strong>{message.senderName}</strong>: {message.content}
            </p>
            <small>{new Date(message.timestamp).toLocaleString()}</small>
          </div>
        ))}
      </div>
      <div className="message-input">
        <input
          type="text"
          placeholder="Type a message..."
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
        />
        <button onClick={handleSendMessage}>Send</button>
      </div>

      {/* Show rating modal only when the job is completed */}
      {jobStatus === "Completed" && (
        <button className="rate-button" onClick={() => setShowRatingModal(true)}>
          Rate
        </button>
      )}

      {showRatingModal && (
        <div className="rating-modal">
          <h2>Rate the Job</h2>
          <label>
            Rating (1-5):
            <input
              type="number"
              min="1"
              max="5"
              value={rating}
              onChange={(e) => setRating(e.target.value)}
            />
          </label>
          <label>
            Feedback:
            <textarea
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
            ></textarea>
          </label>
          <button onClick={handleSubmitRating}>Submit Rating</button>
          <button onClick={() => setShowRatingModal(false)}>Cancel</button>
        </div>
      )}
    </div>
  );
};

export default Messages;
