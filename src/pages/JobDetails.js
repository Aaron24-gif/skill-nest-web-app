import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ref, onValue, update, push } from "firebase/database";
import { db, auth } from "../firebase/firebase";
import "./JobDetails.css";

const JobDetails = () => {
  const { jobID } = useParams();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  const [bids, setBids] = useState([]);
  const [role, setRole] = useState("");
  const [bidAmount, setBidAmount] = useState("");
  const [error, setError] = useState("");

  // Fetch job and user data
  useEffect(() => {
    const jobRef = ref(db, `jobs/${jobID}`);
    onValue(jobRef, (snapshot) => {
      if (snapshot.exists()) {
        setJob(snapshot.val());
      } else {
        setError("Job not found.");
      }
    });

    const userRef = ref(db, `users/${auth.currentUser?.uid}`);
    onValue(userRef, (snapshot) => {
      if (snapshot.exists()) {
        setRole(snapshot.val().role);
      }
    });

    const bidsRef = ref(db, `jobs/${jobID}/bids`);
    onValue(bidsRef, (snapshot) => {
      if (snapshot.exists()) {
        const bidArray = Object.entries(snapshot.val()).map(([key, value]) => ({
          id: key,
          ...value,
        }));
        setBids(bidArray);
      }
    });
  }, [jobID]);

  // Place a bid
  const handlePlaceBid = () => {
    if (!bidAmount || isNaN(bidAmount) || parseFloat(bidAmount) <= 0) {
      setError("Please enter a valid bid amount.");
      return;
    }

    if (!auth.currentUser) {
      setError("You must be logged in to place a bid.");
      return;
    }

    const bidsRef = ref(db, `jobs/${jobID}/bids`);
    push(bidsRef, {
      name: auth.currentUser.displayName || "Anonymous",
      bidAmount: parseFloat(bidAmount),
      userID: auth.currentUser.uid,
      date: new Date().toISOString(),
    })
      .then(() => {
        setBidAmount("");
        setError("");
        alert("Bid placed successfully!");
      })
      .catch((err) => {
        console.error("Error placing bid:", err);
        setError("Failed to place bid. Please try again.");
      });
  };

  // Assign job to a worker
  const handleAssignJob = (workerID, workerName) => {
    const jobRef = ref(db, `jobs/${jobID}`);
    const workerJobsRef = ref(db, `users/${workerID}/assignedJobs`);
    const clientJobsRef = ref(db, `users/${auth.currentUser?.uid}/assignedJobs`);
    const workerNotificationsRef = ref(db, `users/${workerID}/notifications`);

    console.log("Accessing paths for assigning job:", {
      jobPath: `jobs/${jobID}`,
      workerJobsPath: `users/${workerID}/assignedJobs`,
      clientJobsPath: `users/${auth.currentUser?.uid}/assignedJobs`,
      notificationsPath: `users/${workerID}/notifications`,
    });

    update(jobRef, { assignedTo: workerID, status: "Assigned" })
      .then(() => {
        // Add job to the worker's assigned jobs
        push(workerJobsRef, { ...job, assignedBy: auth.currentUser?.uid });
        // Add job to the client's assigned jobs
        push(clientJobsRef, { ...job, assignedTo: workerID });
        // Notify the worker
        push(workerNotificationsRef, {
          message: `You have been assigned the job "${job.title}".`,
          jobID,
          timestamp: new Date().toISOString(),
          read: false,
        });

        alert(`Job successfully assigned to ${workerName}`);
      })
      .catch((err) => {
        console.error("Error assigning job:", err);
        setError("Failed to assign job. Please try again.");
      });
  };

  if (error) {
    return <p>{error}</p>;
  }

  if (!job) {
    return <p>Loading job details...</p>;
  }

  return (
    <div className="job-details">
      {/* Back Button */}
      <button onClick={() => navigate(-1)} className="back-button">
        Back
      </button>

      <h2>{job.title}</h2>
      <p>{job.description}</p>
      <p>
        <strong>Category:</strong> {job.category}
      </p>
      <p>
        <strong>Posted on:</strong> {job.date}
      </p>

      {role === "worker" && (
        <div className="bid-section">
          <h3>Place a Bid</h3>
          <input
            type="number"
            placeholder="Enter bid amount"
            value={bidAmount}
            onChange={(e) => setBidAmount(e.target.value)}
          />
          <button onClick={handlePlaceBid}>Submit Bid</button>
        </div>
      )}

      {role === "client" && (
        <div className="bids-section">
          <h3>Bids</h3>
          {bids.length === 0 ? (
            <p>No bids yet.</p>
          ) : (
            <ul>
              {bids.map((bid) => (
                <li key={bid.id}>
                  <p>
                    <strong>{bid.name}:</strong> ${bid.bidAmount}
                  </p>
                  <p>
                    <small>{bid.date}</small>
                  </p>
                  <button onClick={() => handleAssignJob(bid.userID, bid.name)}>
                    Assign Job
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      {role === "client" && job.assignedTo && (
        <button onClick={() => navigate(`/messages/${jobID}`)}>
          Message Worker
        </button>
      )}
    </div>
  );
};

export default JobDetails;
