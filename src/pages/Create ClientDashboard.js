import React, { useState, useEffect } from "react";
import { ref, onValue } from "firebase/database";
import { db, auth } from "../firebase/firebase";
import "./ClientDashboard.css";

const ClientDashboard = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchClientJobs = async () => {
      const currentUser = auth.currentUser;
      if (currentUser) {
        const jobsRef = ref(db, "jobs");
        onValue(jobsRef, (snapshot) => {
          const allJobs = snapshot.val();
          const clientJobs = allJobs
            ? Object.entries(allJobs)
                .filter(([key, value]) => value.postedBy === currentUser.uid)
                .map(([key, value]) => ({ id: key, ...value }))
            : [];
          setJobs(clientJobs);
          setLoading(false);
        });
      }
    };

    fetchClientJobs();
  }, []);

  if (loading) {
    return <p>Loading your posted jobs...</p>;
  }

  return (
    <div className="client-dashboard">
      <h2>Your Posted Jobs</h2>
      {jobs.length === 0 ? (
        <p>You have not posted any jobs yet.</p>
      ) : (
        <div className="job-list">
          {jobs.map((job) => (
            <div key={job.id} className="job-card">
              <h3>{job.title}</h3>
              <p>{job.description}</p>
              <p>Status: {job.status}</p>
              {job.assignedTo ? (
                <p>Assigned to: {job.assignedTo}</p>
              ) : (
                <p>Not yet assigned.</p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ClientDashboard;
