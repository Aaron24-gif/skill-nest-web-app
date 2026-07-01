import React, { useState, useEffect } from "react";
import { ref, onValue } from "firebase/database";
import { db, auth } from "../firebase/firebase";
import "./Dashboard.css";

const Dashboard = () => {
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [assignedJobs, setAssignedJobs] = useState([]);
  const [postedJobs, setPostedJobs] = useState([]);

  useEffect(() => {
    const currentUser = auth.currentUser;

    if (currentUser) {
      // Fetch user profile data
      const userRef = ref(db, `users/${currentUser.uid}`);
      onValue(userRef, (snapshot) => {
        if (snapshot.exists()) {
          setUserData(snapshot.val());
        } else {
          console.error("User data not found!");
        }
      });

      // Fetch assigned jobs for workers
      const assignedJobsRef = ref(db, `users/${currentUser.uid}/assignedJobs`);
      onValue(assignedJobsRef, (snapshot) => {
        if (snapshot.exists()) {
          setAssignedJobs(Object.values(snapshot.val()));
        }
      });

      // Fetch posted jobs for clients
      const postedJobsRef = ref(db, `jobs`);
      onValue(postedJobsRef, (snapshot) => {
        if (snapshot.exists()) {
          const jobs = Object.entries(snapshot.val()).filter(
            ([, job]) => job.postedBy === currentUser.uid
          );
          setPostedJobs(jobs.map(([id, job]) => ({ id, ...job })));
        }
      });

      setLoading(false);
    }
  }, []);

  if (loading) {
    return <p>Loading Dashboard...</p>;
  }

  if (!userData) {
    return <p>User data not found. Please contact support.</p>;
  }

  const { name, role } = userData;

  return (
    <div className="dashboard">
      <div className="profile-section">
        <h2>Welcome, {name || "User"}</h2>
        <p>Role: {role || "Unknown"}</p>
      </div>

      {role === "worker" && (
        <div className="assigned-jobs-section">
          <h3>Assigned Jobs</h3>
          {assignedJobs.length === 0 ? (
            <p>No jobs assigned yet.</p>
          ) : (
            <ul>
              {assignedJobs.map((job, index) => (
                <li key={index}>
                  <h4>{job.title}</h4>
                  <p>{job.description}</p>
                  <p>
                    <strong>Assigned By:</strong> {job.assignedBy || "Client"}
                  </p>
                  <p>
                    <strong>Status:</strong> {job.status || "Pending"}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      {role === "client" && (
        <div className="posted-jobs-section">
          <h3>My Posted Jobs</h3>
          {postedJobs.length === 0 ? (
            <p>You haven't posted any jobs yet.</p>
          ) : (
            <ul>
              {postedJobs.map((job) => (
                <li key={job.id}>
                  <h4>{job.title}</h4>
                  <p>{job.description}</p>
                  <p>
                    <strong>Status:</strong> {job.status || "Open"}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
