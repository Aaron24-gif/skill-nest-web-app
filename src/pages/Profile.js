import React, { useState, useEffect } from "react";
import { ref, onValue, update } from "firebase/database";
import { auth, db } from "../firebase/firebase";
import { useNavigate } from 'react-router-dom';
import "./FormStyles.css"; // Import global form styles

const Profile = () => {
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProfileData = async () => {
      setError("");
      setSuccess("");
      setLoading(true);
      try {
        const user = auth.currentUser;
        if (!user) {
          setError("No user is logged in.");
          setLoading(false);
          return;
        }

        const userRef = ref(db, `users/${user.uid}`);
        onValue(
          userRef,
          (snapshot) => {
            const data = snapshot.val();
            if (data) {
              setName(data.name || "");
              setRole(data.role || "");
            } else {
              setError("No profile data found.");
            }
            setLoading(false);
          },
          (error) => {
            console.error("Error fetching profile data:", error);
            setError("Failed to load profile data.");
            setLoading(false);
          }
        );
      } catch (err) {
        console.error("Error loading profile data:", err);
        setError("Failed to load profile data.");
        setLoading(false);
      }
    };

    fetchProfileData();
  }, []);

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    try {
      const user = auth.currentUser;
      if (!user) {
        setError("No user is logged in.");
        return;
      }

      if (!name || !role) {
        alert("Please fill in all fields.");
        return;
      }

      const userRef = ref(db, `users/${user.uid}`);
      await update(userRef, {
        name: name,
        role: role,
      });
      setSuccess("Profile updated successfully!");
    } catch (err) {
      console.error("Error updating profile:", err);
      setError("Failed to update profile. Please try again.");
    }
  };

  if (loading) {
    return <p>Loading profile data...</p>;
  }

  return (
    <div className="form-container">
      <h2>Your Profile</h2>
      {error && <p className="error-message">{error}</p>}
      {success && <p className="success-message">{success}</p>}
      <form onSubmit={handleUpdateProfile}>
        <div>
          <label>Name:</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>
        <div>
          <label>Role:</label>
          <select value={role} onChange={(e) => setRole(e.target.value)} required>
            <option value="">Select Role</option>
            <option value="client">Client</option>
            <option value="worker">Worker</option>
          </select>
        </div>
        <button type="submit">Update Profile</button>
      </form>
      <button onClick={() => navigate("/kyc-submission")}>Submit KYC</button>
    </div>
  );
};

export default Profile;
