import React from "react";
import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const navStyle = {
    width: "100%",
    backgroundColor: "#1f2937",
    padding: "15px 5%",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    color: "#fff",
    position: "sticky",
    top: 0,
    zIndex: 1000,
  };

  const logoStyle = {
    fontSize: "1.5rem",
    fontWeight: "bold",
    cursor: "pointer",
  };

  const menuStyle = {
    display: "flex",
    gap: "20px",
  };

  const linkStyle = {
    color: "#fff",
    textDecoration: "none",
    fontSize: "1rem",
    transition: "color 0.3s",
  };

  const linkHover = (e) => {
    e.target.style.color = "#3b82f6";
  };

  const linkLeave = (e) => {
    e.target.style.color = "#fff";
  };

  return (
    <nav style={navStyle}>
      <div style={logoStyle} onClick={() => navigate("/")}>
        CareSync
      </div>
      <div style={menuStyle}>
        <Link
          to="/"
          style={linkStyle}
          onMouseOver={linkHover}
          onMouseOut={linkLeave}
        >
          Home
        </Link>
        <Link
          to="/about"
          style={linkStyle}
          onMouseOver={linkHover}
          onMouseOut={linkLeave}
        >
          About
        </Link>
        <Link
          to="/contact"
          style={linkStyle}
          onMouseOver={linkHover}
          onMouseOut={linkLeave}
        >
          Contact
        </Link>
        <Link
          to="/login"
          style={linkStyle}
          onMouseOver={linkHover}
          onMouseOut={linkLeave}
        >
          Login
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
