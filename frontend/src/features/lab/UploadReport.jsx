import React, { useState, useEffect } from "react";
import axios from "axios";

const UploadReport = () => {
  const [patients, setPatients] = useState([]);
  const [selectedPatient, setSelectedPatient] = useState("");
  const [file, setFile] = useState(null);
  const [notes, setNotes] = useState("");
  const [message, setMessage] = useState("");

  // Fetch patients from backend
  useEffect(() => {
    const token = localStorage.getItem("token"); // ✅ get token for protected request
    axios
      .get("http://localhost:5000/api/users/patients", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((res) => {
        setPatients(res.data);
      })
      .catch((err) => {
        console.error("Error fetching patients:", err);
        setMessage("Failed to load patients. Please log in again.");
      });
  }, []);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!selectedPatient) {
      setMessage("Please select a patient.");
      return;
    }
    if (!file) {
      setMessage("Please upload a report file.");
      return;
    }

    try {
      const token = localStorage.getItem("token"); // ✅ get token for upload
      if (!token) {
        setMessage("You must be logged in to upload reports.");
        return;
      }

      const formData = new FormData();
      formData.append("patientId", selectedPatient);
      formData.append("title", notes || "Lab Report");
      formData.append("file", file);

      const res = await axios.post(
        "http://localhost:5000/api/reports/upload",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
            Authorization: `Bearer ${token}`, // ✅ send token
          },
        }
      );

      setMessage(res.data.message || "Report uploaded successfully!");

      // Reset form
      setSelectedPatient("");
      setFile(null);
      setNotes("");
      e.target.reset();
    } catch (error) {
      console.error("Upload failed:", error);
      setMessage(
        error.response?.data?.message || "Failed to upload report. Try again."
      );
    }
  };

  return (
    <div>
      <h2>Upload Report</h2>

      <form onSubmit={handleSubmit}>
        {/* Select Patient */}
        <div className="mb-3">
          <label htmlFor="patientSelect" className="form-label">
            Select Patient
          </label>
          <select
            id="patientSelect"
            className="form-select"
            value={selectedPatient}
            onChange={(e) => setSelectedPatient(e.target.value)}
            required
          >
            <option value="">-- Choose a patient --</option>
            {patients.map(({ _id, name }) => (
              <option key={_id} value={_id}>
                {name}
              </option>
            ))}
          </select>
        </div>

        {/* File Upload */}
        <div className="mb-3">
          <label htmlFor="fileInput" className="form-label">
            Upload Report (PDF, JPG, PNG)
          </label>
          <input
            type="file"
            className="form-control"
            id="fileInput"
            accept=".pdf, .jpg, .jpeg, .png"
            onChange={handleFileChange}
            required
          />
        </div>

        {/* Notes */}
        <div className="mb-3">
          <label htmlFor="notes" className="form-label">
            Additional Notes
          </label>
          <textarea
            id="notes"
            className="form-control"
            rows="3"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Add any notes here..."
          />
        </div>

        <button type="submit" className="btn btn-primary">
          Upload Report
        </button>
      </form>

      {/* Message */}
      {message && <div className="alert alert-info mt-3">{message}</div>}
    </div>
  );
};

export default UploadReport;
