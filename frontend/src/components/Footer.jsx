import React from "react";

function Footer() {
  const footerStyle = {
    backgroundColor: "#1f2937",
    color: "#fff",
    padding: "20px 5%",
    textAlign: "center",
    marginTop: "40px",
  };

  const linkStyle = {
    color: "#9ca3af",
    margin: "0 10px",
    textDecoration: "none",
    fontSize: "0.9rem",
  };

//   const linkHover = {
//     color: "#fff",
//   };

  return (
    <footer style={footerStyle}>
      <p>&copy; {new Date().getFullYear()} HealthConnect. All rights reserved.</p>
      <div>
        <a href="/about" style={linkStyle} onMouseOver={(e) => e.target.style.color = "#fff"} onMouseOut={(e) => e.target.style.color = "#9ca3af"}>
          About
        </a>
        <a href="/contact" style={linkStyle} onMouseOver={(e) => e.target.style.color = "#fff"} onMouseOut={(e) => e.target.style.color = "#9ca3af"}>
          Contact
        </a>
        <a href="/privacy" style={linkStyle} onMouseOver={(e) => e.target.style.color = "#fff"} onMouseOut={(e) => e.target.style.color = "#9ca3af"}>
          Privacy Policy
        </a>
      </div>
    </footer>
  );
}

export default Footer;
