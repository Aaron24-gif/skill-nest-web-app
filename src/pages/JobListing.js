import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ref, onValue } from "firebase/database";
import { db, auth } from "../firebase/firebase";
import "./JobListing.css";

const JobListing = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [userState, setUserState] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    // Fetch the user's state
    const fetchUserState = async () => {
      const currentUser = auth.currentUser;
      if (currentUser) {
        const userRef = ref(db, `users/${currentUser.uid}`);
        onValue(userRef, (snapshot) => {
          const data = snapshot.val();
          if (data?.state) {
            setUserState(data.state);
          }
        });
      }
    };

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
          } else {
            console.error("No jobs found!");
          }
          setLoading(false);
        },
        (error) => {
          console.error("Error fetching jobs:", error);
          setLoading(false);
        }
      );
    };

    fetchUserState();
    fetchJobs();
  }, []);

  const filteredJobs = jobs.filter((job) => job.state === userState);

  if (loading) {
    return <p>Loading jobs...</p>;
  }

  return (
    <div className="job-listing">
      <h2>Job Listings in Your State</h2>
      {filteredJobs.length === 0 ? (
        <p>No jobs available in your state.</p>
      ) : (
        <ul>
          {filteredJobs.map((job) => (
            <li key={job.id} onClick={() => navigate(`/jobs/${job.id}`)}>
              <h3>{job.title}</h3>
              <p>{job.description}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default JobListing;
