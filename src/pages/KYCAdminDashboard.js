import React, { useState, useEffect } from "react";
import { ref, onValue, update } from "firebase/database";
import { db } from "../firebase/firebase";
import "./KYCAdminDashboard.css";

const KYCAdminDashboard = () => {
  const [kycSubmissions, setKycSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const kycRef = ref(db, "kyc-submissions");
    onValue(
      kycRef,
      (snapshot) => {
        if (snapshot.exists()) {
          const data = Object.entries(snapshot.val()).map(([key, value]) => ({
            uid: key,
            ...value,
          }));
          setKycSubmissions(data);
        } else {
          setKycSubmissions([]);
        }
        setLoading(false);
      },
      (error) => {
        console.error("Error fetching KYC submissions:", error);
        setError("Failed to load KYC submissions.");
        setLoading(false);
      }
    );
  }, []);

  const handleUpdateKYCStatus = (uid, status) => {
    const kycRef = ref(db, `kyc-submissions/${uid}`);
    update(kycRef, { status })
      .then(() => {
        alert(`KYC ${status.toLowerCase()} successfully!`);
      })
      .catch((err) => {
        console.error(`Error updating KYC status to ${status}:`, err);
        setError(`Failed to update KYC status. Please try again.`);
      });
  };

  if (loading) {
    return <p>Loading KYC submissions...</p>;
  }

  if (error) {
    return <p className="error">{error}</p>;
  }

  return (
    <div className="kyc-admin-dashboard">
      <h2>KYC Admin Dashboard</h2>
      {kycSubmissions.length === 0 ? (
        <p>No KYC submissions found.</p>
      ) : (
        <table className="kyc-table">
          <thead>
            <tr>
              <th>User ID</th>
              <th>ID Number</th>
              <th>Document</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {kycSubmissions.map((submission) => (
              <tr key={submission.uid}>
                <td>{submission.uid}</td>
                <td>{submission.idNumber}</td>
                <td>
                  <a href={submission.documentURL} target="_blank" rel="noopener noreferrer">
                    View Document
                  </a>
                </td>
                <td>{submission.status}</td>
                <td>
                  {submission.status === "Pending" && (
                    <>
                      <button
                        className="approve-btn"
                        onClick={() => handleUpdateKYCStatus(submission.uid, "Approved")}
                      >
                        Approve
                      </button>
                      <button
                        className="reject-btn"
                        onClick={() => handleUpdateKYCStatus(submission.uid, "Rejected")}
                      >
                        Reject
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default KYCAdminDashboard;
