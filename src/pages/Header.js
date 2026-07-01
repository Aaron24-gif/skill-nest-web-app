import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { auth, db } from "../firebase/firebase";
import { ref, onValue } from "firebase/database";
import "./Header.css";

const Header = () => {
  const [role, setRole] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUserRole = async () => {
      const currentUser = auth.currentUser;
      if (currentUser) {
        const userRef = ref(db, `users/${currentUser.uid}`);
        onValue(userRef, (snapshot) => {
          const data = snapshot.val();
          if (data?.role) {
            setRole(data.role);
          }
        });
      }
    };

    fetchUserRole();
  }, []);

  const handleLogout = () => {
    auth.signOut().then(() => {
      navigate("/login");
    });
  };

  return (
    <header className="header">
      <div className="logo">
        <Link to="/">SkillNest</Link>
      </div>
      <nav className="nav-links">
        <Link to="/marketplace">Marketplace</Link> {/* Replaced Services with Marketplace */}
        <Link to="/contact">Contact</Link>
        <Link to="/profile">Profile</Link>
        {role === "worker" && (
          <button
            className="dashboard-btn"
            onClick={() => navigate("/worker-dashboard")}
          >
            Worker Dashboard
          </button>
        )}
        {role === "client" && (
          <button
            className="dashboard-btn"
            onClick={() => navigate("/client-dashboard")}
          >
            Client Dashboard
          </button>
        )}
        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </nav>
    </header>
  );
};

export default Header;
