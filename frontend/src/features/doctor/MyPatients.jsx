import React, { useState, useEffect } from "react";
import axios from "axios";

const MyPatients = () => {
  const [patients, setPatients] = useState([]);
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchPatients = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/doctor/patients", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setPatients(res.data);
      } catch (err) {
        console.error("Error fetching patients:", err.response?.data || err);
      }
    };

    fetchPatients();
  }, [token]);

  return (
    <div>
      <h2>My Patients</h2>
      {patients.length === 0 ? (
        <p>No patients found.</p>
      ) : (
        <ul className="list-group">
          {patients.map((patient) => (
            <li
              key={patient._id}
              className="list-group-item d-flex justify-content-between align-items-center"
            >
              {patient.name}
              <small className="text-muted">{patient.email}</small>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default MyPatients;
