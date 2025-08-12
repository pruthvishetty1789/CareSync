import React, { useState } from "react";

const initialPrescriptions = [
  { id: 1, patient: "Patient A", medicine: "Paracetamol", dosage: "500mg twice daily", date: "2025-08-05" },
  { id: 2, patient: "Patient B", medicine: "Ibuprofen", dosage: "200mg thrice daily", date: "2025-08-01" },
];

const Prescriptions = () => {
  const [prescriptions, setPrescriptions] = useState(initialPrescriptions);
  const [patient, setPatient] = useState("");
  const [medicine, setMedicine] = useState("");
  const [dosage, setDosage] = useState("");

  const handleAdd = (e) => {
    e.preventDefault();
    if (!patient || !medicine || !dosage) return;

    const newPrescription = {
      id: prescriptions.length + 1,
      patient,
      medicine,
      dosage,
      date: new Date().toISOString().split("T")[0],
    };

    setPrescriptions([...prescriptions, newPrescription]);
    setPatient("");
    setMedicine("");
    setDosage("");
  };

  return (
    <div>
      <h2>Prescriptions</h2>

      <form onSubmit={handleAdd} className="mb-4">
        <input
          type="text"
          className="form-control mb-2"
          placeholder="Patient Name"
          value={patient}
          onChange={(e) => setPatient(e.target.value)}
          required
        />
        <input
          type="text"
          className="form-control mb-2"
          placeholder="Medicine"
          value={medicine}
          onChange={(e) => setMedicine(e.target.value)}
          required
        />
        <input
          type="text"
          className="form-control mb-2"
          placeholder="Dosage"
          value={dosage}
          onChange={(e) => setDosage(e.target.value)}
          required
        />
        <button type="submit" className="btn btn-primary">
          Add Prescription
        </button>
      </form>

      <ul className="list-group">
        {prescriptions.map(({ id, patient, medicine, dosage, date }) => (
          <li key={id} className="list-group-item">
            <strong>{patient}</strong> — {medicine} ({dosage}) <small className="text-muted">[{date}]</small>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Prescriptions;
