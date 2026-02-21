import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../api"; // backend API wrapper

import "./LoginPage.css";

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  // -------------------------------
  // LOGIN FUNCTION
  // -------------------------------
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Please enter email and password");
      return;
    }

    try {
      setLoading(true);

      // Backend login request
      const resp = await loginUser(email, password);

      if (resp.status !== "ok") {
        alert(resp.message || "Invalid credentials");
        setLoading(false);
        return;
      }

      // Save user info in browser
      localStorage.setItem("user", JSON.stringify(resp));

      // Redirect based on backend role
      if (resp.role === "admin") navigate("/admin");
      else if (resp.role === "teacher") navigate("/teacher");
      else navigate("/student");

    } catch (error) {
      console.error("Login error:", error);
      alert("Server error. Try again.");
    }

    setLoading(false);
  };

  return (
    <div className="login-container">
      <h1 className="title">EduInovate Login</h1>

      <form className="login-form" onSubmit={handleSubmit}>

        {/* EMAIL */}
        <label className="label">Email</label>
        <input
          type="email"
          className="input-field"
          placeholder="Enter email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        {/* PASSWORD */}
        <label className="label">Password</label>
        <input
          type="password"
          className="input-field"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {/* LOGIN BUTTON */}
        <button className="login-btn" type="submit" disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>
    </div>
  );
};

export default LoginPage;
