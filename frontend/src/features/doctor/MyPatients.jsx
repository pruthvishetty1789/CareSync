import React from "react";

const patients = [
  { id: 1, name: "Patient A", lastVisit: "2025-07-15" },
  { id: 2, name: "Patient B", lastVisit: "2025-08-01" },
];

const MyPatients = () => {
  return (
    <div>
      <h2>My Patients</h2>
      <ul className="list-group">
        {patients.map(({ id, name, lastVisit }) => (
          <li key={id} className="list-group-item d-flex justify-content-between align-items-center">
            {name}
            <small className="text-muted">Last Visit: {lastVisit}</small>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default MyPatients;
