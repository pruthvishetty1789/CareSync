import React, { useEffect, useState } from "react";
import axios from "axios";

function Prescription() {
  const [prescriptions, setPrescriptions] = useState([]);
  const [patients, setPatients] = useState([]);
  const [patientId, setPatientId] = useState("");
  const [medication, setMedication] = useState("");
  const [treatment, setTreatment] = useState("");

  const doctorId = localStorage.getItem("doctorId"); // assuming login sets this

  // Fetch prescriptions for doctor
  const fetchPrescriptions = async () => {
    try {
      const { data } = await axios.get("http://localhost:5000/api/prescriptions", {
        params: { doctorId },
      });
      setPrescriptions(data);
    } catch (err) {
      console.error("Error fetching prescriptions:", err);
    }
  };

  // Fetch only patients with reports (so doctor sees their names)
  const fetchPatients = async () => {
    try {
      const { data } = await axios.get("http://localhost:5000/api/users/patients-with-reports", {
        params: { doctorId },
      });
      setPatients(data);
    } catch (err) {
      console.error("Error fetching patients:", err);
    }
  };

  useEffect(() => {
    fetchPrescriptions();
    fetchPatients();
  }, []);

  // Add new prescription
  const handleAddPrescription = async (e) => {
    e.preventDefault();
    try {
    const { data } = await axios.post("http://localhost:5000/api/prescriptions", {
  doctorId,
  patientId,
  medication,
  treatment,
});

      // Add to doctor’s list
      setPrescriptions((prev) => [data.prescription, ...prev]);

      // Reset form
      setMedication("");
      setTreatment("");
      setPatientId("");

      // Send message to patient (so it appears in patient’s message section)
      await axios.post("http://localhost:5000/api/messages/send", {
        senderId: doctorId,
        receiverId: patientId,
        content: `New prescription: ${medication} - ${treatment}`,
      });
    } catch (err) {
      console.error("Error adding prescription:", err);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Doctor Prescriptions</h2>

      {/* Add Prescription Form */}
      <form
        onSubmit={handleAddPrescription}
        style={{
          marginBottom: "20px",
          padding: "15px",
          border: "1px solid #ccc",
          borderRadius: "8px",
          width: "400px",
        }}
      >
        <h3>Add New Prescription</h3>

        <label>Patient:</label>
        <select
          value={patientId}
          onChange={(e) => setPatientId(e.target.value)}
          required
          style={{ display: "block", margin: "8px 0", width: "100%" }}
        >
          <option value="">Select Patient</option>
          {patients.map((p) => (
            <option key={p._id} value={p._id}>
              {p.name} ({p.email})
            </option>
          ))}
        </select>

        <label>Medication:</label>
        <input
          type="text"
          value={medication}
          onChange={(e) => setMedication(e.target.value)}
          required
          style={{ display: "block", margin: "8px 0", width: "100%" }}
        />

        <label>Treatment:</label>
        <input
          type="text"
          value={treatment}
          onChange={(e) => setTreatment(e.target.value)}
          required
          style={{ display: "block", margin: "8px 0", width: "100%" }}
        />

        <button type="submit" style={{ marginTop: "10px" }}>
          Add Prescription
        </button>
      </form>

      {/* Prescriptions Table */}
      <table
        border="1"
        cellPadding="10"
        style={{ borderCollapse: "collapse", width: "100%" }}
      >
        <thead>
          <tr>
            <th>Patient</th>
            <th>Medication</th>
            <th>Treatment</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {prescriptions.length > 0 ? (
            prescriptions.map((pres) => (
              <tr key={pres._id}>
                <td>{pres.patient?.name || "Unknown"}</td>
                <td>{pres.medication}</td>
                <td>{pres.treatment}</td>
                <td>{new Date(pres.createdAt).toLocaleString()}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4" style={{ textAlign: "center" }}>
                No prescriptions found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default Prescription;
