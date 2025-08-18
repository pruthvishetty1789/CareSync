import React, { useState, useEffect } from "react";
import axios from "axios";

const MyReports = () => {
  const [reports, setReports] = useState([]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchReports = async () => {
      try {
        const token = localStorage.getItem("token"); // get token from storage
        if (!token) {
          setMessage("Please log in to view your reports.");
          return;
        }

        const res = await axios.get("http://localhost:5000/api/reports/mine", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setReports(res.data);
      } catch (error) {
        console.error("Error fetching reports:", error);
        setMessage(
          error.response?.data?.message || "Failed to fetch reports."
        );
      }
    };

    fetchReports();
  }, []);

  return (
    <div>
      <h2>My Reports</h2>

      {message && <div className="alert alert-info">{message}</div>}

      {reports.length > 0 ? (
        <ul>
          {reports.map((report) => (
            <li key={report._id}>
              <strong>{report.title}</strong> -{" "}
              <a
                href={`http://localhost:5000${report.fileUrl}`}
                target="_blank"
                rel="noreferrer"
              >
                View File
              </a>
            </li>
          ))}
        </ul>
      ) : (
        !message && <p>No reports found.</p>
      )}
    </div>
  );
};

export default MyReports;
