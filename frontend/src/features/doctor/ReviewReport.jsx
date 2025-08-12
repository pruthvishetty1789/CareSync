import React, { useEffect, useState } from "react";
import { getReportById, reviewReport } from "../../services/reportService";
import { useParams, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export default function ReviewReport() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [report, setReport] = useState(null);
  const [reviewData, setReviewData] = useState({ severity: "normal", comments: "" });

  useEffect(() => {
    (async () => {
      try {
        const res = await getReportById(id);
        setReport(res);
      } catch (err) {
        toast.error(
  err?.response?.data?.message || 
  err?.message || 
  "Failed to load review"
);
      }
    })();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await reviewReport(id, reviewData);
      toast.success("Review submitted");
      navigate("/doctor/dashboard");
    } catch (err) {
      toast.error(
  err?.response?.data?.message || 
  err?.message || 
  "Failed to submit review"
);
    }
  };

  if (!report) return <p>Loading...</p>;

  return (
    <div>
      <h2>Review Report - {report.reportName}</h2>
      <p>Patient: {report.patient.name}</p>
      <p><a href={report.fileUrl} target="_blank" rel="noreferrer">View Report</a></p>

      <form onSubmit={handleSubmit}>
        <label>Severity:</label>
        <select value={reviewData.severity} onChange={(e) => setReviewData({ ...reviewData, severity: e.target.value })}>
          <option value="normal">Normal</option>
          <option value="urgent">Urgent</option>
        </select>

        <label>Comments:</label>
        <textarea value={reviewData.comments} onChange={(e) => setReviewData({ ...reviewData, comments: e.target.value })} />

        <button type="submit">Submit Review</button>
      </form>
    </div>
  );
}
