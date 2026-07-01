import React, { useState } from "react";

const Contact = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [nameError, setNameError] = useState(false);
  const [emailError, setEmailError] = useState(false);
  const [messageError, setMessageError] = useState(false);

  const handleContact = (e) => {
    e.preventDefault();
    setError("");

    // Validate Name
    if (!name) {
      setNameError(true);
      setError("Name cannot be empty.");
      return;
    } else {
      setNameError(false);
    }

    // Validate Email
    if (!email || !/\S+@\S+\.\S+/.test(email)) {
      setEmailError(true);
      setError("Please enter a valid email.");
      return;
    } else {
      setEmailError(false);
    }

    // Validate Message
    if (!message) {
      setMessageError(true);
      setError("Message cannot be empty.");
      return;
    } else {
      setMessageError(false);
    }

    alert("Thank you for contacting us!");
  };

  return (
    <div style={{ maxWidth: "400px", margin: "50px auto", padding: "20px", background: "#fff", borderRadius: "8px" }}>
      <h2>Contact Us</h2>
      <form onSubmit={handleContact}>
        <div style={{ marginBottom: "15px" }}>
          <label>Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={{
              width: "100%",
              padding: "8px",
              marginTop: "5px",
              border: nameError ? "1px solid red" : "1px solid #ccc",
            }}
          />
        </div>
        <div style={{ marginBottom: "15px" }}>
          <label>Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{
              width: "100%",
              padding: "8px",
              marginTop: "5px",
              border: emailError ? "1px solid red" : "1px solid #ccc",
            }}
          />
        </div>
        <div style={{ marginBottom: "15px" }}>
          <label>Message</label>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows="4"
            style={{
              width: "100%",
              padding: "8px",
              marginTop: "5px",
              border: messageError ? "1px solid red" : "1px solid #ccc",
            }}
          />
        </div>
        <button type="submit" style={{ padding: "10px 20px", background: "#007bff", color: "#fff", border: "none", borderRadius: "4px" }}>
          Send Message
        </button>
      </form>
      {error && <p style={{ color: "red", marginTop: "10px" }}>{error}</p>}
    </div>
  );
};

export default Contact;
