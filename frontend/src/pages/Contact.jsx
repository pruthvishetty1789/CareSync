import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Place your form submission logic here (e.g., API call)

    setSubmitted(true);

    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  const wrapperStyle = {
    width: "100vw",
    padding: "60px 20px",
    boxSizing: "border-box",
    background: "linear-gradient(135deg, #e3e4e9ff 0%, #bdc0f3ff 100%)",
    minHeight: "calc(100vh - 140px)", // Adjust for navbar + footer
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-start",
  };

  const formContainerStyle = {
    width: "100%",
    maxWidth: "700px",
    backgroundColor: "white",
    padding: "40px 50px",
    borderRadius: "16px",
    boxShadow: "0 20px 40px rgba(0, 0, 0, 0.15)",
    boxSizing: "border-box",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    color: "#333",
  };

  const headingStyle = {
    marginBottom: "28px",
    color: "#1a237e",
    fontSize: "2.75rem",
    fontWeight: "700",
    textAlign: "center",
    letterSpacing: "1px",
  };

  const inputStyle = {
    width: "100%",
    padding: "14px",
    marginBottom: "18px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    fontSize: "16px",
    boxSizing: "border-box",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    outline: "none",
    transition: "border-color 0.3s ease",
  };

  const textareaStyle = {
    ...inputStyle,
    height: "140px",
    resize: "vertical",
  };

  const buttonStyle = {
    width: "100%",
    padding: "16px",
    backgroundColor: "#cfd2f2ff",
    color: "white",
    border: "none",
    borderRadius: "8px",
    fontSize: "18px",
    cursor: "pointer",
    fontWeight: "600",
    transition: "background-color 0.3s ease",
  };

  const successMsgStyle = {
    marginTop: "24px",
    color: "green",
    fontWeight: "600",
    textAlign: "center",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  };

  return (
    <>
      <Navbar />
      <div style={wrapperStyle}>
        <div style={formContainerStyle}>
          <h1 style={headingStyle}>Contact Us</h1>
          <form onSubmit={handleSubmit}>
            <input
              style={inputStyle}
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              required
              onFocus={(e) => (e.target.style.borderColor = "#1a237e")}
              onBlur={(e) => (e.target.style.borderColor = "#ccc")}
            />
            <input
              style={inputStyle}
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              required
              onFocus={(e) => (e.target.style.borderColor = "#1a237e")}
              onBlur={(e) => (e.target.style.borderColor = "#ccc")}
            />
            <input
              style={inputStyle}
              type="text"
              name="subject"
              placeholder="Subject"
              value={formData.subject}
              onChange={handleChange}
              required
              onFocus={(e) => (e.target.style.borderColor = "#1a237e")}
              onBlur={(e) => (e.target.style.borderColor = "#ccc")}
            />
            <textarea
              style={textareaStyle}
              name="message"
              placeholder="Your Message"
              value={formData.message}
              onChange={handleChange}
              required
              onFocus={(e) => (e.target.style.borderColor = "#1a237e")}
              onBlur={(e) => (e.target.style.borderColor = "#ccc")}
            />
            <button
              style={buttonStyle}
              type="submit"
              onMouseEnter={(e) => (e.target.style.backgroundColor = "#3949ab")}
              onMouseLeave={(e) => (e.target.style.backgroundColor = "#1a237e")}
            >
              Send Message
            </button>
          </form>
          {submitted && (
            <p style={successMsgStyle}>Thank you! Your message has been sent.</p>
          )}
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Contact;
