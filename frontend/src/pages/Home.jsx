import React from "react";
import doctorImage from "../assets/doctor.jpg"; // Replace with your homepage illustration
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Home() {
  const pageStyle = {
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    backgroundColor: "#f5f7fa",
    padding: "0",
    margin: "0",
    width: "100%",
  };

  const topSection = {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "50px 5%",
    backgroundColor: "#fff",
    borderRadius: "0",
    boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
    width: "100%",
    boxSizing: "border-box",
  };

  const leftContent = {
    flex: "1",
    paddingRight: "30px",
  };

  const titleStyle = {
    fontSize: "2.5rem",
    fontWeight: "bold",
    marginBottom: "15px",
    color: "#333",
  };

  const subtitleStyle = {
    fontSize: "1rem",
    color: "#555",
    marginBottom: "25px",
    lineHeight: "1.6",
  };

  const buttonGroup = {
    display: "flex",
    gap: "10px",
  };

  const buttonStyle = {
    padding: "10px 20px",
    borderRadius: "5px",
    fontSize: "1rem",
    border: "none",
    cursor: "pointer",
  };

  const loginButton = {
    ...buttonStyle,
    backgroundColor: "#4caf50",
    color: "#fff",
  };

  const signupButton = {
    ...buttonStyle,
    backgroundColor: "#2196f3",
    color: "#fff",
  };

  const rightImage = {
    flex: "1",
    display: "flex",
    justifyContent: "center",
  };

  const imageStyle = {
    maxWidth: "100%",
    borderRadius: "10px",
  };

  const howItWorks = {
    textAlign: "center",
    padding: "50px 5%",
    marginTop: "40px",
    backgroundColor: "#f5f7fa",
    width: "100%",
    boxSizing: "border-box",
  };

  const howTitle = {
    fontSize: "1.8rem",
    fontWeight: "bold",
    marginBottom: "40px",
  };

  const cardContainer = {
    display: "flex",
    justifyContent: "space-around",
    gap: "20px",
    flexWrap: "wrap",
    width: "100%",
  };

  const cardStyle = {
    backgroundColor: "#fff",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
    flex: "1 1 calc(33% - 20px)",
    minWidth: "250px",
    textAlign: "center",
  };

  const cardTitle = {
    fontSize: "1.2rem",
    fontWeight: "600",
    marginBottom: "10px",
  };

  const cardText = {
    fontSize: "0.9rem",
    color: "#555",
    lineHeight: "1.4",
  };

  return (
    <div style={pageStyle}>
      {/* Navbar */}
      <Navbar />

      {/* Top section */}
      <div style={topSection}>
        <div style={leftContent}>
          <h1 style={titleStyle}>Get Your Lab Reports Online</h1>
          <p style={subtitleStyle}>
            HealthConnect simplifies healthcare, allowing you to seamlessly
            manage and share your lab results with medical professionals,
            securely and efficiently.
          </p>
          <div style={buttonGroup}>
            <button
              style={loginButton}
              onClick={() => (window.location.href = "/login")}
            >
              Login
            </button>
            <button
              style={signupButton}
              onClick={() => (window.location.href = "/register")}
            >
              Sign Up
            </button>
          </div>
        </div>
        <div style={rightImage}>
          <img src={doctorImage} alt="Doctor and patient" style={imageStyle} />
        </div>
      </div>

      {/* How It Works */}
      <div style={howItWorks}>
        <h2 style={howTitle}>How It Works</h2>
        <div style={cardContainer}>
          <div style={cardStyle}>
            <h3 style={cardTitle}>Upload Your Reports</h3>
            <p style={cardText}>
              Securely upload your lab reports from anywhere, anytime. Our
              intuitive platform makes the process quick and easy.
            </p>
          </div>
          <div style={cardStyle}>
            <h3 style={cardTitle}>Review with Your Doctor</h3>
            <p style={cardText}>
              Your doctor can review your reports directly online, providing
              personalized insights and next steps without delay.
            </p>
          </div>
          <div style={cardStyle}>
            <h3 style={cardTitle}>Receive Prescriptions Online</h3>
            <p style={cardText}>
              Get your prescriptions delivered digitally. Enjoy the convenience
              of quick, secure, and paperless prescriptions.
            </p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default Home;
