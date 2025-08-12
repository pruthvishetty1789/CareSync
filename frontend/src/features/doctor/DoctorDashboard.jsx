import React, { useEffect, useState } from "react";
import { getDoctorReports } from "../../services/reportService";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";

export default function DoctorDashboard() {
  const [reports, setReports] = useState([]);

  useEffect(() => {
    (async () => {
      try {
        const res = await getDoctorReports();
        setReports(res);
      } catch (err) {
        toast.error(
  err?.response?.data?.message || 
  err?.message || 
  "Failed to fetch report"
);
      }
    })();
  }, []);

  return (
    <div>
      <h2>Doctor Dashboard</h2>
      {reports.length === 0 ? (
        <p>No reports assigned yet.</p>
      ) : (
        <ul>
          {reports.map((report) => (
            <li key={report._id}>
              {report.reportName} - {report.patient.name}
              <Link to={`/doctor/review/${report._id}`}> Review</Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
