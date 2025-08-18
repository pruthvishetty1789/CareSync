import React, { useState, useEffect } from "react";
import axios from "axios";

const ReceivedReports = () => {
  const [reports, setReports] = useState([]);
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchReports = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/reports/doctor", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setReports(res.data);
      } catch (err) {
        console.error("Error fetching reports:", err.response?.data || err);
      }
    };
    fetchReports();
  }, [token]);

  return (
    <div>
      <h2>Received Reports</h2>
      {reports.length === 0 ? (
        <p>No reports received yet.</p>
      ) : (
        <ul>
          {reports.map((report) => (
            <li key={report._id}>
              <strong>{report.title}</strong> from {report.patientId?.name} ({report.patientId?.email})
              <br />
              <a href={`http://localhost:5000${report.fileUrl}`} target="_blank" rel="noreferrer">
                View File
              </a>
              <br />
              <small>Received: {new Date(report.createdAt).toLocaleString()}</small>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default ReceivedReports;
