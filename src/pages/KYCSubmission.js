import React, { useState } from "react";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { db, auth, storage } from "../firebase/firebase";
import { ref as dbRef, push } from "firebase/database";
import "./KYCSubmission.css";

const KYCSubmission = () => {
  const [fullName, setFullName] = useState("");
  const [idNumber, setIdNumber] = useState("");
  const [file, setFile] = useState(null);
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("");
    setError("");
    setLoading(true);

    if (!auth.currentUser) {
      setError("You must be logged in to submit your KYC.");
      setLoading(false);
      return;
    }

    if (!fullName || !idNumber || !file) {
      setError("Please fill out all fields and upload a file.");
      setLoading(false);
      return;
    }

    try {
      const userId = auth.currentUser.uid;
      console.log("User ID:", userId);

      const fileRef = ref(storage, `kyc/${userId}/${file.name}`);
      console.log("File reference path:", `kyc/${userId}/${file.name}`);

      // Upload file to Firebase Storage
      await uploadBytes(fileRef, file);
      console.log("File uploaded successfully.");

      const fileURL = await getDownloadURL(fileRef);
      console.log("File URL:", fileURL);

      // Save KYC details to Realtime Database
      const kycRef = dbRef(db, `kyc/${userId}`);
      console.log("Database path:", `kyc/${userId}`);

      await push(kycRef, {
        fullName,
        idNumber,
        fileURL,
        submittedAt: new Date().toISOString(),
        status: "Pending",
      });

      console.log("KYC details saved successfully.");
      setStatus("KYC submission successful! Your submission is under review.");
      setFullName("");
      setIdNumber("");
      setFile(null);
    } catch (err) {
      console.error("Error submitting KYC:", err);
      setError("Failed to submit KYC. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="kyc-container">
      <h2>KYC Submission</h2>
      {error && <p className="error">{error}</p>}
      {status && <p className="status">{status}</p>}
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="fullName">Full Name:</label>
          <input
            type="text"
            id="fullName"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="idNumber">ID Number:</label>
          <input
            type="text"
            id="idNumber"
            value={idNumber}
            onChange={(e) => setIdNumber(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="file">Upload ID Document:</label>
          <input
            type="file"
            id="file"
            onChange={(e) => setFile(e.target.files[0])}
            accept="image/*,application/pdf"
            required
          />
        </div>
        <button type="submit" disabled={loading}>
          {loading ? "Submitting..." : "Submit"}
        </button>
      </form>
    </div>
  );
};

export default KYCSubmission;
