import React, { useState, useContext } from "react";
import { GeneralContext } from "./GeneralContext";

const Login = () => {
  const { login, signup } = useContext(GeneralContext);
  const [isSignup, setIsSignup] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      if (isSignup) {
        await signup({ name, email, password });
      } else {
        await login({ email, password });
      }
    } catch (err) {
      setError(err.response?.data?.message || "Server error — make sure backend is running on port 3002");
    }
  };

  return (
    <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100vh", background: "#f5f7fa" }}>
      <form
        onSubmit={handleSubmit}
        style={{ background: "#fff", padding: "32px", borderRadius: "8px", boxShadow: "0 8px 24px rgba(0,0,0,0.08)", width: "330px" }}
      >
        <h3 style={{ margin: "0 0 18px 0", textAlign: "center" }}>
          {isSignup ? "Create Kite Account" : "Login to Kite"}
        </h3>

        {error && <p style={{ color: "#df514c", fontSize: "12px", marginBottom: "12px" }}>{error}</p>}

        {isSignup && (
          <>
            <label style={{ fontSize: "12px", color: "#555" }}>Full Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              style={{ width: "100%", padding: "8px", margin: "6px 0 12px 0", border: "1px solid #ddd", borderRadius: "4px", boxSizing: "border-box" }}
            />
          </>
        )}

        <label style={{ fontSize: "12px", color: "#555" }}>Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={{ width: "100%", padding: "8px", margin: "6px 0 12px 0", border: "1px solid #ddd", borderRadius: "4px", boxSizing: "border-box" }}
        />

        <label style={{ fontSize: "12px", color: "#555" }}>Password</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={{ width: "100%", padding: "8px", margin: "6px 0 18px 0", border: "1px solid #ddd", borderRadius: "4px", boxSizing: "border-box" }}
        />

        <button
          type="submit"
          style={{ width: "100%", padding: "10px", background: "#ff5722", color: "#fff", border: "none", borderRadius: "4px", fontWeight: 600, cursor: "pointer" }}
        >
          {isSignup ? "Sign Up" : "Login"}
        </button>

        <p style={{ fontSize: "12px", textAlign: "center", marginTop: "14px", color: "#666" }}>
          {isSignup ? "Already have an account?" : "New user?"}{" "}
          <span
            onClick={() => { setIsSignup(!isSignup); setError(""); }}
            style={{ color: "#4184f3", cursor: "pointer", fontWeight: 500 }}
          >
            {isSignup ? "Login" : "Sign up"}
          </span>
        </p>
      </form>
    </div>
  );
};

export default Login;
