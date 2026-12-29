import React, { useState } from "react";
import axios from "axios";

function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleSignup = async (e) => {
    e.preventDefault();
    setMessage("");
    try {
      await axios.post("https://zerodha-majorpro.onrender.com/signup", {
        name,
        email,
        password,
      });
      setMessage("Account created! Redirecting to dashboard...");
      setTimeout(() => {
        window.location.href = "https://zerodha-majorpro-1.onrender.com";
      }, 1000);
    } catch (err) {
      setMessage(
        err.response?.data?.message || "Signup failed. Check if backend is running."
      );
    }
  };

  return (
    <div className="container py-5" style={{ maxWidth: "440px" }}>
      <h2 className="mb-3">Open your account</h2>
      <p className="text-muted mb-4">
        Sign up once and access the live trading dashboard.
      </p>

      {message && <div className="alert alert-info py-2">{message}</div>}

      <form onSubmit={handleSignup}>
        <div className="mb-3">
          <label className="form-label">Full Name</label>
          <input
            type="text"
            className="form-control"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Email Address</label>
          <input
            type="email"
            className="form-control"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div className="mb-4">
          <label className="form-label">Password</label>
          <input
            type="password"
            className="form-control"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <button type="submit" className="btn btn-primary w-100">
          Sign up now
        </button>
      </form>
    </div>
  );
}

export default Signup;