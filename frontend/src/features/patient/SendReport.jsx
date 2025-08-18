import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const SendReport = () => {
  const navigate = useNavigate();

  // Get token & user immediately
  const token = localStorage.getItem("token");
  const user = localStorage.getItem("user")
    ? JSON.parse(localStorage.getItem("user"))
    : null;

  // Resolve patientId safely (supports both _id and id)
  const patientId = user?._id || user?.id || null;

  const [doctors, setDoctors] = useState([]);
  const [selectedDoctor, setSelectedDoctor] = useState("");
  const [title, setTitle] = useState("");
  const [file, setFile] = useState(null);

  // ✅ Redirect to login if no token or user
  useEffect(() => {
    if (!token || !user) {
      console.warn("No token or user found, redirecting to login...");
      navigate("/login");
    }
  }, [navigate, token, user]);

  // ✅ Fetch all doctors
  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        console.log("TOKEN BEING SENT:", token);
        const res = await axios.get("http://localhost:5000/api/users/doctors", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setDoctors(res.data);
      } catch (err) {
        console.error("Error fetching doctors:", err.response?.data || err);
        if (err.response?.status === 401) {
          alert("Session expired. Please log in again.");
          navigate("/login");
        }
      }
    };
    if (token) fetchDoctors();
  }, [token, navigate]);

  // ✅ Handle sending the report
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Debug logs to verify what's being sent
    console.log("User object from localStorage:", user);
    console.log("Resolved patientId:", patientId);

    if (!patientId) {
      alert("Error: Patient ID is missing. Please log in again.");
      navigate("/login");
      return;
    }

    if (!selectedDoctor || !file) {
      alert("Please select a doctor and choose a file.");
      return;
    }

    const formData = new FormData();
    formData.append("patientId", patientId);
    formData.append("doctorId", selectedDoctor);
    formData.append("title", title || "Lab Report");
    formData.append("file", file);

    try {
      console.log("SENDING FORM DATA:", {
        patientId,
        doctorId: selectedDoctor,
        title: title || "Lab Report",
        fileName: file.name,
      });

      await axios.post("http://localhost:5000/api/reports/sendToDoctor", formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });

      alert("Report sent successfully!");
      setSelectedDoctor("");
      setTitle("");
      setFile(null);
    } catch (err) {
      console.error("Error sending report:", err.response?.data || err);
      if (err.response?.status === 401) {
        alert("Session expired. Please log in again.");
        navigate("/login");
      }
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Send Report</h2>

      <label>Select Doctor</label>
      <select
        value={selectedDoctor}
        onChange={(e) => setSelectedDoctor(e.target.value)}
        required
      >
        <option value="">-- Choose Doctor --</option>
        {doctors.map((doc) => (
          <option key={doc._id} value={doc._id}>
            {doc.name} ({doc.email})
          </option>
        ))}
      </select>

      <label>Report Title</label>
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <label>Upload File</label>
      <input
        type="file"
        onChange={(e) => setFile(e.target.files[0])}
        required
      />

      <button type="submit">Send</button>
    </form>
  );
};

export default SendReport;
