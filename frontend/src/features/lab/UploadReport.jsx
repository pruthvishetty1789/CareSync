import React, { useState } from "react";

const patients = [
  { id: 1, name: "Patient A" },
  { id: 2, name: "Patient B" },
  { id: 3, name: "Patient C" },
];

const UploadReport = () => {
  const [selectedPatient, setSelectedPatient] = useState("");
  const [file, setFile] = useState(null);
  const [notes, setNotes] = useState("");
  const [message, setMessage] = useState("");

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!selectedPatient) {
      setMessage("Please select a patient.");
      return;
    }
    if (!file) {
      setMessage("Please upload a report file.");
      return;
    }

    // For now, just fake a successful submit
    setMessage(`Report for ${patients.find(p => p.id === parseInt(selectedPatient)).name} uploaded successfully!`);

    // Reset form
    setSelectedPatient("");
    setFile(null);
    setNotes("");
    e.target.reset();
  };

  return (
    <div>
      <h2>Upload Report</h2>

      <form onSubmit={handleSubmit}>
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
            {patients.map(({ id, name }) => (
              <option key={id} value={id}>
                {name}
              </option>
            ))}
          </select>
        </div>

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

      {message && <div className="alert alert-success mt-3">{message}</div>}
    </div>
  );
};

export default UploadReport;
