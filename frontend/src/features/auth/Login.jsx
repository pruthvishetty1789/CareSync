import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import doctorImage from "../../assets/doctor.jpg";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
  e.preventDefault();
  setError("");

  try {
    // Clear any old login data
    localStorage.clear();

    // Send login request
    const res = await axios.post("http://localhost:5000/api/auth/login", {
      email,
      password,
    });

    const { token, user } = res.data;

    // Save token, role, and full user object
    localStorage.setItem("token", token);
    localStorage.setItem("role", user.role);
    localStorage.setItem("user", JSON.stringify(user)); // ✅ store full user

    // Redirect based on backend role
    if (user.role === "doctor") navigate("/doctor");
    else if (user.role === "patient") navigate("/patient");
    else if (user.role === "lab") navigate("/lab");
    else navigate("/");
  } catch (err) {
    setError(err.response?.data?.message || "Login failed. Try again.");
  }
};


  const handleSignUpClick = () => {
    navigate("/register");
  };

  // Styles
  const pageStyle = {
    height: "100vh",
    width: "100vw",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5f7fa",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  };

  const cardStyle = {
    display: "flex",
    backgroundColor: "#fff",
    borderRadius: "10px",
    boxShadow: "0 4px 15px rgba(0, 0, 0, 0.2)",
    overflow: "hidden",
    width: "800px",
    height: "500px",
  };

  const leftStyle = {
    flex: 1,
    padding: "2rem",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
  };

  const rightStyle = {
    flex: 1,
    backgroundImage: `url(${doctorImage})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
  };

  const titleStyle = {
    fontSize: "1.5rem",
    fontWeight: "600",
    marginBottom: "0.5rem",
  };

  const subtitleStyle = {
    fontSize: "0.9rem",
    color: "#666",
    marginBottom: "1.5rem",
  };

  const inputStyle = {
    width: "100%",
    padding: "10px",
    margin: "8px 0",
    borderRadius: "5px",
    border: "1px solid #ccc",
    fontSize: "14px",
  };

  const buttonContainerStyle = {
    display: "flex",
    gap: "10px",
    marginTop: "10px",
  };

  const buttonStyle = {
    flex: 1,
    padding: "10px",
    backgroundColor: "#2575fc",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    fontSize: "16px",
  };

  const signUpButtonStyle = {
    ...buttonStyle,
    backgroundColor: "#4caf50",
  };

  return (
    <div style={pageStyle}>
      <div style={cardStyle}>
        {/* Left side: form */}
        <div style={leftStyle}>
          <h2 style={titleStyle}>Welcome to HealthConnect</h2>
          <p style={subtitleStyle}>Login to access your dashboard</p>

          {error && <p style={{ color: "red" }}>{error}</p>}

          <form onSubmit={handleLogin}>
            <input
              type="email"
              placeholder="Email"
              style={inputStyle}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <input
              type="password"
              placeholder="Password"
              style={inputStyle}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <div style={buttonContainerStyle}>
              <button type="submit" style={buttonStyle}>
                Login
              </button>
              <button
                type="button"
                style={signUpButtonStyle}
                onClick={handleSignUpClick}
              >
                Sign Up
              </button>
            </div>
          </form>
        </div>

        {/* Right side: image */}
        <div style={rightStyle}></div>
      </div>
    </div>
  );
}

export default Login;
