import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import doctorImage from "../../assets/doctor.jpg";
import axios from "axios";

function Register() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: "",
    age: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "",
  });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    try {
      await axios.post("http://localhost:5000/api/auth/register", {
        name: formData.fullName,
        age: formData.role === "patient" ? formData.age : undefined,
        email: formData.email,
        password: formData.password,
        role: formData.role,
      });

      // Clear any old session data before going to login
      localStorage.clear();

      navigate("/login");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    }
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
    width: "850px",
    height: "600px",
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

  const buttonStyle = {
    width: "100%",
    padding: "10px",
    backgroundColor: "#4caf50",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    fontSize: "16px",
    marginTop: "15px",
  };

  return (
    <div style={pageStyle}>
      <div style={cardStyle}>
        {/* Left side: form */}
        <div style={leftStyle}>
          <h2 style={titleStyle}>Create Your Account</h2>
          <p style={subtitleStyle}>Sign up to start using HealthConnect</p>

          {error && (
            <p style={{ color: "red", fontSize: "0.9rem", marginBottom: "10px" }}>
              {error}
            </p>
          )}

          <form onSubmit={handleSubmit}>
            <input
              type="text"
              name="fullName"
              placeholder="Full Name"
              style={inputStyle}
              value={formData.fullName}
              onChange={handleChange}
              required
            />

            {formData.role === "patient" && (
              <input
                type="number"
                name="age"
                placeholder="Age"
                style={inputStyle}
                value={formData.age}
                onChange={handleChange}
                required
              />
            )}

            <input
              type="email"
              name="email"
              placeholder="Email"
              style={inputStyle}
              value={formData.email}
              onChange={handleChange}
              required
            />
            <input
              type="password"
              name="password"
              placeholder="Password"
              style={inputStyle}
              value={formData.password}
              onChange={handleChange}
              required
            />
            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm Password"
              style={inputStyle}
              value={formData.confirmPassword}
              onChange={handleChange}
              required
            />

            <div style={{ marginTop: "10px", marginBottom: "10px" }}>
              <label>
                <input
                  type="radio"
                  name="role"
                  value="patient"
                  checked={formData.role === "patient"}
                  onChange={handleChange}
                  required
                />{" "}
                Patient
              </label>{" "}
              <label style={{ marginLeft: "10px" }}>
                <input
                  type="radio"
                  name="role"
                  value="doctor"
                  checked={formData.role === "doctor"}
                  onChange={handleChange}
                />{" "}
                Doctor
              </label>{" "}
              <label style={{ marginLeft: "10px" }}>
                <input
                  type="radio"
                  name="role"
                  value="lab"
                  checked={formData.role === "lab"}
                  onChange={handleChange}
                />{" "}
                Lab Technician
              </label>
            </div>

            <button type="submit" style={buttonStyle}>
              Register
            </button>
          </form>
        </div>

        {/* Right side: image */}
        <div style={rightStyle}></div>
      </div>
    </div>
  );
}

export default Register;
