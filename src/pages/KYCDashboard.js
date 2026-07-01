import React, { useState, useEffect } from "react";
import { ref, onValue, update } from "firebase/database";
import { db, auth } from "../firebase/firebase";
import "./KYCDashboard.css";

const KYCDashboard = () => {
  const [kycSubmissions, setKYCSubmissions] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchKYCSubmissions = async () => {
      const currentUser = auth.currentUser;
      if (!currentUser) {
        setError("You must be logged in to access this page.");
        return;
      }

      const kycRef = ref(db, "kyc-submissions");
      onValue(
        kycRef,
        (snapshot) => {
          const data = snapshot.val();
          if (data) {
            const formattedData = Object.entries(data).map(([key, value]) => ({
              id: key,
              ...value,
            }));
            setKYCSubmissions(formattedData);
          } else {
            setKYCSubmissions([]);
          }
        },
        (error) => {
          console.error("Error fetching KYC submissions:", error);
          setError("Failed to fetch KYC submissions.");
        }
      );
    };

    fetchKYCSubmissions();
  }, []);

  const handleUpdateStatus = async (submissionID, newStatus) => {
    try {
      const submissionRef = ref(db, `kyc-submissions/${submissionID}`);
      await update(submissionRef, { status: newStatus });
      alert("KYC status updated successfully.");
    } catch (err) {
      console.error("Error updating KYC status:", err);
      alert("Failed to update KYC status. Please try again.");
    }
  };

  return (
    <div className="kyc-dashboard">
      <h2>KYC Submissions</h2>
      {error && <p className="error">{error}</p>}
      <div className="kyc-list">
        {kycSubmissions.length === 0 ? (
          <p>No KYC submissions found.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Full Name</th>
                <th>ID Number</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {kycSubmissions.map((submission) => (
                <tr key={submission.id}>
                  <td>{submission.fullName}</td>
                  <td>{submission.idNumber}</td>
                  <td>{submission.status}</td>
                  <td>
                    <button onClick={() => handleUpdateStatus(submission.id, "Approved")}>
                      Approve
                    </button>
                    <button onClick={() => handleUpdateStatus(submission.id, "Rejected")}>
                      Reject
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default KYCDashboard;
