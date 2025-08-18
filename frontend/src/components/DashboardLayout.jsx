import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";

const DashboardLayout = ({ sidebarItems, children }) => {
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="d-flex vh-100 overflow-hidden">
      {/* Sidebar */}
      <nav
        className={`bg-light border-end shadow-sm d-flex flex-column position-fixed top-0 bottom-0 ${
          sidebarOpen ? "sidebar-open" : "sidebar-closed"
        }`}
        style={{ transition: "width 0.3s ease", left: 0, zIndex: 1000 }}
      >
        <div className="d-flex justify-content-between align-items-center p-3 border-bottom">
          <h4 className={`text-primary mb-0 ${sidebarOpen ? "d-block" : "d-none"}`}>
            HealthConnect
          </h4>
          <button
            className="btn btn-sm btn-outline-primary"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            aria-label="Toggle sidebar"
          >
            {sidebarOpen ? "«" : "»"}
          </button>
        </div>

        <nav className="flex-grow-1">
          {sidebarItems.map(({ label, path }) => {
            const isActive = location.pathname === path;

            return (
              <Link
                key={path}
                to={path}
                className={`d-block px-3 py-2 my-1 rounded text-decoration-none ${
                  isActive
                    ? "bg-primary text-white sidebar-active"
                    : "text-dark sidebar-link"
                }`}
                style={{ transition: "background-color 0.3s, color 0.3s" }}
              >
                {label}
              </Link>
            );
          })}
        </nav>
      </nav>

      {/* Main content */}
      <main
        className="flex-grow-1 overflow-auto"
        style={{
          marginLeft: sidebarOpen ? 250 : 60,
          transition: "margin-left 0.3s ease",
          display: "flex",
          justifyContent: "center",
          alignItems: "flex-start",
          padding: "2rem",
          backgroundColor: "#fff",
          height: "100vh",
        }}
      >
        <div
          style={{
            width: "100%",
            maxWidth: "900px",
            opacity: 1,
            transition: "opacity 0.4s ease",
          }}
          key={location.pathname} // fade on route change
        >
          {children}
        </div>
      </main>

      {/* Sidebar styles */}
      <style>{`
        .sidebar-open {
          width: 250px;
          box-shadow: 2px 0 5px rgba(0,0,0,0.1);
        }
        .sidebar-closed {
          width: 60px;
          box-shadow: none;
        }
        .sidebar-link:hover {
          background-color: #cce5ff;
          color: #004085 !important;
          text-decoration: none;
          cursor: pointer;
        }
        .sidebar-active {
          box-shadow: inset 4px 0 0 0 #004085;
          font-weight: 600;
        }
      `}</style>
    </div>
  );
};

export default DashboardLayout;
