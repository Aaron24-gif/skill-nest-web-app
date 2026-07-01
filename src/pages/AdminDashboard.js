import React, { useState, useEffect } from "react";
import { ref, onValue, update } from "firebase/database";
import { db } from "../firebase/firebase";
import "./AdminDashboard.css";

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalJobs: "Loading...",
    totalUsers: "Loading...",
    totalRevenue: "Loading...",
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [jobs, setJobs] = useState([]); // All jobs data
  const [users, setUsers] = useState([]); // All users data
  const [selectedJob, setSelectedJob] = useState(null); // For job actions
  const [selectedUser, setSelectedUser] = useState(null); // For user actions

  // Fetch statistics, jobs, and users
  useEffect(() => {
    const fetchStats = () => {
      const statsRef = ref(db, "stats");
      onValue(
        statsRef,
        (snapshot) => {
          const data = snapshot.val();
          if (data) {
            setStats(data);
          } else {
            setStats({
              totalJobs: 0,
              totalUsers: 0,
              totalRevenue: 0,
            });
          }
          setLoading(false);
        },
        (error) => {
          console.error("Error fetching stats:", error);
          setError("Failed to load stats. Please check your connection.");
          setLoading(false);
        }
      );
    };

    const fetchJobs = () => {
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
            setJobs([]);
          }
        },
        (error) => {
          console.error("Error fetching jobs:", error);
        }
      );
    };

    const fetchUsers = () => {
      const usersRef = ref(db, "users");
      onValue(
        usersRef,
        (snapshot) => {
          if (snapshot.exists()) {
            const usersArray = Object.entries(snapshot.val()).map(([key, value]) => ({
              id: key,
              ...value,
            }));
            setUsers(usersArray);
          } else {
            setUsers([]);
          }
        },
        (error) => {
          console.error("Error fetching users:", error);
        }
      );
    };

    fetchStats();
    fetchJobs();
    fetchUsers();
  }, []);

  // KYC Approval
  const handleKYCApproval = (userID, status) => {
    const userRef = ref(db, `users/${userID}`);
    update(userRef, { kycVerified: status })
      .then(() => alert(`KYC ${status ? "approved" : "declined"} for user ${userID}`))
      .catch((error) => console.error("Error updating KYC status:", error));
  };

  // Job Management (Mark as Done)
  const handleJobCompletion = (jobID) => {
    const jobRef = ref(db, `jobs/${jobID}`);
    update(jobRef, { status: "Completed" })
      .then(() => alert(`Job ${jobID} marked as completed.`))
      .catch((error) => console.error("Error marking job as completed:", error));
  };

  if (loading) {
    return <p className="loading-message">Loading admin dashboard...</p>;
  }

  if (error) {
    return <p className="error-message">{error}</p>;
  }

  return (
    <div className="admin-dashboard">
      <h1>Admin Dashboard</h1>

      {/* Stats Section */}
      <div className="stats-container">
        <div className="stat-card">
          <h2>Total Jobs</h2>
          <p>{stats.totalJobs}</p>
        </div>
        <div className="stat-card">
          <h2>Total Users</h2>
          <p>{stats.totalUsers}</p>
        </div>
        <div className="stat-card">
          <h2>Total Revenue</h2>
          <p>${stats.totalRevenue}</p>
        </div>
      </div>

      {/* Jobs Dropdown */}
      <div className="dropdown-container">
        <h2>All Jobs</h2>
        {jobs.length === 0 ? (
          <p>No jobs found.</p>
        ) : (
          <>
            <select onChange={(e) => setSelectedJob(e.target.value)} value={selectedJob || ""}>
              <option value="" disabled>
                Select a job
              </option>
              {jobs.map((job) => (
                <option key={job.id} value={job.id}>
                  {job.title} ({job.status})
                </option>
              ))}
            </select>
            {selectedJob && (
              <button onClick={() => handleJobCompletion(selectedJob)}>Mark as Completed</button>
            )}
          </>
        )}
      </div>

      {/* Users Dropdown */}
      <div className="dropdown-container">
        <h2>All Users</h2>
        {users.length === 0 ? (
          <p>No users found.</p>
        ) : (
          <>
            <select onChange={(e) => setSelectedUser(e.target.value)} value={selectedUser || ""}>
              <option value="" disabled>
                Select a user
              </option>
              {users.map((user) => (
                <option key={user.id} value={user.id}>
                  {user.name || "Unnamed User"} ({user.role})
                </option>
              ))}
            </select>
            {selectedUser && (
              <>
                <button onClick={() => handleKYCApproval(selectedUser, true)}>Approve KYC</button>
                <button onClick={() => handleKYCApproval(selectedUser, false)}>Decline KYC</button>
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
